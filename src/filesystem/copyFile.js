import { createReadStream, createWriteStream } from "fs";
import { showCurrentPath } from "../utils/showCurrentPath.js";
import { isAbsolute, join, basename, extname } from "path";

export const copyFile = async (currentPath, pathData) => {
  const [pathToFile, pathToChooseDir] = pathData;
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
      fullDirPath = join(pathToChooseDir, `${fileName}_copy{${fileExtension}`);
    } else {
      fullDirPath = join(
        currentPath,
        pathToChooseDir,
        `${fileName}_copy${fileExtension}`
      );
    }
    const readStream = createReadStream(fullPath);
    const writeStream = createWriteStream(fullDirPath);
    readStream.on("error", (error) => {
      console.error("Operation failed, cant copy file");
    });
    writeStream.on("error", (error) => {
      console.error("Operation failed, cant copy file");
    });

    readStream.pipe(writeStream);
    console.log("File has been copied!");
    showCurrentPath(currentPath);
  } catch {
    console.error("Operation failed, cant copy file");
    showCurrentPath(currentPath);
  }
};
