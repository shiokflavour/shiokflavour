import type { AreaGuide } from "./area-guide-types";
import { BAY_GUIDE } from "./bay-guide";
import { KATONG_GUIDE } from "./katong-guide";
import { PADANG_GUIDE } from "./padang-guide";
import { LITTLE_INDIA_GUIDE } from "./little-india-guide";
import { ORCHARD_GUIDE } from "./orchard-guide";
import { SUPPER_GUIDE } from "./supper-guide";

export const AREA_GUIDES: Record<string, AreaGuide> = {
  bay: BAY_GUIDE,
  orchard: ORCHARD_GUIDE,
  supper: SUPPER_GUIDE,
  katong: KATONG_GUIDE,
  padang: PADANG_GUIDE,
  littleindia: LITTLE_INDIA_GUIDE,
};

export function getGuide(id: string): AreaGuide | undefined {
  return AREA_GUIDES[id];
}
