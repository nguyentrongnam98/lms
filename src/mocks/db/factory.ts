let counter = 0;
export function nextId(prefix: string): string {
  return `${prefix}_${++counter}_${Date.now().toString(36)}`;
}

export function pick<T>(arr: T[]): T {
  const i = Math.floor(Math.random() * arr.length);
  return arr[i]!;
}

export function range(n: number): number[] {
  return Array.from({ length: n }, (_, i) => i);
}
