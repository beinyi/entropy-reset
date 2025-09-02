import { destroyDOM } from "./destroy-dom";
import { Dispatcher } from "./dispatcher";
import { mountDOM } from "./mount-dom";
import type { Emit, ReducerMap } from "./types/app.types";
import type { EventMap } from "./types/dispatcher.types";
import type { Node } from "./types/h.types";

export function createApp<State extends object, Events extends EventMap>(
  state: State,
  view: (state: State, emit: Emit<Events>) => Node,
  reducers: ReducerMap<State, Events>
) {
  let parentEl: HTMLElement | null = null;
  let vDom: Node | null = null;

  const dispatcher = new Dispatcher<Events>();
  const subscriptions = [dispatcher.afterEveryComand(render)];

  for (const action in reducers) {
    const reducer = reducers[action];

    const subs = dispatcher.subscribe(action, (payload) => {
      state = reducer(state, payload);
    });
    subscriptions.push(subs);
  }

  function emit(event: keyof Events, payload: Events[typeof event]) {
    dispatcher.dispatch(event, payload);
  }

  function render() {
    if (vDom) {
      destroyDOM(vDom);
    }

    vDom = view(state, emit);
    if (parentEl && vDom) {
      mountDOM(vDom, parentEl);
    }
  }

  return {
    mount(_parentEl: HTMLElement) {
      parentEl = _parentEl;
      render();
    },
    unmount() {
      if (vDom) {
        destroyDOM(vDom);
      }
      vDom = null;
      subscriptions.forEach((unsubscribe) => unsubscribe());
    },
  };
}
