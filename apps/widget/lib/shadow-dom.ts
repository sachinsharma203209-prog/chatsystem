export function createShadowRoot(host: HTMLElement) {
  return host.attachShadow({ mode: "open" });
}
