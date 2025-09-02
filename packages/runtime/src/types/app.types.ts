import type { EventMap } from "./dispatcher.types";

export type Reducer<T, K = unknown> = (state: T, payload: K) => T;

export type Emit<T> = (event: keyof T, payload: T[typeof event]) => void;

export type ReducerMap<State, Events extends EventMap> = {
  [K in keyof Events]: Reducer<State, Events[K]>;
};
