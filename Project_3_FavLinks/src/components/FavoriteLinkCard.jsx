export default function FavoriteLinkCard({ link, onRemoveLink }) {
  return (
    <article className="link-card">
      <div className="link-card-top">
        <span className="category-badge">{link.category}</span>
        <button
          className="ghost-button"
          type="button"
          aria-label={`Remove ${link.siteName}`}
          onClick={() => onRemoveLink(link.id)}
        >
          Remove
        </button>
      </div>

      <h3>{link.siteName}</h3>
      <a href={link.url} target="_blank" rel="noreferrer">
        {link.siteName}
      </a>
      {link.notes ? <p>{link.notes}</p> : <p>Quick access to this site whenever you need it.</p>}
    </article>
  );
}
