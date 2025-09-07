import type { StyleProperty } from "./types/attributes.types";
import type { ElementNode } from "./types/h.types";

export function setAttributes(
  element: HTMLElement,
  attrs: Omit<ElementNode["props"], "on">
) {
  const { class: className, style, attribytes } = attrs;

  if (className) {
    setClass(element, className);
  }

  if (style) {
    for (const [name, value] of Object.entries(style)) {
      setStyle(element, name as keyof StyleProperty, value);
    }
  }

  if (attribytes) {
    for (const [attr, value] of Object.entries(attribytes)) {
      setAttribute(element, attr as keyof HTMLElement, value);
    }
  }
}

// Я уже не знаю как это затипизировать, сорри
function setAttribute<K extends keyof HTMLElement>(
  element: HTMLElement,
  name: K,
  value: HTMLElement[K] | null
) {
  if (value == null) {
    element.removeAttribute(name);
  } else if ((name as string).startsWith("data-")) {
    element.setAttribute(name as string, value as string);
  } else {
    element[name] = value;
  }
}

function setClass(element: HTMLElement, className: string | string[]) {
  element.className = "";

  if (Array.isArray(className)) {
    element.classList.add(...className);
  } else {
    element.className = className;
  }
}

export function setStyle(
  element: HTMLElement,
  name: keyof StyleProperty,
  value: string | number
) {
  // @ts-expect-error — TS не умеет маппить строку к CSS свойству
  element.style[name] = value;
}

export function removeStyle(element: HTMLElement, name: string) {
  element.style.removeProperty(name);
}
