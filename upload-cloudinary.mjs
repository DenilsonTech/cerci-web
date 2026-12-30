import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import path from "path";

const SRC = "C:/cerci-upload";

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

for (const file of walk(SRC)) {
  const rel = path.relative(SRC, file).split(path.sep).join("/");
  const publicId = rel.replace(/\.[^/.]+$/, "").replace(/ /g, "_");
  try {
    const r = await cloudinary.uploader.upload(file, {
      public_id: publicId,
      resource_type: "auto",
      unique_filename: false,
      overwrite: true,
    });
    console.log("OK:", r.public_id);
  } catch (e) {
    console.log("FALHOU:", rel, e.message || e.error?.message);
  }
}
