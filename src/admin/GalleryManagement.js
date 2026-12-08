import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE, parseJsonSafe } from '../config';

const GALLERY_CATEGORIES = ['Construction', 'Renovation', 'Design & Finishing', 'Civil Works'];

const GalleryManagement = () => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Construction');
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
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
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const fetchGalleryItems = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/gallery`);
      if (response.ok) {
        const data = await parseJsonSafe(response);
        setGalleryItems(Array.isArray(data) ? data : []);
      } else {
        setMessage({ type: 'error', text: 'Failed to fetch gallery items.' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Network error. Could not fetch gallery items.' });
      console.error('Error fetching gallery items:', error);
    }
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setCategory('Construction');
    setImageFile(null);
    setPreviewUrl('');
    setEditingItem(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0] || null;
    setImageFile(file);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(file ? URL.createObjectURL(file) : '');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    if (!editingItem && !imageFile) {
      setMessage({ type: 'error', text: 'Please select an image to upload.' });
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('category', category);
    if (imageFile) {
      formData.append('image', imageFile);
    }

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
        setMessage({ type: 'success', text: data.message || 'Saved successfully.' });
        resetForm();
        fetchGalleryItems();
      } else {
        setMessage({ type: 'error', text: data.message || 'Operation failed.' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Network error. Please try again later.' });
      console.error('Error submitting gallery item:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setTitle(item.title);
    setDescription(item.description || '');
    setCategory(item.category || 'Construction');
    setImageFile(null);
    setPreviewUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this gallery item?')) {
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
        fetchGalleryItems();
      } else {
        setMessage({ type: 'error', text: data.message || 'Delete failed.' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Network error. Please try again later.' });
      console.error('Error deleting gallery item:', error);
    }
  };

  return (
    <section className="ts-admin-shell">
      <div className="container">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
          <div>
            <span className="ts-eyebrow mb-2">Gallery CMS</span>
            <h2 className="mb-0">Manage Photo Gallery</h2>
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

        {/* Upload / Edit Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3 border p-4 mb-5"
          style={{ boxShadow: 'var(--ts-shadow-sm)' }}
        >
          <h5 className="mb-3">
            {editingItem ? `Edit: ${editingItem.title}` : 'Upload New Project Photo'}
          </h5>

          <div className="row g-3">
            <div className="col-md-7">
              <label htmlFor="titleInput" className="form-label small fw-semibold mb-1">
                Project Title *
              </label>
              <input
                type="text"
                className="ts-input"
                id="titleInput"
                placeholder="e.g. Modern Villa Foundation — Gayaza"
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
                placeholder="Brief details about location, work scope, or milestone..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>

            <div className="col-12">
              <label htmlFor="imageUpload" className="form-label small fw-semibold mb-1">
                Project Photo {editingItem ? '(optional when editing)' : '*'}
              </label>
              <input
                ref={fileInputRef}
                type="file"
                className="ts-input"
                id="imageUpload"
                accept="image/*"
                onChange={handleImageChange}
                required={!editingItem}
              />
              {previewUrl && (
                <div className="mt-3">
                  <img
                    src={previewUrl}
                    alt="Selected upload preview"
                    className="rounded-3 border"
                    style={{ maxHeight: '180px', objectFit: 'cover' }}
                  />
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
                    ? 'Save Changes'
                    : 'Upload to Gallery'}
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

        {/* Gallery Items List */}
        <h5 className="mb-3">Published Gallery ({galleryItems.length})</h5>
        {galleryItems.length === 0 ? (
          <div className="bg-white rounded-3 border p-4 text-center text-muted small">
            No gallery items yet. Upload your first project photo above.
          </div>
        ) : (
          <div className="row g-4">
            {galleryItems.map((item) => {
              const fullImgUrl = item.imageUrl.startsWith('http')
                ? item.imageUrl
                : `${API_BASE}${item.imageUrl}`;
              return (
                <div key={item.id} className="col-sm-6 col-lg-4">
                  <div className="ts-gallery-card">
                    <div className="ts-gallery-thumb" style={{ cursor: 'default' }}>
                      <img src={fullImgUrl} alt={item.title} />
                      <span className="ts-cat-tag">{item.category || 'Construction'}</span>
                    </div>
                    <div className="p-3 d-flex flex-column flex-grow-1">
                      <h6 className="mb-1">{item.title}</h6>
                      <p className="small text-muted mb-3 flex-grow-1">{item.description}</p>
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
