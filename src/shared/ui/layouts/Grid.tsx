import { type ElementType, type ComponentPropsWithoutRef } from 'react';
import { cn } from '@/shared/lib/cn';

type GridProps<E extends ElementType> = {
  as?: E;
  cols?: 1 | 2 | 3 | 4 | 6 | 12;
  gap?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
} & Omit<ComponentPropsWithoutRef<E>, 'as' | 'cols' | 'gap' | 'className'>;

const colsMap = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
  6: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6',
  12: 'grid-cols-12',
} as const;

const gapMap = { none: 'gap-0', sm: 'gap-2', md: 'gap-4', lg: 'gap-6' } as const;

export function Grid<E extends ElementType = 'div'>({
  as,
  cols = 3,
  gap = 'md',
  className,
  ...rest
}: GridProps<E>) {
  const Component = (as ?? 'div') as ElementType;
  return <Component className={cn('grid', colsMap[cols], gapMap[gap], className)} {...rest} />;
}
