import FavoriteLinkCard from './FavoriteLinkCard';

export default function FavoriteLinkList({ links, onRemoveLink }) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <p className="panel-kicker">Saved collection</p>
        <h2>Favorite links</h2>
      </div>

      <div className="link-list">
        {links.map((link) => (
          <FavoriteLinkCard key={link.id} link={link} onRemoveLink={onRemoveLink} />
        ))}
      </div>
    </section>
  );
}
