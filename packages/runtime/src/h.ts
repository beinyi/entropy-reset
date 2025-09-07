import type {
  ChildrenArray,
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
  children: ChildrenArray = []
): ElementNode<T> {
  return {
    tag,
    props,
    children: mapTextNodes(withoutNulls(children)),
    type: "element",
  };
}

function mapTextNodes(children: ChildrenArray): Node[] {
  return withoutNulls(children).map((child) =>
    typeof child === "string" ? hString(child) : child
  );
}

export function hString(text: string): TextNode {
  return {
    value: text,
    type: "text",
  };
}

export function hFragment(vNodes: ChildrenArray): FragmentNode {
  return {
    children: mapTextNodes(withoutNulls(vNodes)),
    type: "fragment",
  };
}
