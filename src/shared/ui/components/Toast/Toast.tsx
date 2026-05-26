import { useEffect, useState, type ReactNode } from 'react';
import * as RadixToast from '@radix-ui/react-toast';
import { X } from 'lucide-react';
import { cn } from '@/shared/lib/cn';

type ToastVariant = 'default' | 'success' | 'danger';

type ToastPayload = {
  id: number;
  title: string;
  description?: string;
  variant?: ToastVariant;
};

type Listener = (payload: ToastPayload) => void;
const listeners = new Set<Listener>();
let counter = 0;

export function toast(input: { title: string; description?: string; variant?: ToastVariant }) {
  const payload: ToastPayload = { id: ++counter, ...input };
  listeners.forEach((l) => l(payload));
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastPayload[]>([]);

  useEffect(() => {
    const listener: Listener = (p) => setItems((cur) => [...cur, p]);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return (
    <RadixToast.Provider swipeDirection="right">
      {children}
      {items.map((item) => (
        <RadixToast.Root
          key={item.id}
          duration={4000}
          onOpenChange={(open) => {
            if (!open) setItems((cur) => cur.filter((i) => i.id !== item.id));
          }}
          className={cn(
            'group pointer-events-auto relative flex w-full items-center justify-between gap-2 overflow-hidden rounded-md border p-4 pr-6 shadow-lg',
            'data-[state=open]:animate-in data-[state=closed]:animate-out',
            item.variant === 'danger' && 'border-danger bg-danger text-danger-fg',
            item.variant === 'success' && 'border-success bg-success text-white',
            (!item.variant || item.variant === 'default') && 'border-border bg-surface text-fg'
          )}
        >
          <div className="grid gap-1">
            <RadixToast.Title className="text-sm font-semibold">{item.title}</RadixToast.Title>
            {item.description && (
              <RadixToast.Description className="text-sm opacity-90">
                {item.description}
              </RadixToast.Description>
            )}
          </div>
          <RadixToast.Close className="absolute right-1 top-1 rounded-md p-1 opacity-60 hover:opacity-100">
            <X className="h-4 w-4" />
          </RadixToast.Close>
        </RadixToast.Root>
      ))}
      <RadixToast.Viewport className="fixed bottom-0 right-0 z-50 flex max-h-screen w-full flex-col-reverse gap-2 p-4 sm:right-4 sm:bottom-4 sm:max-w-[420px]" />
    </RadixToast.Provider>
  );
}
