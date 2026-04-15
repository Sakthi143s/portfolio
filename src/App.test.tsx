/// <reference types="@testing-library/jest-dom" />
import { render, screen } from '@testing-library/react';
import App from './App';
import { describe, it, expect, vi } from 'vitest';

// Mock Particles to prevent JSDOM canvas errors
vi.mock('@tsparticles/react', () => {
  return {
    default: () => <div data-testid="particles-mock" />,
    initParticlesEngine: vi.fn(() => Promise.resolve())
  };
});

// Mock Chart JS Radar to prevent JSDOM canvas errors
vi.mock('react-chartjs-2', () => ({
  Radar: () => <div data-testid="radar-mock" />
}));

// Mock BootSequence to prevent asynchronous timer dependencies
vi.mock('./components/BootSequence', () => ({
  BootSequence: ({ onComplete }: { onComplete: () => void }) => {
    // Immediately invoke completion and render a mock div
    onComplete();
    return <div data-testid="boot-sequence-mock" />;
  }
}));

describe('App Integration', () => {
  it('shows the boot sequence initially, then mounts main dashboard', async () => {
    render(<App />);

    // Since we mocked BootSequence to immediately fire onComplete,
    // the main dashboard components should instantly be mounted.
    expect(screen.getByText('Sakthiswaran S')).toBeInTheDocument();
    expect(await screen.findByTestId('particles-mock')).toBeInTheDocument();
    expect(screen.getByTestId('radar-mock')).toBeInTheDocument();
  });
});
