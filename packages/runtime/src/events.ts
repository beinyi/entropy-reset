import type {
  EventHandler,
  ListenerEvent,
  ListenerList,
} from "./types/events.types";
import type { Props } from "./types/h.types";

export function addEventListener(
  event: ListenerEvent,
  handler: EventHandler,
  element: HTMLElement
) {
  element.addEventListener(event, handler);
  return handler;
}

export function addEventListeners(
  listeners: Props["on"] = {},
  element: HTMLElement
) {
  const addedListeners: ListenerList = {};

  if (!listeners) {
    return addedListeners;
  }

  for (const [event, handler] of Object.entries(listeners)) {
    addedListeners[event as ListenerEvent] = addEventListener(
      event as ListenerEvent,
      handler,
      element
    );
  }

  return addedListeners;
}

export function removeEventListeners(
  listeners: ListenerList,
  element: HTMLElement
) {
  for (const [event, handler] of Object.entries(listeners)) {
    element.removeEventListener(event, handler);
  }
}
