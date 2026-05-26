import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Stack } from './Stack';

describe('Stack', () => {
  it('renders as div by default', () => {
    render(<Stack data-testid="s">child</Stack>);
    expect(screen.getByTestId('s').tagName).toBe('DIV');
  });

  it('renders as the element specified in `as` prop', () => {
    render(<Stack as="section" data-testid="s">child</Stack>);
    expect(screen.getByTestId('s').tagName).toBe('SECTION');
  });

  it('renders as ul when as="ul"', () => {
    render(<Stack as="ul" data-testid="s"><li>x</li></Stack>);
    expect(screen.getByTestId('s').tagName).toBe('UL');
  });

  it('applies direction and gap classes', () => {
    render(<Stack direction="row" gap="md" data-testid="s">x</Stack>);
    const el = screen.getByTestId('s');
    expect(el.className).toContain('flex-row');
    expect(el.className).toContain('gap-4');
  });

  it('merges custom className', () => {
    render(<Stack className="custom-x" data-testid="s">x</Stack>);
    expect(screen.getByTestId('s').className).toContain('custom-x');
  });
});
