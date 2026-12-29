// Read-only check of the homepage share picture, public/og/home.png.
//
// home.png is finished artwork (the MySurgeryQuote logo), committed to the repo. This script
// used to draw an old text-only picture over it. It must never write that file: to change the
// picture, replace public/og/home.png with new artwork.
import sharp from "sharp";

const FILE = "public/og/home.png";
const { width, height, format } = await sharp(FILE).metadata();
if (format !== "png" || width !== 1200 || height !== 630) {
  console.error(`${FILE} should be a 1200x630 PNG, found ${width}x${height} ${format}`);
  process.exit(1);
}
console.log(`${FILE} is the finished 1200x630 artwork. Nothing was written.`);
