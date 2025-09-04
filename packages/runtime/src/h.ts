import type {
  ElementNode,
  FragmentNode,
  Node,
  Props,
  TextNode,
} from "./types/h.types";
import { withoutNulls } from "./utils/arrays";

export function h<T extends HTMLElement = HTMLElement>(
  tag: string,
  props: Partial<Props<T>> = {},
  children: Array<Node | string | null> = []
): ElementNode<T> {
  return {
    tag,
    props,
    children: mapTextNodes(withoutNulls(children)),
    type: "element",
  };
}

function mapTextNodes(children: Array<Node | string>): Node[] {
  return children.map((child) =>
    typeof child === "string" ? hString(child) : child
  );
}

export function hString(text: string): TextNode {
  return {
    value: text,
    type: "text",
  };
}

export function hFragment(vNodes: Node[]): FragmentNode {
  return {
    children: mapTextNodes(withoutNulls(vNodes)),
    type: "fragment",
  };
}
