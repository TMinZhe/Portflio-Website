"use client";

import { useId, useState } from "react";

/*
 * Beginner view of the financial logic: one product in one store for one
 * month. Costs are frozen into a ledger when stock is delivered, consumed
 * first-in first-out, and a refund either keeps or credits back the cost
 * depending on whether the unit left the machine. All figures are fictional
 * and simplified from the production reporting.
 */

const LEDGER = [
  { lot: "Delivered 3 Mar", units: 4, cost: 1.2 },
  { lot: "Delivered 17 Mar", units: 4, cost: 1.5 },
];
const SOLD = 5;
const PRICE = 2.5;
const NEW_COST = 2.0;
const money = (v: number) => `${v < 0 ? "−" : ""}$${Math.abs(v).toFixed(2)}`;

type Refund = "none" | "spoiled" | "undispensed";
const REFUNDS: Record<Refund, { label: string; note: string }> = {
  none: { label: "No refund", note: "Five sales, no refunds. Cost of goods comes straight from the frozen ledger, oldest delivery first." },
  spoiled: {
    label: "Refund: item spoiled",
    note: "The customer got a spoiled item and was refunded. Revenue drops, but the cost stands: the unit is gone either way.",
  },
  undispensed: {
    label: "Refund: never dispensed",
    note: "The machine took payment but never released the item. Revenue drops and the unit's cost is credited back, because it is still on the shelf.",
  },
};

/** First-in, first-out over the frozen ledger: the cost of each unit sold, in order. */
function fifoCosts(units: number) {
  const costs: number[] = [];
  for (const l of LEDGER) for (let i = 0; i < l.units && costs.length < units; i++) costs.push(l.cost);
  return costs;
}

export function ProfitGuide() {
  const id = useId();
  const [refund, setRefund] = useState<Refund>("none");
  const [priceRise, setPriceRise] = useState(false);

  const costs = fifoCosts(SOLD);
  const revenue = SOLD * PRICE - (refund === "none" ? 0 : PRICE);
  // The refunded unit is the last one sold; only an undispensed unit gives its cost back.
  const cogs = costs.reduce((n, c) => n + c, 0) - (refund === "undispensed" ? costs[costs.length - 1] : 0);
  const profit = revenue - cogs;

  // What a report costed at today's price would say instead. Until the price
  // changes the two agree; after it, every unit is re-costed at the new price.
  const naiveUnits = SOLD - (refund === "undispensed" ? 1 : 0);
  const naiveProfit = priceRise ? revenue - naiveUnits * NEW_COST : profit;

  return (
    <div className="rounded-[var(--r-md)] bg-graphite p-4 sm:p-6">
      <div role="radiogroup" aria-label="Refund scenario" className="grid gap-1.5 sm:grid-cols-3">
        {(Object.keys(REFUNDS) as Refund[]).map((r) => (
          <button
            key={r}
            type="button"
            role="radio"
            aria-checked={refund === r}
            onClick={() => setRefund(r)}
            className={`min-h-11 rounded-[var(--r-xs)] px-3 text-[0.875rem] transition-colors ${
              refund === r ? "bg-lime font-medium text-[var(--c-lime-ink)]" : "border border-line-strong text-ink-2 hover:text-ink"
            }`}
          >
            {REFUNDS[r].label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-[1.1fr_1fr]">
        <section aria-labelledby={`${id}-p`} className="rounded-[var(--r-sm)] bg-void p-4" aria-live="polite">
          <p id={`${id}-p`} className="t-meta">
            March · one product, one store
          </p>
          <dl className="mt-3 grid grid-cols-3 gap-2 text-[0.8125rem]">
            <div>
              <dt className="text-ink-2">Revenue</dt>
              <dd className="text-[1.25rem] tabular-nums">{money(revenue)}</dd>
            </div>
            <div>
              <dt className="text-ink-2">Cost of goods</dt>
              <dd className="text-[1.25rem] tabular-nums">{money(cogs)}</dd>
            </div>
            <div>
              <dt className="text-ink-2">Gross profit</dt>
              <dd className="font-display text-[1.75rem] leading-none tabular-nums text-lime">{money(profit)}</dd>
            </div>
          </dl>
          <p className="mt-4 text-[0.9375rem]">{REFUNDS[refund].note}</p>

          <table className="mt-4 w-full text-[0.8125rem] tabular-nums">
            <caption className="sr-only">Frozen delivery ledger and the units March consumes</caption>
            <thead className="t-meta text-left">
              <tr>
                <th className="py-1 font-normal">Frozen ledger</th>
                <th className="font-normal">Cost</th>
                <th className="text-right font-normal">Used in March</th>
              </tr>
            </thead>
            <tbody>
              {LEDGER.map((l, i) => {
                const before = LEDGER.slice(0, i).reduce((n, x) => n + x.units, 0);
                let used = Math.max(0, Math.min(l.units, SOLD - before));
                const credited = refund === "undispensed" && before < SOLD && SOLD <= before + l.units;
                if (credited) used -= 1;
                return (
                  <tr key={l.lot} className="border-t border-line">
                    <td className="py-1.5">
                      {l.lot} <span className="text-ink-2">· {l.units} units</span>
                    </td>
                    <td>{money(l.cost)}</td>
                    <td className={`text-right ${used ? "text-lime" : "text-ink-2"}`}>
                      {used ? `${used} × ${money(l.cost)}` : "—"}
                      {credited && <span className="block text-ink-2">1 credited back</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        <section aria-labelledby={`${id}-n`} className="rounded-[var(--r-sm)] bg-void p-4">
          <p id={`${id}-n`} className="t-meta">
            Now open March again in April
          </p>
          <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-3 text-[0.9375rem]">
            <input type="checkbox" className="size-4 accent-[var(--c-lime)]" checked={priceRise} onChange={(e) => setPriceRise(e.target.checked)} />
            The supplier raised the price to {money(NEW_COST)} in April
          </label>
          <dl className="mt-3 space-y-3 text-[0.9375rem]">
            <div className="flex items-baseline justify-between gap-3 border-t border-line pt-3">
              <dt>Frozen ledger (the platform)</dt>
              <dd className="tabular-nums text-lime">{money(profit)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3 border-t border-line pt-3">
              <dt className="text-ink-2">Costed at today&apos;s price</dt>
              <dd className={`tabular-nums ${priceRise ? "text-[var(--c-warn)]" : "text-ink-2"}`}>{money(naiveProfit)}</dd>
            </div>
          </dl>
          <p className="mt-3 text-[0.875rem] text-ink-2">
            {priceRise
              ? `March's profit would drop by ${money(profit - naiveProfit)} because of a price set in April. The frozen ledger doesn't move, so a closed month reports the same figure every time it's opened.`
              : "Tick the box to change the price after March has closed, and compare the two reports."}
          </p>
        </section>
      </div>
    </div>
  );
}
