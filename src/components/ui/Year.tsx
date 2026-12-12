"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Copyright year that stays current even if the static build is old. */
export function Year({ buildYear }: { buildYear: number }) {
  const year = useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => buildYear,
  );
  return <>{year}</>;
}
