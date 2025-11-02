import { rm } from "fs/promises";
import { showCurrentPath } from "../utils/showCurrentPath.js";
import { isAbsolute, join } from "path";

export const deleteFile = async (currentPath, pathData) => {
  const pathToFile = pathData.trim();
  let fullPath = "";

  try {
    if (isAbsolute(pathToFile)) {
      fullPath = join(pathToFile);
    } else {
      fullPath = join(currentPath, pathToFile);
    }

    await rm(fullPath);
    console.log("File has been deleted!");
    showCurrentPath(currentPath);
  } catch (error) {
    console.error("Operation failed, cant delete file");
    showCurrentPath(currentPath);
  }
};
