import path from "path"
import fs from "fs"

const filePath = path.join(process.cwd(), "/database/db.json")
export const productService = () => {
    const result = fs.readFileSync(filePath, "utf-8");

    return JSON.parse(result);
}
