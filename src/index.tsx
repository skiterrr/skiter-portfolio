import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider } from 'next-themes';
import '@fontsource-variable/montserrat';
import './index.css';
import './App.css';
import categoryTitles from './assets/workCategories.json';
import NotFound from './components/NotFound';
import reportWebVitals from './reportWebVitals';

const Home = React.lazy(() => import('./App'));
const Work = React.lazy(() => import('./components/WorkSection'));
const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
const categorySlug = pathname.startsWith('/work/') ? pathname.slice('/work/'.length) : '';
const isWork = pathname === '/work' || Object.prototype.hasOwnProperty.call(categoryTitles, categorySlug);

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false} enableColorScheme={false} storageKey="skiter-theme">
      <React.Suspense fallback={null}>
        {pathname === '/' ? <Home /> : isWork ? <Work categorySlug={categorySlug} /> : <NotFound />}
      </React.Suspense>
    </ThemeProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
