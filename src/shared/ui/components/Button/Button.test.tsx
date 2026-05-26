import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

describe('Button', () => {
  it('renders as button by default', () => {
    render(<Button>click</Button>);
    expect(screen.getByRole('button', { name: 'click' })).toBeInTheDocument();
  });

  it('applies variant classes', () => {
    render(<Button variant="danger">delete</Button>);
    const btn = screen.getByRole('button');
    expect(btn.className).toContain('bg-danger');
  });

  it('applies size classes', () => {
    render(<Button size="lg">x</Button>);
    expect(screen.getByRole('button').className).toContain('h-12');
  });

  it('forwards onClick', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>x</Button>);
    await user.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('does not call onClick when loading', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button loading onClick={onClick}>x</Button>);
    await user.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('shows spinner when loading and hides children', () => {
    render(<Button loading>label</Button>);
    expect(screen.queryByText('label')).not.toBeInTheDocument();
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
  });

  it('renders as link via asChild', () => {
    render(<Button asChild><a href="/x">go</a></Button>);
    expect(screen.getByRole('link', { name: 'go' })).toHaveAttribute('href', '/x');
  });

  it('merges custom className', () => {
    render(<Button className="extra">x</Button>);
    expect(screen.getByRole('button').className).toContain('extra');
  });
});
