import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ToastProvider, toast } from './Toast';
import { Button } from '../Button';

describe('Toast', () => {
  it('shows a toast when toast() is called', async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <Button onClick={() => toast({ title: 'Saved', description: 'changes persisted' })}>
          fire
        </Button>
      </ToastProvider>
    );
    await user.click(screen.getByRole('button', { name: 'fire' }));
    expect(await screen.findByText('Saved')).toBeInTheDocument();
    expect(screen.getByText('changes persisted')).toBeInTheDocument();
  });

  it('renders danger variant', async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <Button onClick={() => toast({ title: 'Oops', variant: 'danger' })}>fire</Button>
      </ToastProvider>
    );
    await user.click(screen.getByRole('button', { name: 'fire' }));
    expect(await screen.findByText('Oops')).toBeInTheDocument();
  });
});
