import { describe, it, expect, vi } from "vitest";
import {
  addEventListener,
  addEventListeners,
  removeEventListeners,
} from "../events";

describe("addEventListener", () => {
  it("навешивает обработчик", () => {
    const element = document.createElement("div");
    const handler = vi.fn();

    const result = addEventListener("click", handler, element);

    // Проверка что addEventListener был вызван
    element.click();
    expect(handler).toHaveBeenCalled();

    // Проверка возвращаемого значения
    expect(result).toBe(handler);
  });
});

describe("addEventListeners", () => {
  it("пустой объект, если listeners не переданы", () => {
    const element = document.createElement("div");
    const listeners = addEventListeners(undefined, element);
    expect(listeners).toEqual({});
  });

  it("пустой объект, если listeners = null", () => {
    const element = document.createElement("div");
    // @ts-expect-error проверяем рантайм null
    const listeners = addEventListeners(null, element);
    expect(listeners).toEqual({});
  });

  it("несколько слушателей", () => {
    const element = document.createElement("div");
    const onClick = vi.fn();
    const onInput = vi.fn();

    const listeners = addEventListeners(
      { click: onClick, input: onInput },
      element
    );

    // Проверяем возвращаемое значение
    expect(listeners).toEqual({ click: onClick, input: onInput });

    // Проверяем что события работают
    element.click();
    expect(onClick).toHaveBeenCalled();

    const inputEvent = new Event("input");
    element.dispatchEvent(inputEvent);
    expect(onInput).toHaveBeenCalled();
  });
});

describe("removeEventListeners", () => {
  it("удаляет обработчики", () => {
    const element = document.createElement("div");
    const onClick = vi.fn();

    const listeners = addEventListeners({ click: onClick }, element);

    // проверяем, что сначала работает
    element.click();
    expect(onClick).toHaveBeenCalledTimes(1);

    // удаляем
    removeEventListeners(listeners, element);

    element.click();
    expect(onClick).toHaveBeenCalledTimes(1); // больше не вызван
  });
});
