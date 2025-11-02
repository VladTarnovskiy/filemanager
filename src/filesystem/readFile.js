import { createReadStream } from "fs";
import { stdout } from "process";
import { showCurrentPath } from "../utils/showCurrentPath.js";
import { isAbsolute, join } from "path";

export const readFile = async (currentPath, fileName) => {
  let pathToFile = "";

  try {
    if (isAbsolute(fileName)) {
      pathToFile = join(fileName);
    } else {
      pathToFile = join(currentPath, fileName);
    }
    const inputData = createReadStream(pathToFile);
    inputData.pipe(stdout);

    inputData.on("end", () => {
      showCurrentPath(currentPath);
    });
    inputData.on("error", (error) => {
      console.error("Operation failed, cant read file");
    });
  } catch {
    console.error("Operation failed, cant read file");
    showCurrentPath(currentPath);
  }
};
