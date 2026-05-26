import { forwardRef } from 'react';
import * as Radix from '@radix-ui/react-popover';
import { cn } from '@/shared/lib/cn';

const Root = Radix.Root;
const Trigger = Radix.Trigger;
const Anchor = Radix.Anchor;
const Close = Radix.Close;

const Content = forwardRef<
  React.ElementRef<typeof Radix.Content>,
  React.ComponentPropsWithoutRef<typeof Radix.Content>
>(function PopoverContent({ className, align = 'center', sideOffset = 4, ...props }, ref) {
  return (
    <Radix.Portal>
      <Radix.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}
        className={cn(
          'z-50 w-72 rounded-md border border-border bg-surface p-4 text-fg shadow-md outline-none',
          'data-[state=open]:animate-in data-[state=closed]:animate-out',
          className
        )}
        {...props}
      />
    </Radix.Portal>
  );
});

export const Popover = Object.assign(Root, { Trigger, Anchor, Close, Content });
