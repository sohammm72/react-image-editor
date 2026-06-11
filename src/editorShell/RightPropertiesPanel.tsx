import React from "react";
import { Node, NodeConfig } from "konva/lib/Node";
import styles from "../style/editor.module.css";
import { MaterialItem } from "../materials/materialTypes";

type RightPropertiesPanelProps = {
  selectedItems: Node<NodeConfig>[];
};

const getSelectedMaterial = (selectedItems: Node<NodeConfig>[]) =>
  selectedItems[0]?.attrs.material as MaterialItem | undefined;

const formatNumber = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value) ? Math.round(value * 100) / 100 : "-";

const RightPropertiesPanel: React.FC<RightPropertiesPanelProps> = ({ selectedItems }) => {
  const selected = selectedItems[0];
  const material = getSelectedMaterial(selectedItems);

  return (
    <aside className={styles.propertiesPanel}>
      <div className={styles.propertiesHeader}>
        <span>Properties</span>
        <i className="bi-sliders" />
      </div>
      {!selected ? (
        <div className={styles.emptyState}>
          <i className="bi-cursor" />
          <p>Select an object to inspect its material and object details.</p>
        </div>
      ) : (
        <>
          <section className={styles.propertySection}>
            <h2>Object</h2>
            <div className={styles.objectPreviewRow}>
              <div className={styles.objectPreview}>
                {material ? <img src={material.imageSrc} alt={material.designName} /> : null}
              </div>
              <div>
                <strong>{material?.designName || selected.attrs["data-item-type"]}</strong>
                <span>{material?.sku || selected.id()}</span>
              </div>
            </div>
            <dl className={styles.propertyGrid}>
              <dt>X</dt>
              <dd>{formatNumber(selected.x())}</dd>
              <dt>Y</dt>
              <dd>{formatNumber(selected.y())}</dd>
              <dt>W</dt>
              <dd>{formatNumber(selected.width() * selected.scaleX())}</dd>
              <dt>H</dt>
              <dd>{formatNumber(selected.height() * selected.scaleY())}</dd>
              <dt>Rotation</dt>
              <dd>{formatNumber(selected.rotation())}</dd>
            </dl>
          </section>
          <section className={styles.propertySection}>
            <h2>Material</h2>
            {material ? (
              <>
                <div className={styles.materialLargePreview}>
                  <img src={material.imageSrc} alt={material.designName} />
                </div>
                <dl className={styles.detailList}>
                  <dt>Design Type</dt>
                  <dd>{material.designType || "-"}</dd>
                  <dt>Colour</dt>
                  <dd>{material.colour || "-"}</dd>
                  <dt>Fabric Type</dt>
                  <dd>{material.fabricType || "-"}</dd>
                  <dt>Composition</dt>
                  <dd>{material.composition || "-"}</dd>
                  <dt>Pattern Scale</dt>
                  <dd>{material.patternScale || "-"}</dd>
                  <dt>Usage</dt>
                  <dd>{material.usage || "-"}</dd>
                  <dt>Martindale</dt>
                  <dd>{material.martindale || "-"}</dd>
                </dl>
              </>
            ) : (
              <p className={styles.mutedText}>This object is not linked to a material.</p>
            )}
          </section>
        </>
      )}
    </aside>
  );
};

export default RightPropertiesPanel;
