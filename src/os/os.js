import { showCurrentPath } from "../utils/showCurrentPath.js";
import { EOL, homedir, userInfo, arch } from "node:os";
import { cpus } from "node:os";

export const getSystemInfo = async (currentPath, command) => {
  try {
    switch (command) {
      case "--EOL":
        console.log(JSON.stringify(EOL));
        break;
      case "--cpus":
        const cpusData = {
          amountOfCPU: cpus().length,
          model: cpus()[0].model,
          clockRate: `${cpus()[0].speed / 1000}GHz`,
        };
        console.log(cpusData);
        break;
      case "--homedir":
        console.log(homedir());
        break;
      case "--username":
        console.log(userInfo().username);
        break;
      case "--architecture":
        console.log(arch());
        break;
      default:
        console.error("Command not found!");
    }
    showCurrentPath(currentPath);
  } catch (error) {
    console.error("Operation failed, directory cant get os info");
    showCurrentPath(currentPath);
  }

  console.log("");
};
