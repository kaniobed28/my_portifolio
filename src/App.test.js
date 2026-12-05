import { render, screen } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  // jsdom has no IntersectionObserver; framer-motion's whileInView needs one.
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

test('renders the hero and every featured product', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Obed Kani/i);
  ['Dropping', 'Campus Sell', 'Ghana Room Finder', 'Mntzion Map', 'TapPay'].forEach((name) => {
    expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument();
  });
});
