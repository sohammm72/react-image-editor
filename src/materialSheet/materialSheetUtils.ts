import { StageData } from "../redux/currentStageData";
import { MaterialItem } from "../materials/materialTypes";

export type UsedMaterial = MaterialItem & {
  count: number;
};

export const getUsedMaterials = (stageData: StageData[]): UsedMaterial[] => {
  const materialMap = new Map<string, UsedMaterial>();

  stageData.forEach((item) => {
    const material = item.attrs.material as MaterialItem | undefined;
    if (!material?.sku) {
      return;
    }

    const existing = materialMap.get(material.sku);
    if (existing) {
      materialMap.set(material.sku, {
        ...existing,
        count: existing.count + 1,
      });
      return;
    }

    materialMap.set(material.sku, {
      ...material,
      count: 1,
    });
  });

  return Array.from(materialMap.values()).sort((a, b) => a.sku.localeCompare(b.sku));
};
