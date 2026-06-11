import React from "react";
import styles from "../style/editor.module.css";
import { MaterialFiltersState, MaterialItem } from "./materialTypes";
import { MATERIAL_FILTERS, getMaterialFilterOptions } from "./materialUtils";

type MaterialFiltersProps = {
  materials: MaterialItem[];
  filters: MaterialFiltersState;
  onChange: (filters: MaterialFiltersState) => void;
};

const MaterialFilters: React.FC<MaterialFiltersProps> = ({ materials, filters, onChange }) => (
  <div className={styles.materialFilters}>
    {MATERIAL_FILTERS.map(({ key, label }) => (
      <label key={key} className={styles.filterField}>
        <span>{label}</span>
        <select
          value={filters[key]}
          onChange={(event) =>
            onChange({
              ...filters,
              [key]: event.target.value,
            })
          }>
          <option value="">All</option>
          {getMaterialFilterOptions(materials, key).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
    ))}
  </div>
);

export default MaterialFilters;
