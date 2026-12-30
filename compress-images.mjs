import sharp from "sharp";
import fs from "fs";
import path from "path";

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

for (const dir of ["public/img/Eventos", "public/img/bannerp"]) {
  for (const file of walk(dir).filter((f) => /\.jpe?g$/i.test(f))) {
    try {
      if (fs.statSync(file).size < 700 * 1024) {
        console.log("ignorado (já pequeno):", file);
        continue;
      }
      const buf = await sharp(file)
        .rotate()
        .resize({ width: 1920, withoutEnlargement: true })
        .jpeg({ quality: 78, mozjpeg: true })
        .toBuffer();
      fs.writeFileSync(file, buf);
      console.log(file, (buf.length / 1024).toFixed(0) + " KB");
    } catch (e) {
      console.log("FALHOU:", file, e.code);
    }
  }
}