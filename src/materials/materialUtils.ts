import { MaterialFilterKey, MaterialFiltersState, MaterialItem } from "./materialTypes";

export const MATERIAL_FILTERS: { key: MaterialFilterKey; label: string }[] = [
  { key: "designType", label: "Design Type" },
  { key: "colour", label: "Colour" },
  { key: "fabricType", label: "Fabric Type" },
  { key: "patternScale", label: "Pattern Scale" },
  { key: "usage", label: "Usage" },
];

export const emptyMaterialFilters = (): MaterialFiltersState => ({
  designType: "",
  colour: "",
  fabricType: "",
  patternScale: "",
  usage: "",
});

export const getMaterialFilterOptions = (
  materials: MaterialItem[],
  key: MaterialFilterKey,
) =>
  Array.from(
    new Set(
      materials
        .map((material) => material[key])
        .filter((value) => value && value.trim().length > 0),
    ),
  ).sort((a, b) => a.localeCompare(b));

export const filterMaterials = (
  materials: MaterialItem[],
  filters: MaterialFiltersState,
  search: string,
) => {
  const normalizedSearch = search.trim().toLowerCase();
  return materials.filter((material) => {
    const matchesFilters = MATERIAL_FILTERS.every(({ key }) => {
      return !filters[key] || material[key] === filters[key];
    });

    if (!matchesFilters) {
      return false;
    }

    if (!normalizedSearch) {
      return true;
    }

    return [
      material.sku,
      material.designName,
      material.designType,
      material.colour,
      material.fabricType,
      material.composition,
      material.usage,
    ]
      .join(" ")
      .toLowerCase()
      .includes(normalizedSearch);
  });
};

export const getMaterialTitle = (material: MaterialItem) =>
  `${material.designName || "Untitled"} ${material.sku ? `(${material.sku})` : ""}`.trim();
