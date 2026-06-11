import React, { useMemo, useState } from "react";
import materialsData from "../data/materials.json";
import styles from "../style/editor.module.css";
import MaterialCard from "./MaterialCard";
import MaterialFilters from "./MaterialFilters";
import { MaterialFiltersState, MaterialItem } from "./materialTypes";
import { emptyMaterialFilters, filterMaterials } from "./materialUtils";

const materials = materialsData as MaterialItem[];

const MaterialCatalogPanel: React.FC = () => {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<MaterialFiltersState>(emptyMaterialFilters);

  const filteredMaterials = useMemo(
    () => filterMaterials(materials, filters, search),
    [filters, search],
  );

  return (
    <aside className={styles.catalogPanel}>
      <div className={styles.panelHeader}>
        <span>Materials</span>
        <strong>{filteredMaterials.length}</strong>
      </div>
      <input
        className={styles.searchInput}
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search SKU, design, color"
      />
      <MaterialFilters materials={materials} filters={filters} onChange={setFilters} />
      <div className={styles.materialGrid}>
        {filteredMaterials.map((material) => (
          <MaterialCard key={material.sku} material={material} />
        ))}
      </div>
    </aside>
  );
};

export default MaterialCatalogPanel;
