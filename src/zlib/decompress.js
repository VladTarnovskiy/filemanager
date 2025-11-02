import { createReadStream, createWriteStream } from "fs";
import { showCurrentPath } from "../utils/showCurrentPath.js";
import { isAbsolute, join, basename, extname } from "path";
import { createBrotliDecompress } from "zlib";
import { pipeline } from "stream/promises";

export const decompressFile = async (currentPath, pathData) => {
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
    const fileName = basename(fullPath);

    if (isAbsolute(pathToChooseDir)) {
      fullDirPath = join(pathToChooseDir, `${fileName}_decompressed`);
    } else {
      fullDirPath = join(
        currentPath,
        pathToChooseDir,
        `${fileName}_decompressed`
      );
    }
    const readStream = createReadStream(fullPath);
    const brotli = createBrotliDecompress();
    const writeStream = createWriteStream(fullDirPath);

    readStream.on("error", () => {
      console.error("Operation failed, cant read file");
    });
    writeStream.on("error", () => {
      console.error("Operation failed, cant write file");
    });

    await pipeline(readStream, brotli, writeStream);

    console.log("File has been decompresses!");
    showCurrentPath(currentPath);
  } catch {
    console.error("Operation failed, cant decompress file");
    showCurrentPath(currentPath);
  }
};
