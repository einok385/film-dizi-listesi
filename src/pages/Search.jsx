import { useEffect, useState } from 'react';
import { searchShows } from '../api/tvmaze';
import ShowCard from '../components/ShowCard';
import { Header, Title, SearchInput, Grid, EmptyState } from '../styles/Layout';

export default function Search() {
  const [query, setQuery] = useState('gilmore');
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query.trim()) {
      setShows([]);
      return;
    }
    const timeout = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const results = await searchShows(query);
        setShows(results);
      } catch {
        setError('Arama sırasında bir hata oluştu.');
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <>
      <Header>
        <Title>🎬 Film / Dizi İzleme Listesi</Title>
        <SearchInput
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Dizi veya film ara..."
        />
      </Header>

      {loading && <EmptyState>Aranıyor...</EmptyState>}
      {error && <EmptyState>{error}</EmptyState>}
      {!loading && !error && shows.length === 0 && <EmptyState>Sonuç bulunamadı.</EmptyState>}

      <Grid>
        {shows.map((show) => (
          <ShowCard key={show.id} show={show} />
        ))}
      </Grid>
    </>
  );
}
