import { ClientOnly, createFileRoute } from "@tanstack/react-router";

import Deck from "@/deck/Deck";

const TITLE = "The Great Exchange: Two Travellers, One Breath";
const DESCRIPTION =
  "A 15-slide cinematic story of oxygen and carbon dioxide: their chemistry, their journey through the body, and their medical uses.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="fixed inset-0 bg-background">
      <h1 className="sr-only">{TITLE}</h1>
      <ClientOnly fallback={null}>
        <Deck />
      </ClientOnly>
    </main>
  );
}
