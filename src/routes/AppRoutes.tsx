import { Route, Routes } from 'react-router-dom';
import { Layout } from '../components/layout/Layout/Layout';
import { HomePage } from '../pages/HomePage/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage/NotFoundPage';

/** Semua route berada di dalam Layout, jadi header, menu, dan footer hanya ditulis sekali. */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
