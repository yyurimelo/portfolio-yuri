import type { ComponentType } from "react";

import type { CoverKey } from "@/config/projects";

import { FlowDesignSystem } from "./flow-design-system";

/** Projects that ship a documented design system get a dedicated section. */
export const designSystems: Partial<Record<CoverKey, ComponentType>> = {
  flow: FlowDesignSystem,
};
