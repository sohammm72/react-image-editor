import React, { useMemo } from "react";
import { Node, NodeConfig } from "konva/lib/Node";
import styles from "../style/editor.module.css";

type SelectedObjectToolbarProps = {
  selectedItems: Node<NodeConfig>[];
  onDuplicate: () => void;
  onDelete: () => void;
  onLayerUp: () => void;
  onLayerDown: () => void;
  onFlipHorizontal: () => void;
  onFlipVertical: () => void;
};

const SelectedObjectToolbar: React.FC<SelectedObjectToolbarProps> = ({
  selectedItems,
  onDuplicate,
  onDelete,
  onLayerUp,
  onLayerDown,
  onFlipHorizontal,
  onFlipVertical,
}) => {
  const style = useMemo(() => {
    const selected = selectedItems[0];
    const stage = selected?.getStage();
    const containerRect = stage?.container().getBoundingClientRect();
    if (!selected || !stage || !containerRect) {
      return undefined;
    }

    const rect = selected.getClientRect();
    const x = containerRect.left + rect.x * stage.scaleX() + stage.x();
    const y = containerRect.top + rect.y * stage.scaleY() + stage.y();
    return {
      left: Math.max(330, x),
      top: Math.max(72, y - 52),
    };
  }, [selectedItems]);

  if (!selectedItems.length || !style) {
    return null;
  }

  return (
    <div className={styles.selectionToolbar} style={style}>
      <button type="button" onClick={onDuplicate} title="Duplicate">
        <i className="bi-copy" />
      </button>
      <button type="button" onClick={onLayerUp} title="Bring forward">
        <i className="bi-front" />
      </button>
      <button type="button" onClick={onLayerDown} title="Send backward">
        <i className="bi-back" />
      </button>
      <button type="button" onClick={onFlipHorizontal} title="Flip horizontal">
        <i className="bi-arrow-left-right" />
      </button>
      <button type="button" onClick={onFlipVertical} title="Flip vertical">
        <i className="bi-arrow-down-up" />
      </button>
      <button type="button" onClick={onDelete} title="Delete">
        <i className="bi-trash" />
      </button>
    </div>
  );
};

export default SelectedObjectToolbar;
