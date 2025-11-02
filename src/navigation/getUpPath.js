import { join } from "path";
import { showCurrentPath } from "../utils/showCurrentPath.js";
import { currentPathStorage } from "../storage/pathStorage.js";

export const getUpPath = (currentPath) => {
  const path = join(currentPath, "..");
  currentPathStorage.path = path;
  showCurrentPath(path);
};
