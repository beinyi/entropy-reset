import { removeEventListeners } from "./events";
import type {
  ElementNode,
  FragmentNode,
  Node,
  TextNode,
} from "./types/h.types";

export function destroyDOM(vNode: Node) {
  const { type } = vNode;
  switch (type) {
    case "text": {
      removeTextNode(vNode);
      break;
    }
    case "element": {
      removeElementNode(vNode);
      break;
    }
    case "fragment": {
      removeFragmentNodes(vNode);
      break;
    }
    default: {
      throw new Error(`Can't destroy DOM of type: ${type}`);
    }
  }

  delete vNode.el;
}

function removeTextNode(vNode: TextNode) {
  const { el } = vNode;

  if (el) {
    el.remove();
  }
}

function removeElementNode(vNode: ElementNode) {
  const { el, children, eventListeners } = vNode;

  el?.remove();

  children.forEach(destroyDOM);

  if (eventListeners && el) {
    removeEventListeners(eventListeners, el);
    delete vNode.eventListeners;
  }
}

function removeFragmentNodes(vNode: FragmentNode) {
  const { children } = vNode;
  children.forEach(destroyDOM);
}
