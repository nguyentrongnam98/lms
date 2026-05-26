export const tokens = {
  color: {
    bg: 'var(--color-bg)',
    fg: 'var(--color-fg)',
    surface: 'var(--color-surface)',
    surfaceMuted: 'var(--color-surface-muted)',
    border: 'var(--color-border)',
    primary: 'var(--color-primary)',
    primaryFg: 'var(--color-primary-fg)',
    danger: 'var(--color-danger)',
    dangerFg: 'var(--color-danger-fg)',
    success: 'var(--color-success)',
    muted: 'var(--color-muted)',
  },
  radius: {
    sm: 'var(--radius-sm)',
    md: 'var(--radius-md)',
    lg: 'var(--radius-lg)',
  },
} as const;

export type ColorToken = keyof typeof tokens.color;
export type RadiusToken = keyof typeof tokens.radius;
