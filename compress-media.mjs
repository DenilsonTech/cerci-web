import sharp from "sharp";
import fs from "fs";
import path from "path";

const SRC = "../cerci-cloudinary";
const OUT = "C:/cerci-upload";

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

for (const file of walk(SRC)) {
  const dest = path.join(OUT, path.relative(SRC, file));
  try {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const size = fs.statSync(file).size;
    if (/\.jpe?g$/i.test(file) && size >= 9 * 1024 * 1024) {
      const buf = await sharp(file)
        .rotate()
        .resize({ width: 3000, withoutEnlargement: true })
        .jpeg({ quality: 85, mozjpeg: true })
        .toBuffer();
      fs.writeFileSync(dest, buf);
      console.log("comprimido:", dest, (buf.length / 1024 / 1024).toFixed(1) + " MB");
    } else {
      fs.copyFileSync(file, dest);
    }
  } catch (e) {
    console.log("FALHOU:", file, e.code);
  }
}
