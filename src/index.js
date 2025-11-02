import { stdin, exit } from "process";
import { getUsernameArg } from "./utils/getUserName.js";
import { showCurrentPath } from "./utils/showCurrentPath.js";
import { getUpPath } from "./navigation/getUpPath.js";
import {
  getInputCommandData,
  getTwoInputCommandData,
} from "./utils/getInputCommandData.js";
import { currentPathStorage } from "./storage/pathStorage.js";
import { goToDirectoryByPath } from "./navigation/goToDirectoryByPath.js";
import { getFilesList } from "./navigation/getFileList.js";
import { readFile } from "./filesystem/readFile.js";
import { createDirectory } from "./filesystem/createDirectory.js";
import { createFile } from "./filesystem/createFile.js";
import { copyFile } from "./filesystem/copyFile.js";
import { renameFile } from "./filesystem/rename.js";
import { deleteFile } from "./filesystem/delete.js";
import { getSystemInfo } from "./os/os.js";
import { calculateHash } from "./hash/calcHash.js";
import { moveFile } from "./filesystem/move.js";
import { compressFile } from "./zlib/compress.js";
import { decompressFile } from "./zlib/decompress.js";

const userName = getUsernameArg();
console.log(`Welcome to the File Manager, ${userName}!`);

stdin.on("data", async (inputData) => {
  const currentPath = currentPathStorage.path;
  const data = inputData.toString().trim().replace(/\s+/g, " ");
  const commandData = getInputCommandData(data);
  const twoCommandData = getTwoInputCommandData(data);

  try {
    if (data === "up") {
      await getUpPath(currentPath);
    } else if (data.startsWith("cd")) {
      await goToDirectoryByPath(currentPath, commandData);
    } else if (data.startsWith("ls")) {
      await getFilesList(currentPath);
    } else if (data.startsWith("cat")) {
      await readFile(currentPath, commandData);
    } else if (data.startsWith("add")) {
      await createFile(currentPath, commandData);
    } else if (data.startsWith("mkdir")) {
      await createDirectory(currentPath, commandData);
    } else if (data.startsWith("rn")) {
      await renameFile(currentPath, twoCommandData);
    } else if (data.startsWith("cp")) {
      await copyFile(currentPath, twoCommandData);
    } else if (data.startsWith("mv")) {
      await moveFile(currentPath, twoCommandData);
    } else if (data.startsWith("rm")) {
      await deleteFile(currentPath, commandData);
    } else if (data.startsWith("os")) {
      await getSystemInfo(currentPath, commandData);
    } else if (data.startsWith("hash")) {
      await calculateHash(currentPath, commandData);
    } else if (data.startsWith("compress")) {
      await compressFile(currentPath, twoCommandData);
    } else if (data.startsWith("decompress")) {
      await decompressFile(currentPath, twoCommandData);
    } else if (data === ".exit") {
      exit(0);
    } else {
      throw new Error("Command doesnt exist");
    }
  } catch (error) {
    console.error(error);
    showCurrentPath(currentPath);
  }
});

process.on("SIGINT", () => exit(0));
process.on("exit", () =>
  console.log(`Thank you for using File Manager, ${userName}, goodbye!`)
);
