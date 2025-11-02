import { createReadStream, createWriteStream } from "node:fs";
import { showCurrentPath } from "../utils/showCurrentPath.js";
import { isAbsolute, join, basename, extname } from "node:path";
import { rename } from "node:fs/promises";

export const moveFile = async (currentPath, data) => {
  const [pathToFile, pathToChooseDir] = data;
  let fullPath = "";
  let fullDirPath = "";

  try {
    if (isAbsolute(pathToFile)) {
      fullPath = join(pathToFile);
    } else {
      fullPath = join(currentPath, pathToFile);
    }

    const fileExtension = extname(fullPath);
    const fileName = basename(fullPath, fileExtension);
    if (isAbsolute(pathToChooseDir)) {
      fullDirPath = join(pathToChooseDir, `${fileName}{${fileExtension}`);
    } else {
      fullDirPath = join(
        currentPath,
        pathToChooseDir,
        `${fileName}${fileExtension}`
      );
    }
    console.log("lol", fullPath, fullDirPath);
    await rename(fullPath, fullDirPath);
    console.log("File has been moved");
    showCurrentPath(currentPath);
  } catch {
    console.error("Operation failed, cant move file");
    showCurrentPath(currentPath);
  }
};
