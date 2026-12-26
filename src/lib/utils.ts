export { cn } from "cn";

export function fail(message: string): never {
  throw new Error(`[PFunctorAtlas] ${message}`);
}

export function assertNever(value: never, context = 'unexpected value'): never {
  return fail(`Unreachable (${context}): ${String(value)}`);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChild<T> = T extends { child?: any } ? Omit<T, "child"> : T;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChildren<T> = T extends { children?: any } ? Omit<T, "children"> : T;
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>;
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & { ref?: U | null };
