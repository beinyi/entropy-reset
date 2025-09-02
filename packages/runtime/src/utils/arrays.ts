import type { Node } from "../types/h.types";

export function withoutNulls(arr: Array<Node | string | null>) {
  return arr.filter((item) => item != null);
}
