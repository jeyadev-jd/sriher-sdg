import { EmblemLoader } from "@/components/Splash";

/** Shown while a page loads during client navigation: the same emblem loader, inline. */
export default function Loading() {
  return (
    <div className="route-load" role="status" aria-label="Loading">
      <EmblemLoader size={96} />
    </div>
  );
}
