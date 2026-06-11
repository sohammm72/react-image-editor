import { StageData } from "../redux/currentStageData";

const BOARD_STORAGE_KEY = "anaaraMoodboardStageData";

export const saveBoard = (stageData: StageData[]) => {
  localStorage.setItem(BOARD_STORAGE_KEY, JSON.stringify(stageData));
};

export const loadBoard = (): StageData[] | null => {
  const rawData = localStorage.getItem(BOARD_STORAGE_KEY);
  if (!rawData) {
    return null;
  }

  try {
    return JSON.parse(rawData) as StageData[];
  } catch {
    return null;
  }
};
