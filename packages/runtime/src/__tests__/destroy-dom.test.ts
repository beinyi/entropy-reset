import { describe, it, expect, vi } from "vitest";
import { destroyDOM } from "../destroy-dom";
import { mountDOM } from "../mount-dom";
import type { Node } from "../types/h.types";

describe("destroyDOM", () => {
  it("удаление текста", () => {
    const container = document.createElement("div");
    const vNode: Node = { type: "text", value: "hello" };
    mountDOM(vNode, container);

    expect(container.textContent).toBe("hello");

    destroyDOM(vNode);

    expect(container.textContent).toBe("");
    expect("el" in vNode).toBe(false);
  });

  it("удаление ноды с дочерними узлами", () => {
    const container = document.createElement("div");
    const vNode: Node = {
      type: "element",
      tag: "div",
      props: {},
      children: [{ type: "text", value: "child" }],
    };
    mountDOM(vNode, container);

    expect(container.innerHTML).toBe("<div>child</div>");

    destroyDOM(vNode);

    expect(container.innerHTML).toBe("");
  });

  it("удаление event listeners", () => {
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
    expect(handler).toHaveBeenCalledTimes(1);

    destroyDOM(vNode);
    btn.click(); // обработчик уже удалён
    expect(handler).toHaveBeenCalledTimes(1);
    expect(vNode.eventListeners).toBeUndefined();
  });

  it("удаление фрагмента с дочерними узлами", () => {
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

    destroyDOM(vNode);

    expect(container.textContent).toBe("");
  });

  it("неподдерживаемый тип", () => {
    // @ts-expect-error — неподдерживаемый тип
    const vNode = { type: "unknown" } as Node;
    expect(() => destroyDOM(vNode)).toThrow();
  });
});
