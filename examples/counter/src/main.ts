import { createApp } from "entropy-reset";
import { h } from "entropy-reset";
import type { Emit, StyleProperty } from "entropy-reset";
import type { ReducerMap } from "entropy-reset/dist/types/app.types";

interface State {
  count: number;
}

type Events = {
  increment: number;
  decrement: number;
};

const state: State = {
  count: 0,
};

const reducers: ReducerMap<State, Events> = {
  increment: (state, payload) => ({
    ...state,
    count: state.count + payload,
  }),
  decrement: (state, payload) => ({
    ...state,
    count: state.count - payload,
  }),
};

const styles: Record<string, StyleProperty> = {
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gridTemplateRows: "auto auto",
    gap: "10px",
    maxWidth: "400px",
    margin: "0 auto",
  },
  h: {
    gridColumn: "span 2",
    backgroundColor: "lightblue",
    padding: "20px",
    textAlign: "center",
  },
  button: {
    backgroundColor: "lightgreen",
    padding: "20px",
    textAlign: "center",
    fontSize: "2rem",
  },
};

function CounterView(state: State, emit: Emit<Events>) {
  function increment() {
    emit("increment", 1);
  }

  function decrement() {
    emit("decrement", 1);
  }

  return h(
    "div",
    {
      style: styles.container,
    },
    [
      h("h1", { style: styles.h }, ["Hello World"]),
      h("h1", { style: styles.h }, ["Count: ", state.count.toString()]),
      h("button", { style: styles.button, on: { click: decrement } }, ["-"]),
      h("button", { style: styles.button, on: { click: increment } }, ["+"]),
    ]
  );
}

const app = createApp<State, Events>(state, CounterView, reducers);

app.mount(document.body);
