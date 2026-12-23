export function GuideJump({ items }: { items: readonly { href: string; label: string }[] }) {
  return (
    <nav className="guide-jump" aria-label="On this page">
      {items.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
    </nav>
  );
}

export function GuideChips({ items }: { items: readonly string[] }) {
  return <ul className="guide-chips">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}
