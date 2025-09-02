import type { EventMap } from "./types/dispatcher.types";

export class Dispatcher<Events extends EventMap> {
  #subscribers: {
    [K in keyof Events]?: Array<(payload: Events[K]) => void>;
  } = {};
  #afterHandlers: Array<() => void> = [];

  subscribe<K extends keyof Events>(
    event: K,
    handler: (payload: Events[K]) => void
  ) {
    if (!this.#subscribers[event]) {
      this.#subscribers[event] = [];
    }

    const handlers = this.#subscribers[event];

    if (handlers && !handlers.includes(handler)) {
      handlers.push(handler);
      return () => {
        const idx = handlers.indexOf(handler);
        handlers.splice(idx, 1);
      };
    } else {
      return () => {};
    }
  }

  afterEveryComand(handler: () => void) {
    this.#afterHandlers.push(handler);

    return () => {
      const idx = this.#afterHandlers.indexOf(handler);
      this.#afterHandlers.splice(idx, 1);
    };
  }

  dispatch<K extends keyof Events>(event: K, payload: Events[K]) {
    if (this.#subscribers[event]) {
      const handlers = this.#subscribers[event];
      handlers.forEach((handler) => handler(payload));
    } else {
      console.warn(`No handlers for event: ${event.toString()}`);
    }

    this.#afterHandlers.forEach((handler) => handler());
  }
}
