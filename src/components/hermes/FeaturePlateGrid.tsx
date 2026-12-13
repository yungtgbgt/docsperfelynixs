import { FeatureGlyph } from "./pixel-icons";
import { ScrollReveal } from "./ScrollReveal";
import type { FeatureItem } from "./site-data";

export function FeaturePlateGrid({
  items,
  plateHeightClass = "",
  columnsClass = "landing-feature-grid",
}: {
  items: FeatureItem[];
  plateHeightClass?: string;
  columnsClass?: string;
}) {
  return (
    <div className={columnsClass}>
      {items.map((feat, idx) => (
        <ScrollReveal
          key={`${feat.index}-${feat.title}`}
          delay={(idx % 3) * 0.07}
          y={26}
          className="h-full"
        >
          <article className="hw-feature-card flex h-full flex-col justify-between gap-7">
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#B85635] dark:text-[#E6A084] tabular-nums">
                <FeatureGlyph kind={feat.icon} className="size-3.5 shrink-0" />
                <span>
                  {feat.index}. {feat.label}
                </span>
              </p>
              <h3
                className="hw-display-heading"
                style={{ fontSize: "clamp(2rem, 3.2vw, 2.75rem)" }}
              >
                {feat.title}
              </h3>
              <p className="text-[15px] sm:text-[16px] leading-[1.55] opacity-85">
                {feat.description}
              </p>
            </div>

            <div className={`landing-feature-art ${feat.artClass} pointer-events-none select-none`}>
              <figure className={`hw-teams-plate hw-vignette ${plateHeightClass} pointer-events-none select-none`}>
                <div className="hw-noise absolute inset-0 pointer-events-none select-none">
                  <img
                    src={feat.image}
                    alt={`${feat.title} visual artwork`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className={`hw-parallax pointer-events-none select-none absolute inset-0 size-full object-cover ${feat.imageModifier}`}
                  />
                </div>
              </figure>
            </div>
          </article>
        </ScrollReveal>
      ))}
    </div>
  );
}
