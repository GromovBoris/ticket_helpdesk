"use client";
import React, {
  createContext,
  type JSX,
  ReactNode,
  useContext,
  useRef,
} from "react";
import { create, StoreApi, useStore } from "zustand";
import { persist, PersistOptions } from "zustand/middleware";

export type ZustandStoreInitializer<T> = (
  set: (partial: T | ((state: T) => T | Partial<T>), replace?: false) => void,
) => T;

interface StoreCreatorResult<T> {
  Provider: ({
    children,
    initialState,
  }: {
    children: ReactNode;
    initialState?: Partial<T>;
    persistOptionsOverride?: Partial<PersistOptions<Partial<T>>>;
  }) => JSX.Element;
  useStore: <U>(selector: (state: T) => U) => U;
}

export const createZustandStore = <T extends Record<string, unknown>>(
  initializer: ZustandStoreInitializer<T>,
  persistOptions?: PersistOptions<Partial<T>>,
): StoreCreatorResult<T> => {
  const StoreContext = createContext<StoreApi<T> | null>(null);

  const Provider: StoreCreatorResult<T>["Provider"] = ({
    children,
    initialState,
    persistOptionsOverride,
  }) => {
    const storeRef = useRef<StoreApi<T> | null>(null);

    if (!storeRef.current) {
      const storeCreator: ZustandStoreInitializer<T> = (set) => ({
        ...(initializer(set) ?? {}),
        ...initialState,
      });

      storeRef.current =
        typeof persistOptions === "object"
          ? create(
              persist<T>(storeCreator, {
                ...persistOptions,
                ...(persistOptionsOverride ?? {}),
              } as PersistOptions<T>),
            )
          : create<T>(storeCreator);
    }

    return (
      <StoreContext.Provider value={storeRef.current}>
        {children}
      </StoreContext.Provider>
    );
  };

  const useStoreContext: StoreCreatorResult<T>["useStore"] = <U,>(
    selector: (state: T) => U,
  ): U => {
    const store = useContext(StoreContext);
    if (!store) {
      throw new Error("useStoreContext must be used within a Provider");
    }

    return useStore(store, selector);
  };

  return { Provider, useStore: useStoreContext };
};
