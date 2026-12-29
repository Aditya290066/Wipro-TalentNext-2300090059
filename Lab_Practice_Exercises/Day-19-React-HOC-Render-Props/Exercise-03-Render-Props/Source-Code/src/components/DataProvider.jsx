import { useMemo, useState } from 'react';

export default function DataProvider({
  title,
  items,
  searchFields,
  categoryKey,
  searchPlaceholder = 'Search records...',
  render,
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => {
    if (!categoryKey) return ['All'];
    const unique = new Set(items.map((item) => item[categoryKey]).filter(Boolean));
    return ['All', ...unique];
  }, [items, categoryKey]);

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory = category === 'All' || !categoryKey || item[categoryKey] === category;
      if (!matchesCategory) return false;
      if (!trimmed) return true;
      return searchFields.some((field) =>
        String(item[field] ?? '').toLowerCase().includes(trimmed)
      );
    });
  }, [items, query, category, categoryKey, searchFields]);

  return (
    <section className="provider-card">
      <div className="provider-header">
        <div>
          <h2>{title}</h2>
          <p className="muted">
            Showing {filteredItems.length} of {items.length} records via <code>render</code> prop
          </p>
        </div>
        <div className="provider-controls">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
          />
          {categoryKey && (
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label={`Filter by ${categoryKey}`}
            >
              {categories.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'All' ? `All (${items.length})` : opt}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      <div className="provider-body">
        {render({
          items: filteredItems,
          query,
          category,
          clearFilters: () => {
            setQuery('');
            setCategory('All');
          },
        })}
      </div>
    </section>
  );
}
