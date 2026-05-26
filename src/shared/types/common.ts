declare const brand: unique symbol;
export type Brand<T, K extends string> = T & { readonly [brand]: K };

export function makeBrand<K extends string>(): <T>(value: T) => Brand<T, K> {
  return (value) => value as Brand<typeof value, K>;
}

export type DateString = Brand<string, 'DateString'>;
export type Id = string;
