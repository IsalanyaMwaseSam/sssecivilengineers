import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE, parseJsonSafe } from '../config';
import { resolveImageUrl } from '../context/SiteContext';

const GALLERY_CATEGORIES = ['Construction', 'Renovation', 'Design & Finishing', 'Civil Works'];

const GalleryManagement = () => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Construction');
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    fetchGalleryItems();
  }, [navigate]);

  useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  const fetchGalleryItems = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/gallery`);
      if (response.ok) {
        const data = await parseJsonSafe(response);
        setGalleryItems(Array.isArray(data) ? data : []);
      } else {
        setMessage({ type: 'error', text: 'Failed to fetch gallery albums.' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Network error. Could not fetch gallery albums.' });
      console.error('Error fetching gallery items:', error);
    }
  };

  const resetForm = () => {
    previewUrls.forEach((url) => URL.revokeObjectURL(url));
    setTitle('');
    setDescription('');
    setCategory('Construction');
    setSelectedFiles([]);
    setPreviewUrls([]);
    setExistingImages([]);
    setEditingItem(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFilesChange = (e) => {
    const incoming = Array.from(e.target.files || []);
    if (incoming.length === 0) return;

    const maxNewAllowed = Math.max(0, 15 - selectedFiles.length);
    const accepted = incoming.slice(0, maxNewAllowed);
    if (incoming.length > maxNewAllowed) {
      setMessage({
        type: 'error',
        text: 'You can upload up to 15 new photos at once per album.',
      });
    }

    const nextPreviews = accepted.map((file) => URL.createObjectURL(file));
    setSelectedFiles((prev) => [...prev, ...accepted]);
    setPreviewUrls((prev) => [...prev, ...nextPreviews]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeSelectedFile = (idx) => {
    URL.revokeObjectURL(previewUrls[idx]);
    setSelectedFiles((prev) => prev.filter((_, i) => i !== idx));
    setPreviewUrls((prev) => prev.filter((_, i) => i !== idx));
  };

  const makeSelectedCover = (idx) => {
    if (idx === 0) return;
    setSelectedFiles((prev) => {
      const copy = [...prev];
      const [picked] = copy.splice(idx, 1);
      return [picked, ...copy];
    });
    setPreviewUrls((prev) => {
      const copy = [...prev];
      const [picked] = copy.splice(idx, 1);
      return [picked, ...copy];
    });
  };

  const removeExistingImage = (url) => {
    setExistingImages((prev) => prev.filter((item) => item !== url));
  };

  const makeExistingCover = (url) => {
    setExistingImages((prev) => [url, ...prev.filter((item) => item !== url)]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    if (!editingItem && selectedFiles.length === 0) {
      setMessage({ type: 'error', text: 'Please select at least one photo to upload.' });
      return;
    }

    if (editingItem && existingImages.length === 0 && selectedFiles.length === 0) {
      setMessage({
        type: 'error',
        text: 'Keep at least one existing photo or select a new photo before saving.',
      });
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('category', category);
    if (editingItem) {
      formData.append('keepImages', JSON.stringify(existingImages));
    }
    selectedFiles.forEach((file) => {
      formData.append('images', file);
    });

    const url = editingItem
      ? `${API_BASE}/api/gallery/${editingItem.id}`
      : `${API_BASE}/api/gallery`;
    const method = editingItem ? 'PUT' : 'POST';

    setSubmitting(true);
    try {
      const response = await fetch(url, {
        method,
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem('token');
        navigate('/admin/login');
        return;
      }

      const data = await parseJsonSafe(response);

      if (response.ok) {
        setMessage({ type: 'success', text: data.message || 'Gallery album saved!' });
        resetForm();
        fetchGalleryItems();
      } else {
        setMessage({ type: 'error', text: data.message || 'Operation failed.' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Network error. Please try again later.' });
      console.error('Error submitting gallery album:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (item) => {
    previewUrls.forEach((url) => URL.revokeObjectURL(url));
    setEditingItem(item);
    setTitle(item.title);
    setDescription(item.description || '');
    setCategory(item.category || 'Construction');
    setSelectedFiles([]);
    setPreviewUrls([]);
    const currentList =
      Array.isArray(item.images) && item.images.length > 0
        ? item.images
        : item.imageUrl
        ? [item.imageUrl]
        : [];
    setExistingImages(currentList);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this entire gallery album and all its photos?')) {
      return;
    }
    setMessage({ type: '', text: '' });

    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/api/gallery/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem('token');
        navigate('/admin/login');
        return;
      }

      const data = await parseJsonSafe(response);

      if (response.ok) {
        setMessage({ type: 'success', text: data.message || 'Deleted successfully.' });
        if (editingItem && editingItem.id === id) {
          resetForm();
        }
        fetchGalleryItems();
      } else {
        setMessage({ type: 'error', text: data.message || 'Delete failed.' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Network error. Please try again later.' });
      console.error('Error deleting gallery album:', error);
    }
  };

  const totalCount = existingImages.length + selectedFiles.length;

  return (
    <section className="ts-admin-shell">
      <div className="container">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
          <div>
            <span className="ts-eyebrow mb-2">Gallery CMS</span>
            <h2 className="mb-0">Manage Photo Gallery Albums</h2>
          </div>
          <button
            type="button"
            className="btn-ts-dark py-2 px-3"
            onClick={() => navigate('/admin/dashboard')}
          >
            <i className="bi bi-arrow-left"></i>
            <span>Back to Dashboard</span>
          </button>
        </div>

        {message.text && (
          <div
            className={`alert ${
              message.type === 'success' ? 'alert-success' : 'alert-danger'
            } py-2 px-3 small mb-4`}
          >
            {message.text}
          </div>
        )}

        {/* Upload / Edit Multi-Photo Album Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3 border p-3 p-md-4 mb-5"
          style={{ boxShadow: 'var(--ts-shadow-sm)' }}
        >
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
            <h5 className="mb-0">
              {editingItem ? `Edit Album: ${editingItem.title}` : 'Upload Grouped Gallery Album'}
            </h5>
            <span className="badge bg-light text-dark border">
              {totalCount} photo{totalCount === 1 ? '' : 's'} ready (up to 15 per upload)
            </span>
          </div>

          <div className="row g-3">
            <div className="col-md-7">
              <label htmlFor="titleInput" className="form-label small fw-semibold mb-1">
                Album / Site Title *
              </label>
              <input
                type="text"
                className="ts-input"
                id="titleInput"
                placeholder="e.g. Gayaza Residential Build — Slab & Roofing"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="col-md-5">
              <label htmlFor="categoryInput" className="form-label small fw-semibold mb-1">
                Category
              </label>
              <select
                id="categoryInput"
                className="ts-input"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {GALLERY_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12">
              <label htmlFor="descriptionInput" className="form-label small fw-semibold mb-1">
                Description
              </label>
              <textarea
                className="ts-input"
                id="descriptionInput"
                rows="2"
                placeholder="Brief details about location, work stage, or finishing highlights..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>

            {/* Existing saved photos when editing */}
            {editingItem && existingImages.length > 0 && (
              <div className="col-12">
                <div className="small fw-semibold mb-2">
                  Current Album Photos ({existingImages.length})
                </div>
                <div className="row g-2">
                  {existingImages.map((imgUrl, idx) => (
                    <div key={`${imgUrl}-${idx}`} className="col-6 col-sm-4 col-md-3 col-lg-2">
                      <div className="border rounded-3 overflow-hidden bg-light h-100 d-flex flex-column">
                        <div className="position-relative" style={{ height: '92px' }}>
                          <img
                            src={resolveImageUrl(imgUrl)}
                            alt={`${title || 'Album'} ${idx + 1}`}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                          {idx === 0 && (
                            <span
                              className="position-absolute top-0 start-0 m-1 badge"
                              style={{ background: 'var(--ts-amber)', fontSize: '0.62rem' }}
                            >
                              Cover
                            </span>
                          )}
                        </div>
                        <div className="p-1 d-flex gap-1 justify-content-between">
                          {idx > 0 ? (
                            <button
                              type="button"
                              className="btn btn-outline-secondary btn-sm py-0 px-1 flex-grow-1"
                              style={{ fontSize: '0.68rem' }}
                              onClick={() => makeExistingCover(imgUrl)}
                            >
                              Cover
                            </button>
                          ) : (
                            <span className="small text-muted px-1" style={{ fontSize: '0.68rem' }}>
                              Main
                            </span>
                          )}
                          <button
                            type="button"
                            className="btn btn-outline-danger btn-sm py-0 px-1"
                            style={{ fontSize: '0.68rem' }}
                            aria-label="Remove saved item"
                            onClick={() => removeExistingImage(imgUrl)}
                          >
                            <i className="bi bi-x"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="col-12">
              <label htmlFor="imageUpload" className="form-label small fw-semibold mb-1">
                {editingItem
                  ? 'Add More Photos to This Album (select multiple)'
                  : 'Select Album Photos * (select multiple photos at once)'}
              </label>
              <input
                ref={fileInputRef}
                type="file"
                className="ts-input"
                id="imageUpload"
                accept="image/*"
                multiple
                onChange={handleFilesChange}
              />
              <div className="small text-muted mt-1">
                Select up to 15 photos at once (JPG, PNG, WebP — max 6MB each). All selected photos will stay grouped under one gallery card.
              </div>

              {previewUrls.length > 0 && (
                <div className="mt-3">
                  <div className="small fw-semibold mb-2">
                    New Photos Selected ({previewUrls.length})
                  </div>
                  <div className="row g-2">
                    {previewUrls.map((url, idx) => {
                      const isOverallCover = existingImages.length === 0 && idx === 0;
                      return (
                        <div key={`${url}-${idx}`} className="col-6 col-sm-4 col-md-3 col-lg-2">
                          <div className="border rounded-3 overflow-hidden bg-light h-100 d-flex flex-column">
                            <div className="position-relative" style={{ height: '92px' }}>
                              <img
                                src={url}
                                alt={`Selected preview ${idx + 1}`}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                              />
                              {isOverallCover && (
                                <span
                                  className="position-absolute top-0 start-0 m-1 badge"
                                  style={{ background: 'var(--ts-amber)', fontSize: '0.62rem' }}
                                >
                                  Cover
                                </span>
                              )}
                            </div>
                            <div className="p-1 d-flex gap-1 justify-content-between">
                              {existingImages.length === 0 && idx > 0 ? (
                                <button
                                  type="button"
                                  className="btn btn-outline-secondary btn-sm py-0 px-1 flex-grow-1"
                                  style={{ fontSize: '0.68rem' }}
                                  onClick={() => makeSelectedCover(idx)}
                                >
                                  Cover
                                </button>
                              ) : (
                                <span className="small text-muted px-1" style={{ fontSize: '0.68rem' }}>
                                  #{idx + 1}
                                </span>
                              )}
                              <button
                                type="button"
                                className="btn btn-outline-danger btn-sm py-0 px-1"
                                style={{ fontSize: '0.68rem' }}
                                aria-label="Remove selected item"
                                onClick={() => removeSelectedFile(idx)}
                              >
                                <i className="bi bi-x"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="col-12 d-flex flex-wrap gap-2 pt-2">
              <button type="submit" className="btn-ts-primary" disabled={submitting}>
                <i className="bi bi-cloud-arrow-up"></i>
                <span>
                  {submitting
                    ? 'Uploading...'
                    : editingItem
                    ? 'Save Album Changes'
                    : `Upload Album (${selectedFiles.length} photo${selectedFiles.length === 1 ? '' : 's'})`}
                </span>
              </button>
              {editingItem && (
                <button
                  type="button"
                  className="btn btn-outline-secondary px-3"
                  style={{ borderRadius: '10px' }}
                  onClick={resetForm}
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </div>
        </form>

        {/* Published Gallery Albums List */}
        <h5 className="mb-3">Published Gallery Albums ({galleryItems.length})</h5>
        {galleryItems.length === 0 ? (
          <div className="bg-white rounded-3 border p-4 text-center text-muted small">
            No gallery albums yet. Upload your first grouped site album above.
          </div>
        ) : (
          <div className="row g-4">
            {galleryItems.map((item) => {
              const rawList =
                Array.isArray(item.images) && item.images.length > 0
                  ? item.images
                  : [item.imageUrl];
              const resolvedList = rawList.filter(Boolean).map((u) => resolveImageUrl(u));
              const coverUrl = resolvedList[0];
              return (
                <div key={item.id} className="col-sm-6 col-lg-4">
                  <div className="ts-gallery-card">
                    <div className="ts-gallery-thumb" style={{ cursor: 'default' }}>
                      <img src={coverUrl} alt={item.title} />
                      <span className="ts-cat-tag">{item.category || 'Construction'}</span>
                      {resolvedList.length > 1 && (
                        <span className="ts-photo-count-tag">
                          <i className="bi bi-images"></i>
                          <span>{resolvedList.length} Photos</span>
                        </span>
                      )}
                    </div>
                    <div className="p-3 d-flex flex-column flex-grow-1">
                      <h6 className="mb-1">{item.title}</h6>
                      <p className="small text-muted mb-2 flex-grow-1">{item.description}</p>
                      {resolvedList.length > 1 && (
                        <div className="d-flex gap-1 mb-3 overflow-auto">
                          {resolvedList.slice(0, 5).map((thumb, idx) => (
                            <img
                              key={`${thumb}-${idx}`}
                              src={thumb}
                              alt=""
                              className="rounded border flex-shrink-0"
                              style={{ width: '40px', height: '30px', objectFit: 'cover' }}
                            />
                          ))}
                          {resolvedList.length > 5 && (
                            <span className="badge bg-light text-dark border align-self-center">
                              +{resolvedList.length - 5}
                            </span>
                          )}
                        </div>
                      )}
                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-primary flex-grow-1"
                          onClick={() => handleEdit(item)}
                        >
                          <i className="bi bi-pencil me-1"></i>Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger flex-grow-1"
                          onClick={() => handleDelete(item.id)}
                        >
                          <i className="bi bi-trash me-1"></i>Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default GalleryManagement;
