import { createApp } from "entropy-reset";
import { h } from "entropy-reset";
import type { Emit, Reducer, StyleProperty } from "entropy-reset";

interface State {
  count: number;
}

interface ReducerMap {
  increment: Reducer<State, number>;
  decrement: Reducer<State, number>;
}

type Events = {
  increment: number;
  decrement: number;
};

const state: State = {
  count: 0,
};

const reducers: ReducerMap = {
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
    "grid-template-columns": "repeat(2, 1fr)",
    "grid-template-rows": "auto auto",
    gap: "10px",
    "max-width": "400px",
    margin: "0 auto",
  },
  h: {
    "grid-column": "span 2",
    "background-color": "lightblue",
    padding: "20px",
    "text-align": "center",
  },
  button: {
    "background-color": "lightgreen",
    padding: "20px",
    "text-align": "center",
    "font-size": "2rem",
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
