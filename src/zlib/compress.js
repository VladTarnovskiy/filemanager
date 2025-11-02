import { createReadStream, createWriteStream } from "fs";
import { showCurrentPath } from "../utils/showCurrentPath.js";
import { isAbsolute, join, basename, extname } from "path";
import { createBrotliCompress } from "zlib";
import { pipeline } from "stream/promises";

export const compressFile = async (currentPath, pathData) => {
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
      fullDirPath = join(pathToChooseDir, `${fileName}.br`);
    } else {
      fullDirPath = join(currentPath, pathToChooseDir, `${fileName}.br`);
    }
    const readStream = createReadStream(fullPath);
    const brotli = createBrotliCompress();
    const writeStream = createWriteStream(fullDirPath);

    readStream.on("error", () => {
      console.error("Operation failed, cant read file");
    });
    writeStream.on("error", () => {
      console.error("Operation failed, cant write file");
    });

    await pipeline(readStream, brotli, writeStream);

    console.log("File has been compresses!");
    showCurrentPath(currentPath);
  } catch {
    console.error("Operation failed, cant compress file");
    showCurrentPath(currentPath);
  }
};
