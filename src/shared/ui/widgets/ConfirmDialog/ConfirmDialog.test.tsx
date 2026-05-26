import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConfirmDialog } from './ConfirmDialog';
import { Button } from '../../components/Button';

describe('ConfirmDialog', () => {
  it('calls onConfirm when confirm clicked', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    render(
      <ConfirmDialog
        title="Delete?"
        description="this cannot be undone"
        confirmLabel="Delete"
        onConfirm={onConfirm}
        trigger={<Button>open</Button>}
      />
    );
    await user.click(screen.getByRole('button', { name: 'open' }));
    await user.click(await screen.findByRole('button', { name: 'Delete' }));
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it('renders danger variant for destructive actions', async () => {
    const user = userEvent.setup();
    render(
      <ConfirmDialog
        title="X"
        confirmLabel="Yes"
        variant="danger"
        onConfirm={() => {}}
        trigger={<Button>open</Button>}
      />
    );
    await user.click(screen.getByRole('button', { name: 'open' }));
    const confirm = await screen.findByRole('button', { name: 'Yes' });
    expect(confirm.className).toContain('bg-danger');
  });
});
