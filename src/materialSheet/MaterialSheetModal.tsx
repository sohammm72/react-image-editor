import React from "react";
import styles from "../style/editor.module.css";
import { exportMaterialSheet } from "./exportMaterialSheet";
import { UsedMaterial } from "./materialSheetUtils";

type MaterialSheetModalProps = {
  materials: UsedMaterial[];
  open: boolean;
  onClose: () => void;
};

const MaterialSheetModal: React.FC<MaterialSheetModalProps> = ({ materials, open, onClose }) => {
  if (!open) {
    return null;
  }

  return (
    <div className={styles.modalBackdrop}>
      <section className={styles.sheetModal} role="dialog" aria-modal="true">
        <header className={styles.sheetHeader}>
          <div>
            <h2>Material Sheet</h2>
            <p>{materials.length} unique materials on this board</p>
          </div>
          <div className={styles.sheetActions}>
            <button
              type="button"
              className={styles.primaryButton}
              onClick={() => exportMaterialSheet(materials)}
              disabled={!materials.length}>
              <i className="bi-download" />
              Download Excel
            </button>
            <button type="button" className={styles.iconButton} onClick={onClose}>
              <i className="bi-x-lg" />
            </button>
          </div>
        </header>
        <div className={styles.sheetTableWrap}>
          <table className={styles.sheetTable}>
            <thead>
              <tr>
                <th>Image</th>
                <th>SKU</th>
                <th>Design</th>
                <th>Type</th>
                <th>Colour</th>
                <th>Fabric</th>
                <th>Composition</th>
                <th>Usage</th>
                <th>Martindale</th>
                <th>Count</th>
              </tr>
            </thead>
            <tbody>
              {materials.map((material) => (
                <tr key={material.sku}>
                  <td>
                    <img src={material.imageSrc} alt={material.designName} />
                  </td>
                  <td>{material.sku}</td>
                  <td>{material.designName}</td>
                  <td>{material.designType}</td>
                  <td>{material.colour}</td>
                  <td>{material.fabricType}</td>
                  <td>{material.composition}</td>
                  <td>{material.usage}</td>
                  <td>{material.martindale || "-"}</td>
                  <td>{material.count}</td>
                </tr>
              ))}
              {!materials.length ? (
                <tr>
                  <td colSpan={10} className={styles.emptySheet}>
                    Add materials to the board to build a material sheet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default MaterialSheetModal;
