import { type ReactNode } from 'react';
import { Dialog } from '../../primitives/Dialog';
import { Button } from '../../components/Button';

type ConfirmDialogProps = {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'primary' | 'danger';
  onConfirm: () => void;
  trigger: ReactNode;
};

export function ConfirmDialog({
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'primary',
  onConfirm,
  trigger,
}: ConfirmDialogProps) {
  return (
    <Dialog>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>{title}</Dialog.Title>
        {description && <Dialog.Description>{description}</Dialog.Description>}
        <div className="flex justify-end gap-2">
          <Dialog.Close asChild>
            <Button variant="ghost">{cancelLabel}</Button>
          </Dialog.Close>
          <Dialog.Close asChild>
            <Button variant={variant} onClick={onConfirm}>{confirmLabel}</Button>
          </Dialog.Close>
        </div>
      </Dialog.Content>
    </Dialog>
  );
}
