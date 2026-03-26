import { useEffect, useState } from 'react';
import FavoriteLinkForm from './components/FavoriteLinkForm';
import FavoriteLinkList from './components/FavoriteLinkList';
import { starterLinks } from './data/starterLinks';

const STORAGE_KEY = 'favlinks-items';

function loadLinks() {
  if (typeof window === 'undefined') {
    return starterLinks;
  }

  const savedLinks = window.localStorage.getItem(STORAGE_KEY);

  if (!savedLinks) {
    return starterLinks;
  }

  try {
    const parsedLinks = JSON.parse(savedLinks);
    return Array.isArray(parsedLinks) && parsedLinks.length > 0 ? parsedLinks : starterLinks;
  } catch {
    return starterLinks;
  }
}

export default function App() {
  const [links, setLinks] = useState(loadLinks);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
  }, [links]);

  function handleAddLink(formValues) {
    const siteName = formValues.siteName.trim();
    const url = formValues.url.trim();
    const category = formValues.category.trim();

    if (!siteName || !url || !category) {
      setErrorMessage('Site name, URL, and category are required.');
      return false;
    }

    let normalizedUrl = url;

    if (!/^https?:\/\//i.test(normalizedUrl)) {
      normalizedUrl = `https://${normalizedUrl}`;
    }

    try {
      new URL(normalizedUrl);
    } catch {
      setErrorMessage('Enter a valid website URL.');
      return false;
    }

    const newLink = {
      id: crypto.randomUUID(),
      siteName,
      url: normalizedUrl,
      category,
      notes: formValues.notes.trim(),
    };

    setLinks((currentLinks) => [newLink, ...currentLinks]);
    setErrorMessage('');
    return true;
  }

  function handleRemoveLink(linkId) {
    setLinks((currentLinks) => currentLinks.filter((link) => link.id !== linkId));
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">Project 3 • React Components / State / Props</p>
        <h1>FavLinks</h1>
        <p className="hero-copy">
          Save the websites you revisit most often, organize them by category, and manage the
          list with reusable React components.
        </p>
        <div className="hero-stats">
          <div>
            <span className="stat-value">{links.length}</span>
            <span className="stat-label">Saved links</span>
          </div>
          <div>
            <span className="stat-value">{new Set(links.map((link) => link.category)).size}</span>
            <span className="stat-label">Categories</span>
          </div>
        </div>
      </section>

      <section className="workspace">
        <FavoriteLinkForm onAddLink={handleAddLink} errorMessage={errorMessage} />
        <FavoriteLinkList links={links} onRemoveLink={handleRemoveLink} />
      </section>
    </main>
  );
}
