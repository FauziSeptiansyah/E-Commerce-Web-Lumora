import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False during SSR and hydration, so localStorage state never mismatches server HTML. */
export const useHydrated = () =>
  useSyncExternalStore(subscribe, () => true, () => false);
