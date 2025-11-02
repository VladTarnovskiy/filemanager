import { mkdir } from "fs/promises";
import { showCurrentPath } from "../utils/showCurrentPath.js";
import { join } from "path";

export const createDirectory = async (currentPath, directoryName) => {
  try {
    await mkdir(join(currentPath, directoryName));
    console.log(`Directory was created!`);
    showCurrentPath(currentPath);
  } catch {
    console.error("Operation failed, directory cant be created");
    showCurrentPath(currentPath);
  }
};
