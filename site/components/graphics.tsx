/** Line drawings, shared with the main site. An icon stands beside a name and is hidden from screen readers. */
const ICONS = {
  environment: <path d="M12 3.5l7.5 4.2v8.6L12 20.5l-7.5-4.2V7.7zM4.5 7.7L12 12l7.5-4.3M12 12v8.5" />,
  evaluation: <path d="M4.5 19.5h15M7 19.5v-5M12 19.5V9M17 19.5V4.5" />,
  review: <path d="M4.5 5h15v11h-8l-4 3.5V16h-3zM8.5 10.5l2.2 2.2 4.3-4.2" />,
  data: <path d="M4.5 7c0-1.7 3.4-3 7.5-3s7.5 1.3 7.5 3-3.4 3-7.5 3-7.5-1.3-7.5-3zM4.5 7v10c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V7M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />,
  document: <path d="M6 3.5h8l4 4v13H6zM14 3.5v4h4M9 12h6M9 15.5h6" />,
  voice: <path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4" />,
  office: <path d="M4 6.5h6v5H4zM14 12.5h6v5h-6zM10 9h4.5a2.5 2.5 0 0 1 2.5 2.5v1" />,
  operations: <path d="M3.5 12h4l2.5-6 4 12 2.5-6h4" />,
  time: <path d="M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 7.5V12l3 2" />,
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

/** Four stages in a row, each leading to the next. */
export function Chain({ links, note }: { links: readonly { name: string; does: string; icon: IconName }[]; note: string }) {
  return (
    <figure className="chain chain-4">
      <ol>
        {links.map((l) => (
          <li key={l.name}>
            <Icon name={l.icon} />
            <span className="h-title">{l.name}</span>
            <span className="note">{l.does}</span>
          </li>
        ))}
      </ol>
      <figcaption className="note">{note}</figcaption>
    </figure>
  );
}

/** Counts from the dataset, as bars. Each number is printed beside its bar. */
export function CountBars({ items }: { items: readonly { label: string; count: number }[] }) {
  const most = Math.max(...items.map((i) => i.count), 1);
  return (
    <dl className="count-bars">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{i.label}</dt>
          <dd aria-hidden="true">
            <div className="bar" style={{ width: `${(i.count / most) * 100}%` }} />
          </dd>
          <dd>{i.count.toLocaleString("en-GB")}</dd>
        </div>
      ))}
    </dl>
  );
}
