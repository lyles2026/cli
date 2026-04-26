import path from "path";
import fs from "fs-extra";

import { input } from "@inquirer/prompts";
import { checkProjectName } from "../core/check"

export async function createDir() {
  const projectName = await input({
    message: "项目名称",
    default: "my-project",
    validate: checkProjectName

  })

  const targetDir = path.resolve(process.cwd(), projectName)
  await fs.mkdir(targetDir, { recursive: true })

  return { targetDir, projectName }
}
