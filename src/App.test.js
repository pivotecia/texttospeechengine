// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders texttospeechengine title', () => {
    render(<App />);
    const titleElement = screen.getByText(/texttospeechengine/i);
    expect(titleElement).toBeInTheDocument();
});
