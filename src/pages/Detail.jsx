import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getShow } from '../api/tvmaze';
import { useFavorites } from '../context/FavoritesContext';
import {
  Header,
  Title,
  BackLink,
  DetailWrap,
  DetailPoster,
  DetailSummary,
  GenreTag,
  FavButton,
  EmptyState,
} from '../styles/Layout';

const PLACEHOLDER = 'https://placehold.co/300x450?text=Görsel+Yok';

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [show, setShow] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getShow(id)
      .then(setShow)
      .catch(() => setError('Dizi bilgisi alınamadı.'));
  }, [id]);

  if (error) return <EmptyState>{error}</EmptyState>;
  if (!show) return <EmptyState>Yükleniyor...</EmptyState>;

  const active = isFavorite(show.id);

  return (
    <>
      <Header>
        <Title>{show.name}</Title>
      </Header>
      <BackLink onClick={() => navigate(-1)}>← Geri dön</BackLink>

      <DetailWrap>
        <DetailPoster src={show.image?.medium || PLACEHOLDER} alt={show.name} />
        <div>
          <div style={{ marginBottom: 12 }}>
            {(show.genres || []).map((g) => (
              <GenreTag key={g}>{g}</GenreTag>
            ))}
          </div>
          <p style={{ color: '#94a3b8', fontSize: 13, marginBottom: 12 }}>
            Puan: {show.rating?.average ?? '—'} · Yayın Durumu: {show.status}
          </p>
          <DetailSummary dangerouslySetInnerHTML={{ __html: show.summary || 'Açıklama yok.' }} />
          <FavButton
            type="button"
            $active={active}
            onClick={() => toggleFavorite({ id: show.id, name: show.name, image: show.image })}
            style={{ marginTop: 16 }}
          >
            {active ? '♥ Favorilerden çıkar' : '♡ Favorilere ekle'}
          </FavButton>
        </div>
      </DetailWrap>
    </>
  );
}
