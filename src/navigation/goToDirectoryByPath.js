import { join, isAbsolute } from "path";
import { showCurrentPath } from "../utils/showCurrentPath.js";
import { currentPathStorage } from "../storage/pathStorage.js";
import { checkDirectoryExisting } from "../utils/checkDirectoryExisting.js";

export const goToDirectoryByPath = async (currentPath, pathToDirectory) => {
  try {
    if (isAbsolute(pathToDirectory)) {
      if (await checkDirectoryExisting(pathToDirectory)) {
        currentPathStorage.path = join(pathToDirectory);
      }
    } else {
      if (await checkDirectoryExisting(join(currentPath, pathToDirectory))) {
        currentPathStorage.path = join(currentPath, pathToDirectory);
      }
    }
    showCurrentPath(currentPathStorage.path);
  } catch (error) {
    console.error(error);
  }
};
