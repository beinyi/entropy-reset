import type {
  ElementNode,
  FragmentNode,
  Node,
  TextNode,
} from "./types/h.types";
import { setAttributes } from "./attributes";
import { addEventListeners } from "./events";

export function mountDOM(vNode: Node, container: HTMLElement) {
  switch (vNode.type) {
    case "element":
      createElementNode(vNode, container);
      break;
    case "fragment":
      createFragmentNode(vNode, container);
      break;
    case "text":
      createTextNode(vNode, container);
      break;
    default:
      throw new Error(`Can't mount DOM of type: ${vNode["type"]}`);
  }
}

function createTextNode(vNode: TextNode, container: HTMLElement) {
  const { value } = vNode;
  const textNode = document.createTextNode(value);
  vNode.el = textNode;

  container.append(textNode);
}

function createElementNode(vNode: ElementNode, container: HTMLElement) {
  const { tag, props, children } = vNode;
  const el = document.createElement(tag);
  vNode.el = el;

  addProps(el, props, vNode);

  for (const child of children) {
    mountDOM(child, el);
  }
  container.append(el);
}

function addProps(
  element: HTMLElement,
  props: ElementNode["props"],
  vNode: ElementNode
) {
  const { on: events, ...attrs } = props;

  vNode.eventListeners = addEventListeners(events, element);
  setAttributes(element, attrs);
}

function createFragmentNode(vNode: FragmentNode, container: HTMLElement) {
  const { children } = vNode;
  vNode.el = container;

  for (const child of children) {
    mountDOM(child, container);
  }
}
