// Static-export image loader: serves files from /public as-is, prefixed with basePath.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export default function loader({ src }: { src: string; width: number; quality?: number }) {
  return src.startsWith("/") ? `${base}${src}` : src;
}
