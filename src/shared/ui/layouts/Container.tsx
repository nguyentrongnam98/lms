import { type ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

type ContainerProps = {
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  className?: string;
};

const sizeMap = {
  sm: 'max-w-2xl',
  md: 'max-w-4xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  full: 'max-w-none',
} as const;

export function Container({ children, size = 'lg', className }: ContainerProps) {
  return <div className={cn('mx-auto w-full px-4', sizeMap[size], className)}>{children}</div>;
}
