import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, test, expect } from 'vitest';
import App from './App';

describe('FavLinks app', () => {
  test('renders starter links for the user to browse', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /favlinks/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /mdn web docs/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /react documentation/i })).toBeInTheDocument();
  });

  test('adds a new favorite link from the form', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByLabelText(/site name/i), 'OpenAI');
    await user.type(screen.getByLabelText(/url/i), 'https://openai.com');
    await user.type(screen.getByLabelText(/category/i), 'AI');
    await user.click(screen.getByRole('button', { name: /add link/i }));

    expect(screen.getByRole('link', { name: /openai/i })).toHaveAttribute('href', 'https://openai.com');
    expect(screen.getByText(/^ai$/i)).toBeInTheDocument();
  });

  test('shows validation if the user submits an incomplete form', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(screen.getByLabelText(/site name/i), 'Missing URL');
    await user.click(screen.getByRole('button', { name: /add link/i }));

    expect(screen.getByText(/site name, url, and category are required/i)).toBeInTheDocument();
  });

  test('removes a link when delete is pressed', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole('button', { name: /remove mdn web docs/i }));

    expect(screen.queryByRole('link', { name: /mdn web docs/i })).not.toBeInTheDocument();
  });
});
