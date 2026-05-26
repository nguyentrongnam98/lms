import { forwardRef } from 'react';
import * as Radix from '@radix-ui/react-tooltip';
import { cn } from '@/shared/lib/cn';

const Provider = Radix.Provider;
const Root = Radix.Root;
const Trigger = Radix.Trigger;

const Content = forwardRef<
  React.ElementRef<typeof Radix.Content>,
  React.ComponentPropsWithoutRef<typeof Radix.Content>
>(function TooltipContent({ className, sideOffset = 4, ...props }, ref) {
  return (
    <Radix.Portal>
      <Radix.Content
        ref={ref}
        sideOffset={sideOffset}
        className={cn(
          'z-50 overflow-hidden rounded-md bg-fg px-3 py-1.5 text-xs text-bg shadow-md',
          'data-[state=delayed-open]:animate-in data-[state=closed]:animate-out',
          className
        )}
        {...props}
      />
    </Radix.Portal>
  );
});

export const Tooltip = Object.assign(Root, { Provider, Trigger, Content });
