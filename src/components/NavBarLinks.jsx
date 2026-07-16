import { useLocation, useNavigate } from 'react-router-dom';
import { NavBar, NavLink } from '../styles/Layout';

export default function NavBarLinks() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <NavBar>
      <NavLink $active={pathname === '/'} onClick={() => navigate('/')}>
        Ara
      </NavLink>
      <NavLink $active={pathname === '/favoriler'} onClick={() => navigate('/favoriler')}>
        Favorilerim
      </NavLink>
    </NavBar>
  );
}
