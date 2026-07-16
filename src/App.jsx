import { Routes, Route } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import { Page } from './styles/Layout';
import NavBarLinks from './components/NavBarLinks';
import Search from './pages/Search';
import Favorites from './pages/Favorites';
import Detail from './pages/Detail';

function App() {
  return (
    <FavoritesProvider>
      <Page>
        <NavBarLinks />
        <Routes>
          <Route path="/" element={<Search />} />
          <Route path="/favoriler" element={<Favorites />} />
          <Route path="/dizi/:id" element={<Detail />} />
        </Routes>
      </Page>
    </FavoritesProvider>
  );
}

export default App;
