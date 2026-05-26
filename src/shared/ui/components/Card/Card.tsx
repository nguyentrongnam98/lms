import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/shared/lib/cn';

const Root = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function Card(
  { className, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn('rounded-lg border border-border bg-surface text-fg shadow-sm', className)}
      {...props}
    />
  );
});

const Header = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function Header(
  { className, ...props },
  ref
) {
  return <div ref={ref} className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />;
});

const Title = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(function Title(
  { className, ...props },
  ref
) {
  return <h3 ref={ref} className={cn('text-lg font-semibold leading-none', className)} {...props} />;
});

const Description = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  function Description({ className, ...props }, ref) {
    return <p ref={ref} className={cn('text-sm text-muted', className)} {...props} />;
  }
);

const Content = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function Content(
  { className, ...props },
  ref
) {
  return <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />;
});

const Footer = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function Footer(
  { className, ...props },
  ref
) {
  return <div ref={ref} className={cn('flex items-center p-6 pt-0', className)} {...props} />;
});

export const Card = Object.assign(Root, { Header, Title, Description, Content, Footer });
