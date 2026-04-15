/// <reference types="@testing-library/jest-dom" />
import { render, screen } from '@testing-library/react';
import { ContactCTA } from './ContactCTA';
import { describe, it, expect } from 'vitest';

describe('ContactCTA', () => {
  it('renders the contact networks', () => {
    render(<ContactCTA />);
    expect(screen.getByText(/ping --email/i)).toBeInTheDocument();
    expect(screen.getByText(/\/in\/sakthiswarans/i)).toBeInTheDocument();
    expect(screen.getByText(/\/github/i)).toBeInTheDocument();
  });

  it('contains proper routing attributes', () => {
    render(<ContactCTA />);
    const emailAnchor = screen.getByRole('link', { name: /ping --email/i });
    expect(emailAnchor).toHaveAttribute('href', 'mailto:sakthiswaran451@gmail.com');
  });
});
