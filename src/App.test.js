import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders hero, capabilities, projects, and contact sections', () => {
  window.sessionStorage.setItem('faizi_intro_v2', '1');
  render(<App />);

  expect(screen.getAllByText(/Faizi/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/authidex\.com/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/xcrowhub\.com/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/sphericalguild\.space/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/@faizionweb3/i).length).toBeGreaterThan(0);
});

test('supports interactive bento tabs, milestones, project simulators, profile flip, and CV modal', () => {
  window.sessionStorage.setItem('faizi_intro_v2', '1');
  render(<App />);

  fireEvent.click(screen.getByRole('tab', { name: /Mini App/i }));
  expect(screen.getByText(/Telegram WebApp Submission Pipeline/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /Day 07/i }));
  expect(screen.getByText(/Creator loops kicked in/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /Inflated Reach/i }));
  expect(screen.getByText(/BUDGET BLOCKED/i)).toBeInTheDocument();

  const cardBtn = screen.getByRole('button', { name: /Toggle Faizi profile card details/i });
  fireEvent.click(cardBtn);
  expect(cardBtn).toHaveAttribute('aria-pressed', 'true');

  fireEvent.click(screen.getByRole('button', { name: /Show profile card front/i }));
  expect(cardBtn).toHaveAttribute('aria-pressed', 'false');

  const cvButtons = screen.getAllByRole('button', { name: /CV/i });
  fireEvent.click(cvButtons[0]);
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  expect(screen.getByText(/CURRICULUM VITAE/i)).toBeInTheDocument();
});

test('renders intro curtain on fresh session and allows skipping', () => {
  window.sessionStorage.removeItem('faizi_intro_v2');
  render(<App />);

  const status = screen.getByRole('status', { name: /Loading portfolio/i });
  expect(status).toBeInTheDocument();
  fireEvent.click(status);
});
