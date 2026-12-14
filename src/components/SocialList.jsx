export function SocialList({ socials, className = "social-list" }) {
  const visible = socials.filter((item) => item.url.trim());

  if (visible.length === 0) {
    return null;
  }

  return (
    <ul className={className}>
      {visible.map((item) => (
        <li key={item.id}>
          <a href={item.url} target="_blank" rel="noreferrer noopener">
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
