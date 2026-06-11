import * as XLSX from "xlsx";
import { UsedMaterial } from "./materialSheetUtils";

export const exportMaterialSheet = (materials: UsedMaterial[], boardName = "moodboard") => {
  const rows = materials.map((material) => ({
    SKU: material.sku,
    "Design Name": material.designName,
    "Design Type": material.designType,
    Colour: material.colour,
    "Fabric Type": material.fabricType,
    Composition: material.composition,
    "Pattern Scale": material.patternScale,
    "Surface Technique": material.surfaceTechnique,
    Usage: material.usage,
    Hex: material.hex,
    "Weight (GSM)": material.weightGsm,
    Martindale: material.martindale,
    Count: material.count,
    Image: material.imageFile,
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  worksheet["!cols"] = [
    { wch: 12 },
    { wch: 24 },
    { wch: 16 },
    { wch: 28 },
    { wch: 18 },
    { wch: 24 },
    { wch: 14 },
    { wch: 18 },
    { wch: 16 },
    { wch: 12 },
    { wch: 14 },
    { wch: 12 },
    { wch: 8 },
    { wch: 18 },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Material Sheet");
  XLSX.writeFile(workbook, `${boardName.replace(/\s+/g, "-").toLowerCase()}-materials.xlsx`);
};
