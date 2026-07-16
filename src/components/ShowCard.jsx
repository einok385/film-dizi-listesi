import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { Card, Poster, CardBody, ShowName, FavButton } from '../styles/Layout';

const PLACEHOLDER = 'https://placehold.co/300x450?text=Görsel+Yok';

export default function ShowCard({ show }) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(show.id);

  return (
    <Card>
      <Poster
        src={show.image?.medium || PLACEHOLDER}
        alt={show.name}
        onClick={() => navigate(`/dizi/${show.id}`)}
        style={{ cursor: 'pointer' }}
      />
      <CardBody>
        <ShowName>{show.name}</ShowName>
        <FavButton
          type="button"
          $active={active}
          onClick={() => toggleFavorite({ id: show.id, name: show.name, image: show.image })}
          aria-label={active ? 'Favorilerden çıkar' : 'Favorilere ekle'}
        >
          {active ? '♥ Favorilerde' : '♡ Favorile'}
        </FavButton>
      </CardBody>
    </Card>
  );
}
