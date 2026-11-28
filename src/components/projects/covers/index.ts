import type { ComponentType } from "react";

import type { CoverKey } from "@/config/projects";

import { AgileCover } from "./agile-cover";
import { FlockCover } from "./flock-cover";
import { FlowCover } from "./flow-cover";
import { IprazosCover } from "./iprazos-cover";
import { LyraCover } from "./lyra-cover";
import { MobiCover } from "./mobi-cover";
import { NovaCover } from "./nova-cover";
import { PauloCover } from "./paulo-cover";
import type { CoverProps } from "./types";

/** One art-directed composition per project, looked up by slug. */
export const covers: Record<CoverKey, ComponentType<CoverProps>> = {
  flock: FlockCover,
  nova: NovaCover,
  agile: AgileCover,
  paulo: PauloCover,
  iprazos: IprazosCover,
  lyra: LyraCover,
  flow: FlowCover,
  mobi: MobiCover,
};

export type { CoverProps };
