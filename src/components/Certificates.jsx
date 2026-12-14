import { useState } from "react";

function Certificate({ item }) {
  const [failed, setFailed] = useState(!item.image);
  const showImage = Boolean(item.image) && !failed;

  const frame = (
    <>
      {showImage ? (
        <img
          src={item.image}
          alt={`Certificaat ${item.title}`}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="certificate-fallback">{item.title}</span>
      )}
    </>
  );

  return (
    <figure className="certificate">
      {showImage ? (
        <a
          className="certificate-frame"
          href={item.image}
          target="_blank"
          rel="noreferrer noopener"
        >
          {frame}
        </a>
      ) : (
        <div className="certificate-frame">{frame}</div>
      )}
      <figcaption>
        <h3>{item.title}</h3>
        <p>{item.date}</p>
      </figcaption>
    </figure>
  );
}

export function Certificates({ items }) {
  return (
    <div className="certificate-grid">
      {items.map((item) => (
        <Certificate key={item.id} item={item} />
      ))}
    </div>
  );
}
