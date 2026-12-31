import Link from "next/link";
import { formatPrice } from "@/lib/utils";

export type PriceRow = { name: string; detail: string; price: number; href: string; action: string };

/** Prices painted on the oak floor: one line each, so they can be compared at a glance. */
export function PriceRows({ id, title, intro, rows, notes }: { id: string; title: string; intro: string; rows: PriceRow[]; notes?: string }) {
  return (
    <section id={id} className="bg-oak-soft text-ink">
      <div className="shell py-16 sm:py-24">
        <div className="grid gap-x-14 gap-y-4 lg:grid-cols-2 lg:items-end">
          <h2 className="text-4xl uppercase sm:text-6xl">{title}</h2>
          <p className="max-w-lg text-lg leading-relaxed">{intro}</p>
        </div>
        <ul className="mt-10 border-t-2 border-ink">
          {rows.map((r) => (
            <li key={r.name} className="grid grid-cols-[1fr_auto] items-center gap-x-8 gap-y-3 border-b-2 border-ink py-5 sm:grid-cols-[14rem_1fr_8rem_auto]">
              <h3 className="text-2xl uppercase sm:text-3xl">{r.name}</h3>
              <p className="col-start-1 text-lg sm:col-start-auto">{r.detail}</p>
              <p className="col-start-2 row-start-1 text-right font-display text-3xl font-semibold sm:col-start-auto sm:row-start-auto sm:text-4xl">{formatPrice(r.price)}</p>
              <Link href={r.href} aria-label={`${r.action}: ${r.name}`} className="col-start-2 inline-flex min-h-12 items-center justify-center rounded-md bg-ink px-6 font-semibold text-bone hover:bg-charcoal-2 sm:col-start-auto">
                {r.action}
              </Link>
            </li>
          ))}
        </ul>
        {notes ? <p className="mt-6 text-lg">{notes}</p> : null}
      </div>
    </section>
  );
}
