import { forwardRef } from 'react';
import * as RadixAvatar from '@radix-ui/react-avatar';
import { cn } from '@/shared/lib/cn';

const Root = forwardRef<
  React.ElementRef<typeof RadixAvatar.Root>,
  React.ComponentPropsWithoutRef<typeof RadixAvatar.Root>
>(function Avatar({ className, ...props }, ref) {
  return (
    <RadixAvatar.Root
      ref={ref}
      className={cn('relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full', className)}
      {...props}
    />
  );
});

const Image = forwardRef<
  React.ElementRef<typeof RadixAvatar.Image>,
  React.ComponentPropsWithoutRef<typeof RadixAvatar.Image>
>(function AvatarImage({ className, ...props }, ref) {
  return <RadixAvatar.Image ref={ref} className={cn('aspect-square h-full w-full', className)} {...props} />;
});

const Fallback = forwardRef<
  React.ElementRef<typeof RadixAvatar.Fallback>,
  React.ComponentPropsWithoutRef<typeof RadixAvatar.Fallback>
>(function AvatarFallback({ className, ...props }, ref) {
  return (
    <RadixAvatar.Fallback
      ref={ref}
      className={cn('flex h-full w-full items-center justify-center bg-surface-muted text-fg', className)}
      {...props}
    />
  );
});

export const Avatar = Object.assign(Root, { Image, Fallback });
