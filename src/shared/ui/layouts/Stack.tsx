import { type ElementType, type ComponentPropsWithoutRef } from 'react';
import { cn } from '@/shared/lib/cn';

type StackOwnProps<E extends ElementType> = {
  as?: E;
  direction?: 'row' | 'column';
  gap?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between';
  className?: string;
};

type StackProps<E extends ElementType> = StackOwnProps<E> &
  Omit<ComponentPropsWithoutRef<E>, keyof StackOwnProps<E>>;

const gapMap = {
  none: 'gap-0',
  xs: 'gap-1',
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-8',
} as const;

const alignMap = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
} as const;

const justifyMap = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
} as const;

export function Stack<E extends ElementType = 'div'>({
  as,
  direction = 'column',
  gap = 'md',
  align,
  justify,
  className,
  ...rest
}: StackProps<E>) {
  const Component = (as ?? 'div') as ElementType;
  return (
    <Component
      className={cn(
        'flex',
        direction === 'row' ? 'flex-row' : 'flex-col',
        gapMap[gap],
        align && alignMap[align],
        justify && justifyMap[justify],
        className
      )}
      {...rest}
    />
  );
}
