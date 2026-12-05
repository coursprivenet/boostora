import type { SocialNetworkSlug } from "@/lib/social-networks";

export function NetworkLogo({ network, className = "" }: { network: SocialNetworkSlug; className?: string }) {
  const common = { viewBox: "0 0 64 64", fill: "none", xmlns: "http://www.w3.org/2000/svg", className };
  switch (network) {
    case "instagram": return <svg {...common}><rect x="10" y="10" width="44" height="44" rx="13" stroke="currentColor" strokeWidth="5"/><circle cx="32" cy="32" r="10" stroke="currentColor" strokeWidth="5"/><circle cx="45" cy="19" r="3" fill="currentColor"/></svg>;
    case "tiktok": return <svg {...common}><path d="M38 10v29.5a12.5 12.5 0 1 1-9-12V35a5 5 0 1 0 3 4.5V10h6c1.8 5.5 5.3 8.7 12 9.5V26c-5.1-.4-9.2-2.1-12-5.2Z" fill="currentColor"/></svg>;
    case "facebook": return <svg {...common}><path d="M37 54V34h7l1-8h-8v-5c0-2.5 1-4 5-4h4v-7c-1.4-.2-3.7-.5-6.6-.5C32.8 9.5 29 13.6 29 21v5h-7v8h7v20h8Z" fill="currentColor"/></svg>;
    case "whatsapp": return <svg {...common}><path d="M32 9a23 23 0 0 0-19.8 34.7L9 55l11.6-3A23 23 0 1 0 32 9Z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round"/><path d="M24 21c1-2 3-2 4-1l3 5c.6 1.2-.6 2.4-2 3.3 2.3 4.2 5.5 7.2 9.8 9.2.8-1.3 2-2.4 3.2-1.8l5 3c1.2.8 1 3-.7 4.4-2.3 2-5 2-8.2.5-8.5-4-15-10.2-18.7-18.5-1.4-3.2-1.2-5.9.6-7.8Z" fill="currentColor"/></svg>;
    case "telegram": return <svg {...common}><path d="m55 11-8 42-15-12-8 8 1-12 22-20-27 17-10-3 43-20Z" stroke="currentColor" strokeWidth="4" strokeLinejoin="round"/><path d="m25 37 7 4" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/></svg>;
  }
}
