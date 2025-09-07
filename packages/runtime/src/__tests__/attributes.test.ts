import { describe, it, expect } from "vitest";
import { setAttributes, setStyle, removeStyle } from "../attributes";

describe("setAttributes", () => {
  it("класс строкой", () => {
    const el = document.createElement("div");
    setAttributes(el, { class: "entropy" });
    expect(el.className).toBe("entropy");
  });

  it("класс массивом", () => {
    const el = document.createElement("div");
    setAttributes(el, { class: ["entropy", "reset"] });
    expect(el.classList.contains("entropy")).toBe(true);
    expect(el.classList.contains("reset")).toBe(true);
  });

  it("стили", () => {
    const el = document.createElement("div");
    setAttributes(el, {
      style: { color: "red", fontSize: "16px" },
    });
    expect(el.style.color).toBe("red");
    expect(el.style.fontSize).toBe("16px");
  });

  it("атрибуты как свойства", () => {
    const el = document.createElement("div");
    setAttributes(el, { attribytes: { id: "entropy", title: "reset" } });
    expect(el.id).toBe("entropy");
    expect(el.title).toBe("reset");
  });

  it("устанавливает data-атрибуты", () => {
    const el = document.createElement("div");
    setAttributes(el, { attribytes: { "data-entropy": "reset" } });
    expect(el.getAttribute("data-entropy")).toBe("reset");
  });

  it("удаляет атрибут, если значение null", () => {
    const el = document.createElement("div");
    el.setAttribute("title", "entropy");

    // @ts-expect-error — Хочу null
    setAttributes(el, { attribytes: { title: null } });
    expect(el.hasAttribute("title")).toBe(false);
  });
});

describe("setStyle", () => {
  it("устанавливает строковый стиль", () => {
    const el = document.createElement("div");
    setStyle(el, "color", "blue");
    expect(el.style.color).toBe("blue");
  });

  it("устанавливает числовой стиль (приводится к строке)", () => {
    const el = document.createElement("div");
    setStyle(el, "zIndex", 10);
    expect(el.style.zIndex).toBe("10");
  });
});

describe("removeStyle", () => {
  it("удаляет стиль", () => {
    const el = document.createElement("div");
    setStyle(el, "color", "red");
    expect(el.style.color).toBe("red");

    removeStyle(el, "color");
    expect(el.style.color).toBe("");
  });
});
