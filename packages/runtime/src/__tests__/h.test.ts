import { describe, it, expect } from "vitest";
import { h, hString, hFragment } from "../h";

describe("hString", () => {
  it("текстовая нода", () => {
    expect(hString("entropy")).toEqual({ value: "entropy", type: "text" });
  });

  it("пустая строка", () => {
    expect(hString("")).toEqual({ value: "", type: "text" });
  });
});

describe("h", () => {
  it("пустая нода div", () => {
    expect(h("div")).toEqual({
      tag: "div",
      props: {},
      children: [],
      type: "element",
    });
  });

  it("props", () => {
    const node = h("span", {
      attribytes: { id: "test", className: "entropy" },
    });
    expect(node.props.attribytes).toEqual({ id: "test", className: "entropy" });
  });

  it("style", () => {
    const node = h("span", { style: { border: "1px solid red" } });
    expect(node.props.style).toEqual({ border: "1px solid red" });
  });

  it("текстовые ноды", () => {
    const node = h("p", {}, ["reset"]);
    expect(node.children).toEqual([{ value: "reset", type: "text" }]);
  });

  it("null фильтр", () => {
    const node = h("ul", {}, [null, "item"]);
    expect(node.children).toEqual([{ value: "item", type: "text" }]);
  });

  it("ноды без изменений", () => {
    const textNode = hString("hi");
    const node = h("p", {}, [textNode]);
    expect(node.children[0]).toBe(textNode); // по ссылке тот же объект
  });
});

describe("hFragment", () => {
  it("фрагмент с children", () => {
    const node = hFragment(["entropy"]);
    expect(node).toEqual({
      type: "fragment",
      children: [{ value: "entropy", type: "text" }],
    });
  });

  it("отфильтровывает null из детей", () => {
    const node = hFragment([null, "a", null, "b"]);
    expect(node.children).toEqual([
      { value: "a", type: "text" },
      { value: "b", type: "text" },
    ]);
  });
});
