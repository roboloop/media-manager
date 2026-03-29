import {ProcessResult, Runner} from "./types";
import {preferenceKeys} from "../config/preference-keys";

export async function createRunner(iinaGlobal: IINA.IINAGlobal): Promise<Runner> {
  const path = iinaGlobal.preferences.get(preferenceKeys.mediaManagerPath);
  if (!path) {
    throw new Error("Media manager path is not set")
  }

  const testPath = "/bin/test"
  if (!iinaGlobal.file.exists(testPath)) {
    throw new Error(`${testPath} not found`)
  }

  const { status } = await iinaGlobal.utils.exec(testPath, ['-x', path])
  if (status !== 0) {
    throw new Error(`Media manager ${path} is not executable`)
  }

  async function run(args: string[], cwd: string): Promise<ProcessResult> {
    return await iinaGlobal.utils.exec(path, args, cwd)
  }

  return {
    run,
  }
}
