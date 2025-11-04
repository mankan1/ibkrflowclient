// One place to configure host/ports for web & native.
export const API_BASE =
  (typeof window !== "undefined" && (window as any).__API_BASE__) ||
  process.env.EXPO_PUBLIC_API_BASE ||
  process.env.REACT_APP_API_BASE ||
  "http://localhost:8080";

export const WS_URL =
  (typeof window !== "undefined" && (window as any).__WS_URL__) ||
  process.env.EXPO_PUBLIC_WS_URL ||
  process.env.REACT_APP_WS_URL ||
  "ws://localhost:8080/ws";
