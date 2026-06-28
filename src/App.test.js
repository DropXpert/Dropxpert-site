import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./Home', () => () => <div>Faizi Portfolio</div>);

test('renders the app shell', () => {
  render(<App />);
  expect(screen.getByText(/Faizi Portfolio/i)).toBeInTheDocument();
});