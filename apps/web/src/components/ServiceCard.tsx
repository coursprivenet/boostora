import Link from "next/link";
import { CatalogItem } from "@/lib/types";
import { formatXof } from "@/lib/format";
import { Tooltip } from "./Tooltip";

function priceReferenceLabel(item: CatalogItem) {
  if (item.paymentMinimumApplied) return "minimum de paiement";
  if (item.unit === "per_order") return "par commande";
  return `pour ${item.referenceQuantity.toLocaleString("fr-FR")} unités`;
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
  return ({ instagram: "Instagram", tiktok: "TikTok", facebook: "Facebook", youtube: "YouTube", spotify: "Spotify", twitter: "X (Twitter)", whatsapp: "WhatsApp", snapchat: "Snapchat", linkedin: "LinkedIn", telegram: "Telegram" } as Record<string, string>)[platform] ?? platform;
}

function isGenericNoRefillWarning(warning: string | null): boolean {
  return Boolean(warning && /(?:sans|pas de) refill|r[ée]sultats? non garantis?/i.test(warning));
}

export function ServiceCard({ item }: { item: CatalogItem }) {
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
          <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-ink-900 sm:text-base">{displayName(item.name)}</h3>
          <Tooltip text={serviceInfo} />
        </div>
        {item.description && (
          <p className="mt-1.5 hidden line-clamp-2 text-sm text-ink-500 sm:block">{item.description}</p>
        )}
        {!item.refillSupported && (
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ink-50 px-2.5 py-1 text-[11px] font-medium text-ink-500 sm:mt-3 sm:text-xs">
            Sans refill
            <Tooltip text="Ce service n'inclut pas de remplacement automatique si une partie de la livraison baisse plus tard." />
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
