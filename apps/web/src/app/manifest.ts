import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Wassago",
    short_name: "Wassago",
    description: "Abonnés, likes, vues et commentaires pour vos réseaux sociaux.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#fffdf6",
    theme_color: "#ffcd00",
    lang: "fr",
    icons: [
      {
        src: "/brand/wassago-mark.png",
        sizes: "1254x1254",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
