
"use client";

import { createContext, useContext } from "react";

export const EffectsContext = createContext(true);

export function useEffectsEnabled() {
  return useContext(EffectsContext);
}
