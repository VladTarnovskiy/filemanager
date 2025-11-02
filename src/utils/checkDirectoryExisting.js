import { access, constants } from "node:fs/promises";

export const checkDirectoryExisting = async (pathToDirectory) => {
  try {
    await access(pathToDirectory, constants.F_OK);
    return true;
  } catch (error) {
    throw new Error("Operation failed, directory doesn't exist");
  }
};
