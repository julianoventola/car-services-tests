import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const seedsBaseFolder = path.join(__dirname, "..", "database")

export default class BaseRepository {
  constructor({ file }) {
    this._file = file
  }

  async find(itemId) {
    const content = JSON.parse(await readFile(path.join(seedsBaseFolder, "..", "..", "..", "database", this._file)))
    if (!itemId) {
      return content
    }
    return content.find((item) => item.id == itemId)
  }
}