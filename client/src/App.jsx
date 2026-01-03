import { Navigate, Route, Routes } from 'react-router-dom';
import RequireAuth from './auth/RequireAuth.jsx';
import Layout from './Layout.jsx';
import LoginPage from './pages/LoginPage.jsx';
import MoviesPage from './pages/MoviesPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import SearchResultsPage from './pages/SearchResultsPage.jsx';
import SpinPage from './pages/SpinPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        element={
          <RequireAuth>
            <Layout />
          </RequireAuth>
        }
      >
        <Route index element={<SpinPage />} />
        <Route path="/movies" element={<MoviesPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/search" element={<SearchResultsPage />} />
        <Route path="/genre" element={<Navigate to="/movies" replace />} />
        <Route path="/genre/:genreId" element={<Navigate to="/movies" replace />} />
        <Route path="/watch-later" element={<Navigate to="/profile" replace />} />
        <Route path="/saved" element={<Navigate to="/profile" replace />} />
        <Route path="/watched" element={<Navigate to="/profile" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
