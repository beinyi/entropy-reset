export type ListenerList = Partial<{
  [K in keyof HTMLElementEventMap]?: EventHandler;
}>;

export type ListenerEvent = keyof HTMLElementEventMap;

export type EventHandler = (event: HTMLElementEventMap[ListenerEvent]) => void;
