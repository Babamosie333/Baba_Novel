import fs from "fs";
import path from "path";

const dir = path.join(process.cwd(), "public", "backgrounds");

if (!fs.existsSync(dir)) {
  console.error(`❌ Folder not found: ${dir}`);
  console.log("1. mkdir -p public/backgrounds");
  console.log("2. Copy PNGs from Itch.io ZIP to public/backgrounds/");
  process.exit(1);
}

const files = fs.readdirSync(dir)
  .filter(f => /\.(png|jpg|jpeg)$/i.test(f))
  .sort();

if (files.length === 0) {
  console.log("❌ No images found!");
  console.log("Copy PNGs to public/backgrounds/ first!");
  process.exit(1);
}

console.log("export const backgroundFiles = [");
files.forEach((f) => {
  console.log(`  "${path.join("/backgrounds", f)}",`);
});
console.log("] as const;");
console.log("");
console.log(`✅ ${files.length} scenes generated!`);
