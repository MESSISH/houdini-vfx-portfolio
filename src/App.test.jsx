import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App', () => {
    it('renders without crashing', () => {
        render(<App />);
        // Initially, the loader should be present
        // You might need to look for a specific element in the loader
        // For now, just ensuring render doesn't throw is a good start.
    });
});
