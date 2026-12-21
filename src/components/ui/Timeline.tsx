export function Timeline({ items }: { items: string[][] }) {
  return (
    <ol>
      {items.map(([role, org, date, detail]) => (
        <li key={role}>
          <div className="heading">
            <h3>{role}</h3>
            {date && <small>{date}</small>}
          </div>
          <div className="org">{org}</div>
          <p>{detail}</p>
        </li>
      ))}
    </ol>
  );
}
