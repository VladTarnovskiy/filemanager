import { readdir } from "node:fs/promises";

export const getFilesList = async (currentPath) => {
  const dirList = [];
  const fileList = [];
  try {
    const files = await readdir(currentPath, { withFileTypes: true });
    files.forEach((item) => {
      if (item.isFile()) {
        fileList.push({ Name: item.name, Type: "File" });
      } else {
        dirList.push({ Name: item.name, Type: "Directory" });
      }
    });
    dirList.sort((a, b) => a.Name.localeCompare(b.Name));
    fileList.sort((a, b) => a.Name.localeCompare(b.Name));

    console.table([...dirList, ...fileList]);
  } catch {
    console.error("Operation failed: failed to get files list");
  }
};
