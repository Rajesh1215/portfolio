// Shows an image or video from public/assets, or a dashed placeholder when
// the asset isn't added yet. Paths get the GitHub Pages base path prefix.
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(path) {
  if (!path) return "";
  return path.startsWith("http") ? path : `${base}${path}`;
}

export default function Media({ src, label, className = "" }) {
  if (!src) {
    return (
      <div
        className={`flex aspect-video items-center justify-center rounded-xl border border-dashed border-border bg-surface text-sm text-muted ${className}`}
      >
        {label || "Image coming soon"}
      </div>
    );
  }
  const url = asset(src);
  if (/\.(mp4|webm|mov)$/i.test(src)) {
    return <video src={url} controls playsInline className={`w-full rounded-xl border border-border ${className}`} />;
  }
  return <img src={url} alt={label || ""} className={`w-full rounded-xl border border-border ${className}`} />;
}
