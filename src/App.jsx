import { useEffect, useLayoutEffect, useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ErrorBoundary from './components/common/ErrorBoundary';
import QuoteDialog from './components/common/QuoteDialog';
import Home from './pages/Home';
import About from './pages/About';
import AssetManagement from './pages/AssetManagement';
import RooftopCAPEX from './pages/RooftopCAPEX';
import RooftopOPEX from './pages/RooftopOPEX';
import BESS from './pages/BESS';
import Procurement from './pages/Procurement';
import Projects from './pages/Projects';
import CSR from './pages/CSR';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import ServiceOverview from './components/common/ServiceOverview';
import { quoteFormAnchor, quoteFormHash } from './data/navigation';

const pages = {
  home: Home,
  about: About,
  services: ServiceOverview,
  'asset-management': AssetManagement,
  'rooftop-capex': RooftopCAPEX,
  'rooftop-opex': RooftopOPEX,
  bess: BESS,
  procurement: Procurement,
  projects: Projects,
  csr: CSR,
  careers: Careers,
  contact: Contact,
};

function navigate(page) {
  const hash = '#/' + page;
  if (window.location.hash !== hash) {
    window.location.hash = hash;
  } else {
    const anchor = page.split('#')[1];
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
    else window.scrollTo({ top: 0 });
  }
}

export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [route, anchor] = hash.replace(/^#\/?/, '').split('?')[0].split('#');
  const currentPage = Object.hasOwn(pages, route) ? route : 'home';
  const Page = pages[currentPage];
  const quoteLinked = currentPage === 'home' && anchor === quoteFormAnchor;

  useEffect(() => {
    const updateRoute = () => {
      setHash(window.location.hash);
      setQuoteOpen(false);
    };
    window.addEventListener('hashchange', updateRoute);
    return () => window.removeEventListener('hashchange', updateRoute);
  }, []);

  useLayoutEffect(() => {
    if (quoteLinked) return;
    const destination = anchor && document.getElementById(anchor);
    if (destination) destination.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [hash, anchor, quoteLinked]);

  function handleLinkClick(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const href = event.target.closest('a[href^="#/"]')?.getAttribute('href');
    if (href === quoteFormHash) {
      event.preventDefault();
      setQuoteOpen(true);
    } else if (href && href === window.location.hash) {
      event.preventDefault();
      navigate(href.slice(2));
    }
  }

  function closeQuote() {
    setQuoteOpen(false);
    if (quoteLinked) {
      window.history.replaceState(window.history.state, '', '#/home');
      setHash(window.location.hash);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-body selection:bg-primary selection:text-white" onClick={handleLinkClick}>
      <Navbar key={currentPage} currentPage={currentPage} />
      <main className="flex-1">
        <ErrorBoundary key={currentPage}>
          <Page onNavigate={navigate} fullPage />
        </ErrorBoundary>
      </main>
      <Footer />
      {(quoteOpen || quoteLinked) && <QuoteDialog onClose={closeQuote} />}
    </div>
  );
}
