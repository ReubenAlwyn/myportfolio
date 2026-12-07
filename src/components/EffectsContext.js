
"use client";

import { createContext, useContext } from "react";

export const EffectsContext = createContext({
  enabled: true,
  ready: false,
  toggleEffects: () => {},
});

export function useEffectsEnabled() {
  return useContext(EffectsContext).enabled;
}

export function useEffectsControls() {
  return useContext(EffectsContext);
}
