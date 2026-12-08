import { render, screen } from '@testing-library/react';
import App from './App';

test('renders company brand in navigation', () => {
  render(<App />);
  const brandElement = screen.getByText(/TRIPLE S CIVIL ENGINEERS LTD/i);
  expect(brandElement).toBeInTheDocument();
});
