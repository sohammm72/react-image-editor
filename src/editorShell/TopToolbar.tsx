import React from "react";
import styles from "../style/editor.module.css";

type TopToolbarProps = {
  title: string;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onSave: () => void;
  onLoad: () => void;
  onExportImage: () => void;
  onOpenMaterialSheet: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
};

const TopToolbar: React.FC<TopToolbarProps> = ({
  title,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onSave,
  onLoad,
  onExportImage,
  onOpenMaterialSheet,
  onZoomIn,
  onZoomOut,
  onResetZoom,
}) => (
  <header className={styles.topToolbar}>
    <div className={styles.brandMark}>
      <span>m</span>
    </div>
    <button type="button" className={styles.fileButton}>
      <i className="bi-list" />
      File
    </button>
    <div className={styles.toolbarGroup}>
      <button type="button" className={styles.iconButton} onClick={onSave} title="Save">
        <i className="bi-save" />
      </button>
      <button type="button" className={styles.iconButton} onClick={onLoad} title="Load saved board">
        <i className="bi-folder2-open" />
      </button>
      <button
        type="button"
        className={styles.iconButton}
        onClick={onUndo}
        disabled={!canUndo}
        title="Undo">
        <i className="bi-arrow-counterclockwise" />
      </button>
      <button
        type="button"
        className={styles.iconButton}
        onClick={onRedo}
        disabled={!canRedo}
        title="Redo">
        <i className="bi-arrow-clockwise" />
      </button>
      <button type="button" className={styles.iconButton} onClick={onZoomOut} title="Zoom out">
        <i className="bi-zoom-out" />
      </button>
      <button type="button" className={styles.iconButton} onClick={onResetZoom} title="Reset zoom">
        <i className="bi-aspect-ratio" />
      </button>
      <button type="button" className={styles.iconButton} onClick={onZoomIn} title="Zoom in">
        <i className="bi-zoom-in" />
      </button>
    </div>
    <h1>{title}</h1>
    <div className={styles.toolbarGroupRight}>
      <button type="button" className={styles.toolbarButton} onClick={onExportImage}>
        <i className="bi-download" />
        Export Board
      </button>
      <button type="button" className={styles.primaryButton} onClick={onOpenMaterialSheet}>
        <i className="bi-table" />
        Material Sheet
      </button>
    </div>
  </header>
);

export default TopToolbar;
