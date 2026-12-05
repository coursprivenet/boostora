import Link from "next/link";
import { CatalogItem } from "@/lib/types";
import { formatXof } from "@/lib/format";
import { Tooltip } from "./Tooltip";
import { parseServiceName } from "@/lib/service-display";

function priceReferenceLabel(item: CatalogItem) {
  if (item.unit === "per_order") return "par commande";
  return `dès ${item.referenceQuantity.toLocaleString("fr-FR")} unités`;
}

/** Indicative price per 1 000 units, only when the price is not lifted by the payment minimum. */
function pricePerThousand(item: CatalogItem): string | null {
  if (item.unit !== "per_1000" || item.paymentMinimumApplied || item.referenceQuantity <= 0) return null;
  // At the 100 FCFA payment floor the real unit price is lower than price/quantity suggests.
  if (Number(item.priceClientXof) <= 100) return null;
  const perThousand = (Number(item.priceClientXof) / item.referenceQuantity) * 1000;
  return Number.isFinite(perThousand) ? `≈ ${formatXof(String(Math.round(perThousand)))} / 1 000` : null;
}

// Supplier labels are sometimes entered in English. Translate only the unambiguous
// service words here; the underlying catalog data and commercial conditions stay intact.
function displayName(name: string) {
  return name
    .replace(/\bSubscribers?\b/gi, "Abonnés")
    .replace(/\bFollowers?\b/gi, "Abonnés")
    .replace(/\bLikes?\b/gi, "J'aime")
    .replace(/\bViews?\b/gi, "Vues")
    .replace(/\bComments?\b/gi, "Commentaires")
    .replace(/\bShares?\b/gi, "Partages");
}

function displayPlatform(platform: string) {
  return ({ instagram: "Instagram", tiktok: "TikTok", facebook: "Facebook", whatsapp: "WhatsApp", telegram: "Telegram" } as Record<string, string>)[platform] ?? platform;
}

function isGenericNoRefillWarning(warning: string | null): boolean {
  return Boolean(warning && /(?:sans|pas de) refill|r[ée]sultats? non garantis?/i.test(warning));
}

export function ServiceCard({ item }: { item: CatalogItem }) {
  const parsed = parseServiceName(displayName(item.name));
  const perThousand = pricePerThousand(item);
  const serviceInfo = [
    `Commande de ${item.minQuantity.toLocaleString("fr-FR")} à ${item.maxQuantity.toLocaleString("fr-FR")} unités.`,
    item.refillSupported
      ? "Remplacement inclus : une baisse éventuelle est prise en charge selon les conditions du service."
      : "Sans remplacement automatique en cas de baisse ultérieure.",
    item.dripfeedSupported ? "Livraison échelonnée disponible pour répartir la commande." : null,
  ].filter(Boolean).join(" ");
  return (
    <div className="relative flex w-full max-w-full flex-col justify-between rounded-xl2 border border-ink-200 bg-white p-4 sm:p-5 shadow-[0_3px_12px_rgba(10,11,15,0.04)] transition-all hover:-translate-y-0.5 hover:border-ink-900 hover:shadow-card">
      <div>
        <span className="inline-flex items-center rounded-full bg-brand-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-ink-900">
          {displayPlatform(item.platform)}
        </span>
        <div className="mt-3 flex items-start gap-1.5">
          <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-ink-900 sm:text-base">{parsed.title}</h3>
          <Tooltip text={serviceInfo} />
        </div>
        {item.description && (
          <p className="mt-1.5 line-clamp-2 text-sm text-ink-500">{item.description}</p>
        )}
        {(parsed.speed || parsed.details.length > 0) && (
          <p className="mt-1.5 text-xs text-ink-500">
            {[parsed.speed ? `Jusqu'à ${parsed.speed}/jour` : null, ...parsed.details].filter(Boolean).join(" · ")}
          </p>
        )}
        {item.refillSupported ? (
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 sm:mt-3 sm:text-xs">
            ✓ Garantie remplacement
            <Tooltip text="Si le nombre livré baisse après coup, le service le remplace gratuitement pendant la période de garantie." />
          </p>
        ) : (
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ink-50 px-2.5 py-1 text-[11px] font-medium text-ink-500 sm:mt-3 sm:text-xs">
            Sans garantie de remplacement
            <Tooltip text="Ce service ne remplace pas automatiquement les unités perdues plus tard. Pour plus de sécurité, choisis une offre avec garantie." />
          </p>
        )}
        {item.riskWarning && !isGenericNoRefillWarning(item.riskWarning) && (
          <p className="mt-3 flex items-start gap-1.5 rounded-lg bg-amber-50 px-2.5 py-2 text-xs leading-relaxed text-amber-800">
            <span>⚠️ {item.riskWarning}</span>
            <Tooltip text="Information spécifique à cette offre." />
          </p>
        )}
        <p className="mt-3 text-[11px] text-ink-400 sm:mt-4 sm:text-xs">
          Commande possible : {item.minQuantity.toLocaleString("fr-FR")} à {item.maxQuantity.toLocaleString("fr-FR")} unités
        </p>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink-100 pt-3 sm:mt-5 sm:pt-4">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-1.5 gap-y-0.5">
          <span className="text-base font-semibold text-ink-900 sm:text-lg">{formatXof(item.priceClientXof)}</span>
          <span className="text-xs font-normal text-ink-500">{priceReferenceLabel(item)}</span>
          {perThousand && <span className="basis-full text-[11px] text-ink-400">{perThousand}</span>}
          <Tooltip text={item.paymentMinimumApplied
            ? "Ce service ne peut pas atteindre naturellement le minimum de paiement : 100 FCFA est donc le montant minimal facturé."
            : `Prix affiché pour ${item.referenceQuantity.toLocaleString("fr-FR")} unités. Cette quantité est le minimum réellement commandable.`} />
        </div>
        <Link
          href={`/checkout/${item.id}`}
          className="shrink-0 rounded-lg border-2 border-ink-900 bg-ink-900 px-3.5 py-2 text-sm font-semibold text-brand-500 transition-colors hover:bg-brand-500 hover:text-ink-900"
        >
          Commander
        </Link>
      </div>
    </div>
  );
}
