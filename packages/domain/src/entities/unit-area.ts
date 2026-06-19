import { z } from "zod";
import {
  unitAreaTypeSchema,
  type UnitAreaType,
} from "../enums/unit-area-type.js";

export interface UnitArea {
  id: string;
  unitId: string;
  type: UnitAreaType;
}

export const createUnitAreaSchema = z.object({
  unitId: z.string().cuid(),
  type: unitAreaTypeSchema,
});

export type CreateUnitAreaInput = z.infer<typeof createUnitAreaSchema>;

export function createUnitArea(input: CreateUnitAreaInput): UnitArea {
  const data = createUnitAreaSchema.parse(input);
  return {
    ...data,
    id: "",
  };
}
