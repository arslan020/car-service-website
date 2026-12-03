import Link from "next/link";

const TICKER_ITEMS = Array.from({ length: 8 }, (_, index) => index);

function MarqueeContent({ hidden }: { hidden?: boolean }) {
  return (
    <div className="winter-marquee-content" aria-hidden={hidden ? true : undefined}>
      {TICKER_ITEMS.map((index) => (
        <span key={index}>WINTER SALES</span>
      ))}
    </div>
  );
}

export function WinterSaleTicker() {
  return (
    <Link href="/mot" className="winter-marquee-banner" aria-label="Winter Sales">
      <div className="winter-snow-layer" />
      <div className="winter-marquee-track">
        <MarqueeContent />
        <MarqueeContent hidden />
      </div>
    </Link>
  );
}
