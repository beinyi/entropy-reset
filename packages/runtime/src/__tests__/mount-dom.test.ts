import { describe, it, expect, vi } from "vitest";
import { mountDOM } from "../mount-dom";
import type { Node } from "../types/h.types";

describe("mountDOM", () => {
  it("текст", () => {
    const container = document.createElement("div");
    const vNode: Node = { type: "text", value: "hello" };

    mountDOM(vNode, container);

    expect(container.textContent).toBe("hello");
    expect(vNode.el).toBeInstanceOf(Text);
  });

  it("элемент", () => {
    const container = document.createElement("div");
    const vNode: Node = {
      type: "element",
      tag: "span",
      props: { class: "foo", style: { fontSize: "20px" } },
      children: [],
    };

    mountDOM(vNode, container);

    const span = container.querySelector("span")!;
    expect(span.className).toBe("foo");
    expect(span.style.fontSize).toBe("20px");
  });

  it("фрагмент", () => {
    const container = document.createElement("div");
    const vNode: Node = {
      type: "fragment",
      children: [
        { type: "text", value: "a" },
        { type: "text", value: "b" },
      ],
    };

    mountDOM(vNode, container);

    expect(container.textContent).toBe("ab");
  });

  it("event listeners", () => {
    const container = document.createElement("div");
    const handler = vi.fn();
    const vNode: Node = {
      type: "element",
      tag: "button",
      props: { on: { click: handler } },
      children: [],
    };

    mountDOM(vNode, container);

    const btn = container.querySelector("button")!;
    btn.click();
    expect(handler).toHaveBeenCalled();
  });

  it("неподдерживаемый тип", () => {
    const container = document.createElement("div");

    // @ts-expect-error — неподдерживаемый тип
    const vNode = { type: "unknown" } as Node;

    expect(() => mountDOM(vNode, container)).toThrow();
  });

  it("childrens", () => {
    const container = document.createElement("div");
    const vNode: Node = {
      type: "element",
      tag: "div",
      props: {},
      children: [
        { type: "text", value: "hello" },
        {
          type: "element",
          tag: "span",
          props: { class: "child" },
          children: [{ type: "text", value: "world" }],
        },
      ],
    };

    mountDOM(vNode, container);

    // Проверяем, что структура DOM совпала
    expect(container.innerHTML).toBe(
      '<div>hello<span class="child">world</span></div>'
    );

    // И что ссылки el внутри vNode и детей реально указывают на DOM-узлы
    expect(vNode.el).toBeInstanceOf(HTMLElement);
    const divEl = vNode.el as HTMLElement;
    expect(divEl.querySelector("span")!.textContent).toBe("world");
  });
});
