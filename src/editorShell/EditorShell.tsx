import React from "react";
import { Node, NodeConfig } from "konva/lib/Node";
import styles from "../style/editor.module.css";
import MaterialCatalogPanel from "../materials/MaterialCatalogPanel";
import LeftRail from "./LeftRail";
import RightPropertiesPanel from "./RightPropertiesPanel";
import SelectedObjectToolbar from "./SelectedObjectToolbar";
import TopToolbar from "./TopToolbar";

type EditorShellProps = {
  children: React.ReactNode;
  selectedItems: Node<NodeConfig>[];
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
  onDuplicate: () => void;
  onDelete: () => void;
  onLayerUp: () => void;
  onLayerDown: () => void;
  onFlipHorizontal: () => void;
  onFlipVertical: () => void;
};

const EditorShell: React.FC<EditorShellProps> = ({
  children,
  selectedItems,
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
  onDuplicate,
  onDelete,
  onLayerUp,
  onLayerDown,
  onFlipHorizontal,
  onFlipVertical,
}) => (
  <div className={styles.editorApp}>
    <TopToolbar
      title="Material Moodboard"
      canUndo={canUndo}
      canRedo={canRedo}
      onUndo={onUndo}
      onRedo={onRedo}
      onSave={onSave}
      onLoad={onLoad}
      onExportImage={onExportImage}
      onOpenMaterialSheet={onOpenMaterialSheet}
      onZoomIn={onZoomIn}
      onZoomOut={onZoomOut}
      onResetZoom={onResetZoom}
    />
    <main className={styles.editorBody}>
      <LeftRail />
      <MaterialCatalogPanel />
      <section className={styles.canvasWorkspace}>{children}</section>
      <RightPropertiesPanel selectedItems={selectedItems} />
    </main>
    <SelectedObjectToolbar
      selectedItems={selectedItems}
      onDuplicate={onDuplicate}
      onDelete={onDelete}
      onLayerUp={onLayerUp}
      onLayerDown={onLayerDown}
      onFlipHorizontal={onFlipHorizontal}
      onFlipVertical={onFlipVertical}
    />
  </div>
);

export default EditorShell;
