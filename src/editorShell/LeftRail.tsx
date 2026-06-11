import React from "react";
import styles from "../style/editor.module.css";

const LeftRail: React.FC = () => (
  <nav className={styles.leftRail} aria-label="Editor tools">
    <button type="button" className={styles.railButtonActive} title="Materials">
      <i className="bi-grid-1x2" />
    </button>
    <button type="button" className={styles.railButton} title="Images">
      <i className="bi-image" />
    </button>
    <button type="button" className={styles.railButton} title="Text">
      <i className="bi-fonts" />
    </button>
    <button type="button" className={styles.railButton} title="Frames">
      <i className="bi-bounding-box" />
    </button>
    <button type="button" className={styles.railButton} title="Files">
      <i className="bi-folder" />
    </button>
  </nav>
);

export default LeftRail;
