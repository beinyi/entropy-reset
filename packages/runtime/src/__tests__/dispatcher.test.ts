import { describe, it, expect, vi, beforeEach } from "vitest";
import { Dispatcher } from "../dispatcher";

type Events = {
  entropy: number;
  reset: string;
};

describe("Dispatcher", () => {
  let dispatcher: Dispatcher<Events>;

  beforeEach(() => {
    dispatcher = new Dispatcher<Events>();
  });

  it("вызов обработчика", () => {
    const handler = vi.fn();
    dispatcher.subscribe("entropy", handler);

    dispatcher.dispatch("entropy", 42);

    expect(handler).toHaveBeenCalledWith(42);
  });

  it("отписка от обработчика", () => {
    const handler = vi.fn();
    const unsubscribe = dispatcher.subscribe("entropy", handler);

    unsubscribe();
    dispatcher.dispatch("entropy", 1);

    expect(handler).not.toHaveBeenCalled();
  });

  it("двойная подписка", () => {
    const handler = vi.fn();
    dispatcher.subscribe("entropy", handler);
    dispatcher.subscribe("entropy", handler);

    dispatcher.dispatch("entropy", 5);

    expect(handler).toHaveBeenCalledTimes(1);
  });

  it("вызов afterEveryComand", () => {
    const afterHandler = vi.fn();
    dispatcher.afterEveryComand(afterHandler);

    dispatcher.dispatch("entropy", 10);
    dispatcher.dispatch("reset", "hi");

    expect(afterHandler).toHaveBeenCalledTimes(2);
  });

  it("отписка от afterEveryComand", () => {
    const afterHandler = vi.fn();
    const unsubscribe = dispatcher.afterEveryComand(afterHandler);

    unsubscribe();
    dispatcher.dispatch("entropy", 99);

    expect(afterHandler).not.toHaveBeenCalled();
  });

  it("предупреждение при отсутствии обработчиков", () => {
    const spy = vi.spyOn(console, "warn").mockImplementation(() => {});
    dispatcher.dispatch("entropy", 123);

    expect(spy).toHaveBeenCalledWith("No handlers for event: entropy");
    spy.mockRestore();
  });
});
