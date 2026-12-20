// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders cobbleforge title', () => {
    render(<App />);
    const titleElement = screen.getByText(/cobbleforge/i);
    expect(titleElement).toBeInTheDocument();
});
