export type MaterialItem = {
  sku: string;
  imageFile: string;
  imageSrc: string;
  designName: string;
  designType: string;
  colour: string;
  fabricType: string;
  composition: string;
  patternScale: string;
  surfaceTechnique: string;
  usage: string;
  hex: string;
  weightGsm: string;
  martindale: string;
};

export type MaterialFilterKey =
  | "designType"
  | "colour"
  | "fabricType"
  | "patternScale"
  | "usage";

export type MaterialFiltersState = Record<MaterialFilterKey, string>;
