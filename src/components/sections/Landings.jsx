import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { HiOutlineExternalLink } from "react-icons/hi";
import SectionHeading from "../ui/SectionHeading";
import { landings, landingCategories } from "../../data/landings";

const ALL = "all";

function LandingCard({ landing }) {
  const { t } = useTranslation();
  return (
    <a
      href={landing.demoLink}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col overflow-hidden rounded-xl border border-hairline bg-surface-1 transition-colors hover:border-hairline-strong"
    >
      <div className="aspect-[4/5] overflow-hidden bg-surface-2">
        <img
          src={landing.imgPath}
          alt={landing.name}
          width="680"
          height="1860"
          loading="lazy"
          className="h-full w-full object-cover object-top motion-safe:transition-[object-position] motion-safe:duration-700 motion-safe:ease-linear motion-safe:group-hover:object-bottom motion-safe:group-hover:duration-[5000ms]"
        />
      </div>
      <div className="flex items-start justify-between gap-2 p-4">
        <div>
          <h3 className="text-base font-medium leading-[1.3] text-ink transition-colors group-hover:text-primary">
            {landing.name}
          </h3>
          <p className="text-[13px] leading-[1.4] text-ink-subtle">{t(landing.styleKey)}</p>
        </div>
        <HiOutlineExternalLink
          aria-hidden="true"
          className="mt-1 shrink-0 text-ink-muted transition-colors group-hover:text-primary"
        />
      </div>
    </a>
  );
}

export default function Landings() {
  const { t } = useTranslation();
  const [category, setCategory] = useState(ALL);
  const visible =
    category === ALL ? landings : landings.filter((l) => l.category === category);

  const filters = [{ id: ALL, labelKey: "landings.rubro.all" }, ...landingCategories];

  return (
    <section className="mx-auto max-w-content px-4 pb-20 sm:px-6">
      <SectionHeading
        eyebrow={t("landings.eyebrow")}
        title={
          <>
            {t("landings.title")} <span className="text-primary">{t("landings.title_highlight")}</span>
          </>
        }
        subtitle={t("landings.subtitle")}
      />

      <div
        role="group"
        aria-label={t("landings.filter_label")}
        className="mt-8 flex flex-wrap gap-2"
      >
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={category === f.id}
            onClick={() => setCategory(f.id)}
            className={`rounded-full border px-3 py-1.5 text-[13px] font-medium transition-colors ${
              category === f.id
                ? "border-primary bg-primary text-white"
                : "border-hairline bg-surface-1 text-ink-subtle hover:border-hairline-strong hover:text-ink"
            }`}
          >
            {t(f.labelKey)}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((landing) => (
          <LandingCard key={landing.slug} landing={landing} />
        ))}
      </div>

      <p className="mt-6 text-[13px] leading-[1.5] text-ink-muted">{t("landings.disclaimer")}</p>
    </section>
  );
}
