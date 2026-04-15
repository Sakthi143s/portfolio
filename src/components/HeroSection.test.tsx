/// <reference types="@testing-library/jest-dom" />
import { render, screen } from '@testing-library/react';
import { HeroSection } from './HeroSection';
import { describe, it, expect } from 'vitest';

describe('HeroSection', () => {
  it('renders correctly with the user name', () => {
    render(<HeroSection />);
    expect(screen.getByText('Sakthiswaran S')).toBeInTheDocument();
    expect(screen.getByText(/Data Analyst \| AI & Data Science Student/i)).toBeInTheDocument();
    expect(screen.getByText(/View Architecture/i)).toBeInTheDocument();
  });
});
