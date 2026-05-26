import { forwardRef } from 'react';
import * as RadixTabs from '@radix-ui/react-tabs';
import { cn } from '@/shared/lib/cn';

const Root = RadixTabs.Root;

const List = forwardRef<
  React.ElementRef<typeof RadixTabs.List>,
  React.ComponentPropsWithoutRef<typeof RadixTabs.List>
>(function TabsList({ className, ...props }, ref) {
  return (
    <RadixTabs.List
      ref={ref}
      className={cn('inline-flex h-10 items-center justify-start border-b border-border', className)}
      {...props}
    />
  );
});

const Trigger = forwardRef<
  React.ElementRef<typeof RadixTabs.Trigger>,
  React.ComponentPropsWithoutRef<typeof RadixTabs.Trigger>
>(function TabsTrigger({ className, ...props }, ref) {
  return (
    <RadixTabs.Trigger
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap px-4 py-2 text-sm font-medium text-muted',
        'hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
        'data-[state=active]:text-fg data-[state=active]:border-b-2 data-[state=active]:border-primary',
        className
      )}
      {...props}
    />
  );
});

const Content = forwardRef<
  React.ElementRef<typeof RadixTabs.Content>,
  React.ComponentPropsWithoutRef<typeof RadixTabs.Content>
>(function TabsContent({ className, ...props }, ref) {
  return <RadixTabs.Content ref={ref} className={cn('mt-4 focus-visible:outline-none', className)} {...props} />;
});

export const Tabs = Object.assign(Root, { List, Trigger, Content });
