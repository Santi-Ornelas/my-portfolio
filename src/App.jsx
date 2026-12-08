import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { pages } from './content';

// One JS chunk per page, so visitors only download the page they open.
const pageComponents = {
  home: lazy(() => import('./pages/Home')),
  about: lazy(() => import('./pages/About')),
  experience: lazy(() => import('./pages/Experience')),
  work: lazy(() => import('./pages/Work')),
  beyond: lazy(() => import('./pages/Beyond')),
  contact: lazy(() => import('./pages/Contact')),
};
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={null}>
          <Routes>
            {pages.map((page, index) => {
              const PageComponent = pageComponents[page.key];
              return (
                <Route
                  key={page.key}
                  path={page.path}
                  element={<PageComponent meta={page.meta} heading={page.label} next={pages[index + 1]} />}
                />
              );
            })}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}
