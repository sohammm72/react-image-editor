import React from "react";
import Drag from "../util/Drag";
import TRIGGER from "../config/trigger";
import styles from "../style/editor.module.css";
import { MaterialItem } from "./materialTypes";

type MaterialCardProps = {
  material: MaterialItem;
};

const MaterialCard: React.FC<MaterialCardProps> = ({ material }) => (
  <article className={styles.materialCard}>
    <Drag
      dragType="copyMove"
      dragSrc={{
        trigger: TRIGGER.INSERT.IMAGE,
        "data-item-type": "image",
        src: material.imageSrc,
        material,
        materialSku: material.sku,
      }}>
      <img className={styles.materialThumb} src={material.imageSrc} alt={material.designName} />
    </Drag>
    <div className={styles.materialMeta}>
      <span className={styles.materialType}>{material.designType || "Material"}</span>
      <strong>{material.designName}</strong>
      <span>{material.sku}</span>
      <span>{material.fabricType || material.usage || "Unspecified"}</span>
    </div>
  </article>
);

export default MaterialCard;
