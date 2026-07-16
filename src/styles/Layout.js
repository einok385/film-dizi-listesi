import styled from 'styled-components';

export const Page = styled.div`
  min-height: 100vh;
  background: #0f172a;
  color: #e2e8f0;
  font-family: system-ui, sans-serif;
`;

export const Header = styled.header`
  padding: 24px;
  text-align: center;
  border-bottom: 1px solid #1e293b;
`;

export const Title = styled.h1`
  margin: 0 0 12px;
  font-size: 28px;
  color: #f8fafc;
`;

export const SearchInput = styled.input`
  width: 100%;
  max-width: 420px;
  height: 44px;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #1e293b;
  color: #f8fafc;
  padding: 0 16px;
  font-size: 14px;
  outline: none;

  &:focus {
    border-color: #10b981;
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 20px;
  padding: 24px;
  max-width: 1100px;
  margin: 0 auto;
`;

export const Card = styled.div`
  background: #1e293b;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.15s ease;

  &:hover {
    transform: translateY(-4px);
  }
`;

export const Poster = styled.img`
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  background: #334155;
`;

export const CardBody = styled.div`
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
`;

export const ShowName = styled.p`
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: #f8fafc;
`;

export const FavButton = styled.button`
  align-self: flex-start;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 18px;
  color: ${(props) => (props.$active ? '#f87171' : '#64748b')};
`;

export const EmptyState = styled.p`
  text-align: center;
  color: #64748b;
  padding: 60px 0;
`;

export const BackLink = styled.a`
  display: inline-block;
  margin: 24px;
  color: #10b981;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

export const DetailWrap = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 24px 48px;
  display: flex;
  gap: 24px;

  @media (max-width: 640px) {
    flex-direction: column;
  }
`;

export const DetailPoster = styled.img`
  width: 220px;
  border-radius: 10px;
  object-fit: cover;
`;

export const DetailSummary = styled.div`
  line-height: 1.6;
  color: #cbd5e1;
  font-size: 14px;

  a {
    color: inherit;
  }
`;

export const GenreTag = styled.span`
  display: inline-block;
  background: #334155;
  color: #cbd5e1;
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 12px;
  margin: 0 6px 6px 0;
`;

export const NavBar = styled.nav`
  display: flex;
  justify-content: center;
  gap: 16px;
  padding: 12px 24px;
  border-bottom: 1px solid #1e293b;
`;

export const NavLink = styled.a`
  color: ${(props) => (props.$active ? '#10b981' : '#94a3b8')};
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
`;
