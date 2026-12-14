export function Education({ items, variant = "strip" }) {
  const Tag = variant === "timeline" ? "ol" : "ul";

  return (
    <Tag className={variant === "timeline" ? "timeline" : "edu-strip"}>
      {items.map((item) => (
        <li key={item.iso}>
          <time dateTime={item.iso}>{item.date}</time>
          <h3>{item.title}</h3>
          {item.detail ? <p>{item.detail}</p> : null}
        </li>
      ))}
    </Tag>
  );
}
