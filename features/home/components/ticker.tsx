/** Slow announcement strip; the list is doubled so the loop is seamless. */
export function Ticker({ items }: { items: string[] }) {
  return (
    <div className="overflow-hidden whitespace-nowrap bg-ink py-4 text-canvas">
      <div className="inline-flex animate-marquee">
        {[...items, ...items].map((item, index) => (
          <span key={index} aria-hidden={index >= items.length} className="flex items-center gap-10 pr-10 font-serif text-xl italic">
            {item}<span className="text-xs not-italic opacity-60">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
