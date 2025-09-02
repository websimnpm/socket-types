import type { WebsimSocket as WebsimSocketClass } from "./socket";

type WebsimSocketConstructor = typeof WebsimSocketClass;

declare global {
  interface Window {
    readonly WebsimSocket: WebsimSocketConstructor;
  }

  const WebsimSocket: WebsimSocketConstructor;
}

type WebsimSocket = InstanceType<WebsimSocketConstructor>;

export { WebsimSocket };
