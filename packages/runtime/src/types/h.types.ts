import type { StyleProperty } from "./attributes.types";
import type { ListenerList } from "./events.types";

export type NodeType = "text" | "element" | "fragment";

export interface Props<T extends HTMLElement = HTMLElement> {
  on: ListenerList;
  style: StyleProperty;
  class: string | string[];
  attribytes: Partial<{ [key in keyof T | string]: string }>;
}

export interface ElementNode<T extends HTMLElement = HTMLElement> {
  tag: string;
  props: Partial<Props<T>>;
  children: Node[];
  type: Extract<NodeType, "element">;
  el?: HTMLElement;
  eventListeners?: ListenerList;
}

export interface TextNode {
  value: string;
  type: Extract<NodeType, "text">;
  el?: Text;
}

export interface FragmentNode {
  children: Node[];
  type: Extract<NodeType, "fragment">;
  el?: HTMLElement;
}

export type Node = ElementNode | TextNode | FragmentNode;

export type ChildrenArray = Array<Node | string | null>;
