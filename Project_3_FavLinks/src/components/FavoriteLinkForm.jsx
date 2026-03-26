import { useState } from 'react';

const initialFormState = {
  siteName: '',
  url: '',
  category: '',
  notes: '',
};

export default function FavoriteLinkForm({ onAddLink, errorMessage }) {
  const [formValues, setFormValues] = useState(initialFormState);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormValues((currentValues) => ({ ...currentValues, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const wasAdded = onAddLink(formValues);

    if (wasAdded) {
      setFormValues(initialFormState);
    }
  }

  return (
    <section className="panel">
      <div className="panel-heading">
        <p className="panel-kicker">Add a favorite</p>
        <h2>New link</h2>
      </div>

      <form className="link-form" onSubmit={handleSubmit}>
        <label htmlFor="siteName">Site Name</label>
        <input
          id="siteName"
          name="siteName"
          type="text"
          placeholder="MDN Web Docs"
          value={formValues.siteName}
          onChange={handleChange}
        />

        <label htmlFor="url">URL</label>
        <input
          id="url"
          name="url"
          type="url"
          placeholder="https://developer.mozilla.org"
          value={formValues.url}
          onChange={handleChange}
        />

        <label htmlFor="category">Category</label>
        <input
          id="category"
          name="category"
          type="text"
          placeholder="Reference"
          value={formValues.category}
          onChange={handleChange}
        />

        <label htmlFor="notes">Notes</label>
        <textarea
          id="notes"
          name="notes"
          rows="4"
          placeholder="Why do you want to keep this close?"
          value={formValues.notes}
          onChange={handleChange}
        />

        {errorMessage ? <p className="form-error">{errorMessage}</p> : null}

        <button className="primary-button" type="submit">
          Add Link
        </button>
      </form>
    </section>
  );
}
