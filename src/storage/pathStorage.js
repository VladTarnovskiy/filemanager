import { homedir } from "node:os";

export const currentPathStorage = {
  //   initialPath: homedir(),
  _path: homedir(),

  set path(data) {
    this._path = data;
  },

  get path() {
    return this._path;
  },
};
