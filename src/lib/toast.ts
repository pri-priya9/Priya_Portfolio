import { createStore } from "./store";

export type ToastItem = { id: number; text: string };
export const toastStore = createStore<ToastItem[]>([]);
let id = 0;

export function toast(text: string): void {
  const item = { id: ++id, text };
  toastStore.set([...toastStore.get(), item].slice(-3));
  window.setTimeout(() => {
    toastStore.set(toastStore.get().filter((t) => t.id !== item.id));
  }, 2200);
}
