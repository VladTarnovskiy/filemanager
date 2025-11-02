import { rename } from "fs/promises";
import { showCurrentPath } from "../utils/showCurrentPath.js";
import { isAbsolute, join, dirname } from "path";

export const renameFile = async (currentPath, pathData) => {
  const [pathToFile, newName] = pathData;
  let pathOld = "";
  let pathNew = "";

  try {
    if (isAbsolute(pathToFile)) {
      pathOld = join(pathToFile);
      pathNew = join(dirname(pathOld), newName);
    } else {
      pathOld = join(currentPath, pathToFile);
      pathNew = join(dirname(pathOld), newName);
    }
    await rename(pathOld, pathNew);
    console.log("File has been renamed");
    showCurrentPath(currentPath);
  } catch {
    console.error("Operation failed, cant rename file");
    showCurrentPath(currentPath);
  }
};
