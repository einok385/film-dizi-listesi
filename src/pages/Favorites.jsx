import { useFavorites } from '../context/FavoritesContext';
import ShowCard from '../components/ShowCard';
import { Header, Title, Grid, EmptyState } from '../styles/Layout';

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <>
      <Header>
        <Title>♥ Favorilerim</Title>
      </Header>

      {favorites.length === 0 && <EmptyState>Henüz favori eklemedin.</EmptyState>}

      <Grid>
        {favorites.map((show) => (
          <ShowCard key={show.id} show={show} />
        ))}
      </Grid>
    </>
  );
}
