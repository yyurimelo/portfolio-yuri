"use client";

import { useState } from "react";

/**
 * Whether the page being rendered was reached with the browser's back or
 * forward buttons. Set by the scroll manager on `popstate` (which fires
 * before Next renders the destination) and cleared once that route settles.
 */
let historyNavigation = false;

export function markHistoryNavigation() {
  historyNavigation = true;
}

export function clearHistoryNavigation() {
  historyNavigation = false;
}

/**
 * Entrance animations are for first visits. When the user comes back to a
 * page they already saw, content should simply be there, not animate again.
 * Read once at mount, so later scroll-triggered reveals are unaffected.
 */
export function useSkipEntrance() {
  const [skip] = useState(() => historyNavigation);
  return skip;
}
