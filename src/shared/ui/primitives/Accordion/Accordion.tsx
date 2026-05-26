import { forwardRef } from 'react';
import * as RadixAccordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/shared/lib/cn';

const Root = RadixAccordion.Root;

const Item = forwardRef<
  React.ElementRef<typeof RadixAccordion.Item>,
  React.ComponentPropsWithoutRef<typeof RadixAccordion.Item>
>(function AccordionItem({ className, ...props }, ref) {
  return <RadixAccordion.Item ref={ref} className={cn('border-b border-border', className)} {...props} />;
});

const Trigger = forwardRef<
  React.ElementRef<typeof RadixAccordion.Trigger>,
  React.ComponentPropsWithoutRef<typeof RadixAccordion.Trigger>
>(function AccordionTrigger({ className, children, ...props }, ref) {
  return (
    <RadixAccordion.Header className="flex">
      <RadixAccordion.Trigger
        ref={ref}
        className={cn(
          'flex flex-1 items-center justify-between py-4 text-sm font-medium transition-all hover:underline',
          '[&[data-state=open]>svg]:rotate-180',
          className
        )}
        {...props}
      >
        {children}
        <ChevronDown className="h-4 w-4 shrink-0 transition-transform" />
      </RadixAccordion.Trigger>
    </RadixAccordion.Header>
  );
});

const Content = forwardRef<
  React.ElementRef<typeof RadixAccordion.Content>,
  React.ComponentPropsWithoutRef<typeof RadixAccordion.Content>
>(function AccordionContent({ className, children, ...props }, ref) {
  return (
    <RadixAccordion.Content
      ref={ref}
      className="overflow-hidden text-sm data-[state=closed]:animate-out data-[state=open]:animate-in"
      {...props}
    >
      <div className={cn('pb-4 pt-0', className)}>{children}</div>
    </RadixAccordion.Content>
  );
});

export const Accordion = Object.assign(Root, { Item, Trigger, Content });
