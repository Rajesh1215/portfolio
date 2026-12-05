// Shows an image or video from public/assets, or a dashed placeholder when
// the asset isn't added yet. Paths get the GitHub Pages base path prefix.
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(path) {
  if (!path) return "";
  return path.startsWith("http") ? path : `${base}${path}`;
}

export default function Media({ src, label, poster, vertical = false, className = "" }) {
  const shape = vertical ? "aspect-[9/16]" : "aspect-video";
  if (!src) {
    return (
      <div
        className={`flex ${shape} items-center justify-center rounded-xl border border-dashed border-border bg-surface text-sm text-muted ${className}`}
      >
        {label || "Image coming soon"}
      </div>
    );
  }
  const url = asset(src);
  const fit = vertical ? `${shape} object-cover` : "";
  if (/\.(mp4|webm|mov)$/i.test(src)) {
    return (
      <video
        src={url}
        poster={poster ? asset(poster) : undefined}
        controls
        playsInline
        preload="metadata"
        aria-label={label}
        className={`w-full rounded-xl border border-border bg-black ${fit} ${className}`}
      />
    );
  }
  return <img src={url} alt={label || ""} className={`w-full rounded-xl border border-border ${fit} ${className}`} />;
}

// A row of videos or images, each with a short caption underneath.
export function Gallery({ items, vertical = true, className = "" }) {
  const cols = vertical ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2";
  return (
    <div className={`grid gap-4 ${cols} ${className}`}>
      {items.map((it) => (
        <figure key={it.src}>
          <Media src={it.src} poster={it.poster} label={it.label} vertical={vertical} />
          {it.label && <figcaption className="mt-2 text-sm text-muted">{it.label}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
