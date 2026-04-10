import { render, screen } from '@testing-library/react';
import Home from './Home';

test('renders the entry gate and profile links', () => {
  render(<Home />);
  expect(screen.getByRole('button', { name: /click to enter/i })).toBeInTheDocument();
  expect(screen.getByText(/authidex\.com/i)).toBeInTheDocument();
});
