import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

export type Currency = "USD" | "BDT" | "INR";

export interface FeatureGroup {
  label: string;
  items: string[];
}

export interface Package {
  id: string;
  name: string;
  tagline: string;
  prices: {
    BDT: number;
    INR: number;
    USD: number;
  };
  popular?: boolean;
  ctaLabel: string;
  ctaHref: string;
  responseChip: string;
  outcome: string;
  featureGroups: FeatureGroup[];
}

interface PackageCardProps {
  pkg: Package;
  billing: "monthly" | "yearly";
  currency: Currency;
  index: number;
}

const CURRENCY_META: Record<
  Currency,
  { symbol: string; codeLabel: string }
> = {
  USD: { symbol: "$", codeLabel: "USD" },
  BDT: { symbol: "৳", codeLabel: "BDT" },
  INR: { symbol: "₹", codeLabel: "INR" },
};

const formatPrice = (value: number) =>
  value.toLocaleString("en-US", { maximumFractionDigits: 0 });

const PackageCard = ({
  pkg,
  billing,
  currency,
  index,
}: PackageCardProps) => {
  const shouldReduceMotion = useReducedMotion();
  const isYearly = billing === "yearly";
  const meta = CURRENCY_META[currency];

  // Yearly = 10× monthly (2 months free). Adjust here if you change the ratio.
  const monthlyAmount = pkg.prices[currency];
  const yearlyAmount = monthlyAmount * 10;
  const displayAmount = isYearly ? yearlyAmount : monthlyAmount;
  const priceSuffix = isYearly ? "/year" : "/month";

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.75,
        delay: 0.08 * index,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      className={`relative flex flex-col rounded-[28px] overflow-hidden ${
        pkg.popular
          ? "bg-gradient-key-solution-card border border-primary-65 shadow-[0_30px_80px_-20px_rgba(6,160,237,0.55)] md:-translate-y-4"
          : "bg-neutral-15 border border-neutral-83 hover:border-primary-65 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)]"
      } backdrop-blur-sm`}
    >
      {/* Inner top highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-white/6 to-transparent"
      />

      {/* Popular halo */}
      {pkg.popular && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-65 h-40 rounded-full bg-primary-10 opacity-25 blur-3xl"
        />
      )}

      {/* Top accent */}
      <div
        aria-hidden="true"
        className={`relative h-0.75 w-full ${
          pkg.popular
            ? "bg-gradient-comparison"
            : "bg-gradient-why-work-with-us-section-divider opacity-60"
        }`}
      />

      {pkg.popular && (
        <div className="absolute top-5 right-5 z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-10 text-white text-[10px] font-bold tracking-wider uppercase shadow-chip">
            <svg
              className="w-3 h-3"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
            </svg>
            Most popular
          </span>
        </div>
      )}

      <div className="relative p-6 sm:p-7 flex flex-col flex-1">
        {/* Plan identity */}
        <div className="pr-24">
          <h3 className="text-lg sm:text-xl font-bold text-white">
            {pkg.name}
          </h3>
          <p className="mt-1.5 text-sm text-neutral-76 leading-snug">
            {pkg.tagline}
          </p>
        </div>

        {/* Response chip */}
        <div className="mt-4">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
              pkg.popular
                ? "bg-primary-30 text-primary-35 border border-primary-65"
                : "bg-neutral-15 text-neutral-99 border border-neutral-83"
            }`}
          >
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${
                pkg.popular ? "bg-primary-10" : "bg-primary-35"
              }`}
            />
            {pkg.responseChip}
          </span>
        </div>

        {/* Price */}
        <div className="mt-6">
          <div className="flex items-end gap-1.5">
            <span className="text-lg font-semibold mb-1.5 text-neutral-76">
              {meta.symbol}
            </span>
            <span className="text-4xl sm:text-[52px] font-bold leading-none tracking-tight text-white">
              {formatPrice(displayAmount)}
            </span>
            <span className="text-sm font-medium mb-1.5 text-neutral-76">
              {priceSuffix}
            </span>
          </div>

          <div className="mt-2 min-h-5">
            {isYearly ? (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs font-medium text-primary-35"
              >
                {meta.symbol}
                {formatPrice(Math.round(yearlyAmount / 12))}/mo billed annually
              </motion.p>
            ) : (
              <p className="text-xs font-medium text-neutral-76">
                Billed monthly · {meta.codeLabel}
              </p>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-5">
          <Link to={pkg.ctaHref} className="block">
            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className={`w-full px-5 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-10 ${
                pkg.popular
                  ? "bg-gradient-primary-button text-white shadow-button hover:brightness-110"
                  : "bg-neutral-15 text-white border border-neutral-83 hover:border-primary-10 hover:bg-primary-30"
              }`}
            >
              {pkg.ctaLabel}
            </motion.button>
          </Link>
        </div>

        {/* Outcome statement */}
        <p className="mt-5 text-[13px] text-neutral-76 leading-relaxed italic">
          {pkg.outcome}
        </p>

        {/* Divider */}
        <div
          aria-hidden="true"
          className="mt-6 h-px w-full bg-gradient-why-work-with-us-section-divider"
        />

        {/* Grouped features */}
        <div className="mt-5 space-y-5 flex-1">
          {pkg.featureGroups.map((group, gIdx) => (
            <div key={gIdx}>
              <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-neutral-76 mb-2.5">
                {group.label}
              </p>
              <ul className="space-y-2.5">
                {group.items.map((item, iIdx) => {
                  const isInherited = item.startsWith("Everything in");
                  return (
                    <li
                      key={iIdx}
                      className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                        isInherited
                          ? "text-primary-35 font-semibold"
                          : "text-neutral-99"
                      }`}
                    >
                      {isInherited ? (
                        <span
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 flex items-center justify-center w-4 h-4 rounded-full bg-primary-30 text-primary-10"
                        >
                          <svg
                            className="w-2.5 h-2.5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M12 5v14" />
                            <path d="m19 12-7 7-7-7" />
                          </svg>
                        </span>
                      ) : (
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 shrink-0 flex items-center justify-center w-4 h-4 rounded-full ${
                            pkg.popular
                              ? "bg-primary-10 text-white"
                              : "bg-primary-30 text-primary-10"
                          }`}
                        >
                          <svg
                            className="w-2.5 h-2.5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="m5 12 5 5 9-9" />
                          </svg>
                        </span>
                      )}
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Card footer trust line */}
        <div className="mt-6 pt-4 border-t border-neutral-83 flex items-center justify-between text-[11px] text-neutral-76">
          <span className="inline-flex items-center gap-1.5">
            <svg
              className="w-3.5 h-3.5 text-primary-10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            No lock-in
          </span>
          <span className="inline-flex items-center gap-1.5">
            <svg
              className="w-3.5 h-3.5 text-primary-10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
            Cancel anytime
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default PackageCard;