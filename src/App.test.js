import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders hero, capabilities, sunset projects, and contact sections', () => {
  render(<App />);

  expect(screen.getAllByText(/Faizi/i).length).toBeGreaterThan(0);
  expect(screen.getByText(/Telegram Bots & Mini Apps/i)).toBeInTheDocument();
  expect(screen.getByText(/authidex\.com/i)).toBeInTheDocument();
  expect(screen.getByText(/xcrowhub\.com/i)).toBeInTheDocument();
  expect(screen.getByText(/sphericalguild\.space/i)).toBeInTheDocument();
  expect(screen.getAllByText(/Sunset · Archived/i)).toHaveLength(3);
  expect(screen.getAllByText(/@faizionweb3/i).length).toBeGreaterThan(0);
});

test('supports profile card flip and quick CV modal with sunset dates', () => {
  render(<App />);

  const flipBtn = screen.getByRole('button', { name: /Toggle Faizi profile card details/i });
  fireEvent.click(flipBtn);
  expect(flipBtn).toHaveAttribute('aria-pressed', 'true');

  fireEvent.click(screen.getByRole('button', { name: /Show profile card front/i }));
  expect(flipBtn).toHaveAttribute('aria-pressed', 'false');

  const cvBtns = screen.getAllByRole('button', { name: /Resume \/ CV/i });
  fireEvent.click(cvBtns[0]);
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  expect(screen.getAllByText(/2025 · Sunset/i)).toHaveLength(3);

  fireEvent.click(screen.getByRole('button', { name: /Close resume preview/i }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
