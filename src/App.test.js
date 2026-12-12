import { render, screen } from '@testing-library/react';
import App from './App';

test('renders company brand in navigation', () => {
  render(<App />);
  const brandElement = screen.getAllByText(/EXPENDABLES CIVIL ENGINEERS LTD/i)[0];
  expect(brandElement).toBeInTheDocument();
});
