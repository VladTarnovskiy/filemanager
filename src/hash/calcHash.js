import { createReadStream } from "fs";
import { createHash } from "crypto";
import { showCurrentPath } from "../utils/showCurrentPath.js";
import { isAbsolute, join } from "path";

export const calculateHash = async (currentPath, fileName) => {
  let path = "";
  try {
    if (isAbsolute(fileName)) {
      path = join(fileName);
    } else {
      path = join(currentPath, fileName);
    }

    const hash = createHash("sha256");
    const rs = createReadStream(path);
    rs.on("data", (chunk) => hash.update(chunk));
    rs.on("end", () => console.log(`Hash: ${hash.digest("hex")}`));
    rs.on("error", () =>
      console.error("Operation failed, hash cant be created")
    );

    showCurrentPath(currentPath);
  } catch {
    console.error("Operation failed, hash cant be created");
    showCurrentPath(currentPath);
  }
};
