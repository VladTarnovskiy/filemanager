import { writeFile } from "fs/promises";
import { showCurrentPath } from "../utils/showCurrentPath.js";
import { join } from "path";

export const createFile = async (currentPath, fileName) => {
  try {
    await writeFile(join(currentPath, fileName), "", { flag: "wx" });
    console.log(`File was created!`);
    showCurrentPath(currentPath);
  } catch {
    console.error("Operation failed, file cant be created");
    showCurrentPath(currentPath);
  }
};
