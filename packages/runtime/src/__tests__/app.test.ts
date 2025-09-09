import { describe, it, expect } from "vitest";
import { createApp } from "../app";
import type { Node } from "../types/h.types";
import type { Emit, ReducerMap } from "../types/app.types";

type State = { count: number };
type Events = { increment: number; set: number };

function view(state: State, emit: Emit<Events>): Node {
  return {
    type: "element",
    tag: "div",
    props: {
      on: {
        click: () => emit("increment", 1),
      },
    },
    children: [{ type: "text", value: String(state.count) }],
  };
}

const reducers: ReducerMap<State, Events> = {
  increment: (state, payload) => ({
    count: state.count + payload,
  }),
  set: (_, payload) => ({ count: payload }),
};

describe("createApp", () => {
  it("рендер initial state", () => {
    const app = createApp<State, Events>({ count: 0 }, view, reducers);
    const container = document.createElement("div");

    app.mount(container);

    expect(container.textContent).toBe("0");
  });

  it("обновление и рендер", () => {
    const app = createApp<State, Events>({ count: 0 }, view, reducers);
    const container = document.createElement("div");
    app.mount(container);

    // диспатчим событие напрямую
    (container.firstChild as HTMLElement).click();

    expect(container.textContent).toBe("1");
  });

  it("unmount и очистка", () => {
    const app = createApp<State, Events>({ count: 1 }, view, reducers);
    const container = document.createElement("div");
    app.mount(container);

    expect(container.textContent).toBe("1");

    app.unmount();

    expect(container.textContent).toBe("");
  });
});
