import { forwardRef } from 'react';
import * as Radix from '@radix-ui/react-dropdown-menu';
import { cn } from '@/shared/lib/cn';

const Root = Radix.Root;
const Trigger = Radix.Trigger;

const Content = forwardRef<
  React.ElementRef<typeof Radix.Content>,
  React.ComponentPropsWithoutRef<typeof Radix.Content>
>(function DropdownMenuContent({ className, sideOffset = 4, ...props }, ref) {
  return (
    <Radix.Portal>
      <Radix.Content
        ref={ref}
        sideOffset={sideOffset}
        className={cn(
          'z-50 min-w-[8rem] overflow-hidden rounded-md border border-border bg-surface p-1 text-fg shadow-md',
          'data-[state=open]:animate-in data-[state=closed]:animate-out',
          className
        )}
        {...props}
      />
    </Radix.Portal>
  );
});

const Item = forwardRef<
  React.ElementRef<typeof Radix.Item>,
  React.ComponentPropsWithoutRef<typeof Radix.Item>
>(function DropdownMenuItem({ className, ...props }, ref) {
  return (
    <Radix.Item
      ref={ref}
      className={cn(
        'relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none',
        'focus:bg-surface-muted',
        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className
      )}
      {...props}
    />
  );
});

const Separator = forwardRef<
  React.ElementRef<typeof Radix.Separator>,
  React.ComponentPropsWithoutRef<typeof Radix.Separator>
>(function DropdownMenuSeparator({ className, ...props }, ref) {
  return <Radix.Separator ref={ref} className={cn('-mx-1 my-1 h-px bg-border', className)} {...props} />;
});

const Label = forwardRef<
  React.ElementRef<typeof Radix.Label>,
  React.ComponentPropsWithoutRef<typeof Radix.Label>
>(function DropdownMenuLabel({ className, ...props }, ref) {
  return <Radix.Label ref={ref} className={cn('px-2 py-1.5 text-sm font-semibold', className)} {...props} />;
});

export const DropdownMenu = Object.assign(Root, { Trigger, Content, Item, Separator, Label });
