/**
 * Supplier names carry panel jargon ("— Jusqu'à 20K/jour — Remplacement inclus").
 * Split them into a short customer-facing title plus structured details.
 */
export interface ServiceDisplay {
  title: string;
  speed: string | null;
  details: string[];
}

const SPEED_RE = /^Jusqu\S{0,3}\s+(\d[\d\-–.,]*\s*[KkMm]?)\s*\/\s*jour$/i;
const REFILL_RE = /^Remplacement inclus$/i;

export function parseServiceName(name: string): ServiceDisplay {
  const [head, ...rest] = name.split(/\s+[—–]\s+/);
  let speed: string | null = null;
  const details: string[] = [];
  for (const part of rest.map((p) => p.trim()).filter(Boolean)) {
    const speedMatch = part.match(SPEED_RE);
    if (speedMatch) speed = speedMatch[1].replace(/\s+/g, "").toUpperCase();
    else if (!REFILL_RE.test(part)) details.push(part);
  }
  return { title: head.trim(), speed, details };
}

/** Lowercase, accent-free text for search matching. */
export function normalizeText(value: string): string {
  return value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}
