import { useSyncExternalStore } from "react";
import { createSignal } from "./createSignal";

export const useSignal = <T>(
  signal: ReturnType<typeof createSignal<T>>
): T => {
  return useSyncExternalStore(
    signal.subscribe,
    signal.getSnapshot,
    signal.getSnapshot
  );
};