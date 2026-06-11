import React, { useEffect, useMemo, useState } from "react";
import { Transformer } from "react-konva";
import { Node, NodeConfig } from "konva/lib/Node";
import { useHotkeys } from "react-hotkeys-hook";
import { nanoid } from "nanoid";
import View from "./view";
import Frame, { FrameProps } from "./view/frame";
import { StageData } from "./redux/currentStageData";
import useItem from "./hook/useItem";
import { StageDataListItem } from "./redux/stageDataList";
import useStageDataList from "./hook/useStageDataList";
import ImageItem, { ImageItemProps } from "./view/object/image";
import useSelection from "./hook/useSelection";
import useTab from "./hook/useTab";
import useTransformer from "./hook/useTransformer";
import useStage from "./hook/useStage";
import TextItem, { TextItemProps } from "./view/object/text";
import ShapeItem, { ShapeItemProps } from "./view/object/shape";
import IconItem, { IconItemProps } from "./view/object/icon";
import LineItem, { LineItemProps } from "./view/object/line";
import useHotkeyFunc from "./hook/useHotkeyFunc";
import useWorkHistory from "./hook/useWorkHistory";
import { initialStageDataList } from "./redux/initilaStageDataList";
import EditorShell from "./editorShell/EditorShell";
import MaterialSheetModal from "./materialSheet/MaterialSheetModal";
import { getUsedMaterials } from "./materialSheet/materialSheetUtils";
import { loadBoard, saveBoard } from "./persistence/boardStorage";

export type FileKind = {
  "file-id": string;
  title: string;
  data: Record<string, any>[];
};

export type FileData = Record<string, FileKind>;

function App() {
  const [past, setPast] = useState<StageData[][]>([]);
  const [future, setFuture] = useState<StageData[][]>([]);
  const { goToFuture, goToPast, recordPast, clearHistory } = useWorkHistory(
    past,
    future,
    setPast,
    setFuture,
  );
  const transformer = useTransformer();
  const { selectedItems, onSelectItem, setSelectedItems, clearSelection }
    = useSelection(transformer);
  const { tabList, onClickTab, onCreateTab, onDeleteTab } = useTab(transformer, clearHistory);
  const { stageData, alterItems } = useItem();
  const { initializeFileDataList, updateFileData } = useStageDataList();
  const stage = useStage();
  const {
    deleteItems,
    copyItems,
    selectAll,
    pasteItems,
    duplicateItems,
    layerDown,
    layerUp,
    flipHorizontally,
    flipVertically,
  } = useHotkeyFunc();
  const [clipboard, setClipboard] = useState<StageData[]>([]);
  const [displayMaterialSheet, setDisplayMaterialSheet] = useState(false);
  const createStageDataObject = (item: Node<NodeConfig>): StageData => {
    const { id } = item.attrs;
    const target = item.attrs["data-item-type"] === "frame" ? item.getParent() : item;
    return {
      id: nanoid(),
      attrs: {
        ...(stageData.find((_item) => _item.attrs.id === id)?.attrs ?? {}),
      },
      className: target.getType(),
      children: [],
    };
  };

  const currentTabId = useMemo(() => tabList.find((tab) => tab.active)?.id ?? null, [tabList]);
  const usedMaterials = useMemo(() => getUsedMaterials(stageData), [stageData]);

  const sortedStageData = useMemo(
    () =>
      stageData.sort((a, b) => {
        if (a.attrs.zIndex === b.attrs.zIndex) {
          if (a.attrs.zIndex < 0) {
            return b.attrs.updatedAt - a.attrs.updatedAt;
          }
          return a.attrs.updatedAt - b.attrs.updatedAt;
        }
        return a.attrs.zIndex - b.attrs.zIndex;
      }),
    [stageData],
  );

  const renderObject = (item: StageData) => {
    switch (item.attrs["data-item-type"]) {
      case "frame":
        return (
          <Frame
            key={`frame-${item.id}`}
            data={item as FrameProps["data"]}
            onSelect={onSelectItem}
          />
        );
      case "image":
        return (
          <ImageItem
            key={`image-${item.id}`}
            data={item as ImageItemProps["data"]}
            onSelect={onSelectItem}
          />
        );
      case "text":
        return (
          <TextItem
            key={`image-${item.id}`}
            data={item as TextItemProps["data"]}
            transformer={transformer}
            onSelect={onSelectItem}
          />
        );
      case "shape":
        return (
          <ShapeItem
            key={`shape-${item.id}`}
            data={item as ShapeItemProps["data"]}
            transformer={transformer}
            onSelect={onSelectItem}
          />
        );
      case "icon":
        return (
          <IconItem
            key={`icon-${item.id}`}
            data={item as IconItemProps["data"]}
            transformer={transformer}
            onSelect={onSelectItem}
          />
        );
      case "line":
        return (
          <LineItem
            key={`line-${item.id}`}
            data={item as LineItemProps["data"]}
            transformer={transformer}
            onSelect={onSelectItem}
          />
        );
      default:
        return null;
    }
  };

  const onDeleteSelected = () => {
    deleteItems(selectedItems, setSelectedItems, transformer.transformerRef);
  };

  const onDuplicateSelected = () => {
    duplicateItems(selectedItems, createStageDataObject);
  };

  const downloadBoardPng = () => {
    const currentStage = stage.stageRef.current;
    if (!currentStage) {
      return;
    }
    transformer.transformerRef.current?.nodes([]);
    currentStage.batchDraw();
    const link = document.createElement("a");
    link.download = "material-moodboard.png";
    link.href = currentStage.toDataURL({ pixelRatio: 2 });
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const zoomFromCenter = (direction: 1 | -1) => {
    const currentStage = stage.stageRef.current;
    if (!currentStage) {
      return;
    }

    const scaleBy = 1.1;
    const oldScale = currentStage.scaleX();
    const newScale = direction > 0 ? oldScale * scaleBy : oldScale / scaleBy;
    const center = {
      x: currentStage.width() / 2,
      y: currentStage.height() / 2,
    };
    const mousePointTo = {
      x: (center.x - currentStage.x()) / oldScale,
      y: (center.y - currentStage.y()) / oldScale,
    };
    currentStage.scale({ x: newScale, y: newScale });
    currentStage.position({
      x: center.x - mousePointTo.x * newScale,
      y: center.y - mousePointTo.y * newScale,
    });
    currentStage.batchDraw();
  };

  const resetZoom = () => {
    const currentStage = stage.stageRef.current;
    if (!currentStage) {
      return;
    }
    currentStage.scale({ x: 1, y: 1 });
    currentStage.position({ x: 0, y: 0 });
    currentStage.batchDraw();
  };

  const onSaveBoard = () => {
    saveBoard(stageData);
  };

  const onLoadBoard = () => {
    const savedBoard = loadBoard();
    if (savedBoard) {
      clearSelection();
      alterItems(savedBoard);
      clearHistory();
    }
  };

  useHotkeys(
    "shift+up",
    (e) => {
      e.preventDefault();
      layerUp(selectedItems);
    },
    {},
    [selectedItems],
  );

  useHotkeys(
    "shift+down",
    (e) => {
      e.preventDefault();
      layerDown(selectedItems);
    },
    {},
    [selectedItems],
  );

  useHotkeys(
    "ctrl+d",
    (e) => {
      e.preventDefault();
      duplicateItems(selectedItems, createStageDataObject);
    },
    {},
    [selectedItems, stageData],
  );

  useHotkeys(
    "ctrl+c",
    (e) => {
      e.preventDefault();
      copyItems(selectedItems, setClipboard, createStageDataObject);
    },
    {},
    [selectedItems, stageData, clipboard],
  );

  useHotkeys(
    "ctrl+a",
    (e) => {
      e.preventDefault();
      selectAll(stage, onSelectItem);
    },
    {},
    [selectedItems],
  );

  useHotkeys(
    "ctrl+v",
    (e) => {
      e.preventDefault();
      pasteItems(clipboard);
    },
    {},
    [clipboard],
  );

  useHotkeys(
    "ctrl+z",
    (e) => {
      e.preventDefault();
      goToPast();
    },
    {},
    [goToPast],
  );

  useHotkeys(
    "ctrl+y",
    (e) => {
      e.preventDefault();
      goToFuture();
    },
    {},
    [goToFuture],
  );

  useHotkeys(
    "shift+h",
    (e) => {
      e.preventDefault();
      flipHorizontally(selectedItems);
    },
    {},
    [selectedItems],
  );

  useHotkeys(
    "shift+v",
    (e) => {
      e.preventDefault();
      flipVertically(selectedItems);
    },
    {},
    [selectedItems],
  );

  useHotkeys(
    "backspace",
    (e) => {
      e.preventDefault();
      deleteItems(selectedItems, setSelectedItems, transformer.transformerRef);
    },
    { enabled: Boolean(selectedItems.length) },
    [selectedItems, transformer.transformerRef.current],
  );

  useHotkeys(
    "ctrl+s",
    (e) => {
      e.preventDefault();
      onSaveBoard();
    },
    {},
    [stageData],
  );

  useEffect(() => {
    window.addEventListener("beforeunload", (e) => {
      e.preventDefault();
      e.returnValue = "";
    });
    onCreateTab(undefined, initialStageDataList[0] as StageDataListItem);
    initializeFileDataList(initialStageDataList);
    stage.stageRef.current.setPosition({
      x: Math.max(Math.ceil(stage.stageRef.current.width() - 1280) / 2, 0),
      y: Math.max(Math.ceil(stage.stageRef.current.height() - 760) / 2, 0),
    });
    stage.stageRef.current.batchDraw();
  }, []);

  useEffect(() => {
    if (currentTabId) {
      updateFileData({
        id: currentTabId,
        data: stageData,
      });
    }
    recordPast(stageData);
  }, [stageData]);

  return (
    <EditorShell
      selectedItems={selectedItems}
      canUndo={past.length > 0}
      canRedo={future.length > 0}
      onUndo={goToPast}
      onRedo={goToFuture}
      onSave={onSaveBoard}
      onLoad={onLoadBoard}
      onExportImage={downloadBoardPng}
      onOpenMaterialSheet={() => setDisplayMaterialSheet(true)}
      onZoomIn={() => zoomFromCenter(1)}
      onZoomOut={() => zoomFromCenter(-1)}
      onResetZoom={resetZoom}
      onDuplicate={onDuplicateSelected}
      onDelete={onDeleteSelected}
      onLayerUp={() => layerUp(selectedItems)}
      onLayerDown={() => layerDown(selectedItems)}
      onFlipHorizontal={() => flipHorizontally(selectedItems)}
      onFlipVertical={() => flipVertically(selectedItems)}>
      <View onSelect={onSelectItem} stage={stage}>
        {stageData.length ? sortedStageData.map((item) => renderObject(item)) : null}
        <Transformer
          ref={transformer.transformerRef}
          keepRatio
          shouldOverdrawWholeArea
          boundBoxFunc={(_, newBox) => newBox}
          onTransformEnd={transformer.onTransformEnd}
        />
      </View>
      <MaterialSheetModal
        materials={usedMaterials}
        open={displayMaterialSheet}
        onClose={() => setDisplayMaterialSheet(false)}
      />
    </EditorShell>
  );
}

export default App;
