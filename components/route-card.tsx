import Link from "next/link";
import type { Route } from "@/lib/data";

export function RouteCard({ route, index = 0 }: { route: Route; index?: number }) {
  return (
    <Link className="route-card" href={`/lugares/${route.slug}`}>
      <div
        className={`route-card-image image-tone-${index % 4}`}
        style={{ backgroundImage: `linear-gradient(180deg, transparent 45%, rgba(17, 34, 25, .55)), url("${route.image_url}")` }}
        role="img"
        aria-label={route.title}
      >
        <span className="photo-label">{route.category_name}</span>
        <span className="photo-arrow" aria-hidden="true">↗</span>
      </div>
      <div className="route-card-content">
        <p className="eyebrow route-location">{route.location}</p>
        <h3>{route.title}</h3>
        <p className="route-summary">{route.summary}</p>
        <div className="route-meta">
          <span><span aria-hidden="true">◷</span> {route.duration}</span>
          <span><span aria-hidden="true">↗</span> {route.difficulty}</span>
        </div>
      </div>
    </Link>
  );
}
