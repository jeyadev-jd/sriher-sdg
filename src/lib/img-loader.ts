// Static-export image loader: serves files from /public, prefixed with basePath.
// Photos have smaller copies in /img/sz/<width>/ (made by scripts/img-variants.py),
// so phones and small slots download a right-sized file instead of the full photo.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const SIZES = [480, 828, 1280];
export default function loader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/")) return src;
  if (src.startsWith("/img/photos/") && src.endsWith(".webp")) {
    const w = SIZES.find((s) => s >= width);
    if (w) return `${base}/img/sz/${w}/${src.slice("/img/photos/".length)}`;
  }
  return `${base}${src}`;
}
