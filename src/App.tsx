import { useEffect, useState } from 'react';
import './index.css';
import { LandingPage } from './LandingPage';
import { WhatsAppBot } from './demos/whatsapp/WhatsAppBot';
import { CRMApp } from './demos/crm/CRMApp';
import { LeadsApp } from './demos/leads/LeadsApp';

type Route = '' | 'bot' | 'crm' | 'leads';

function getRoute(): Route {
  const hash = window.location.hash.replace('#', '').toLowerCase() as Route;
  if (['bot', 'crm', 'leads'].includes(hash)) return hash as Route;
  return '';
}

function App() {
  const [route, setRoute] = useState<Route>(getRoute);

  useEffect(() => {
    function handleHashChange() {
      setRoute(getRoute());
      window.scrollTo(0, 0);
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (route === 'bot') return <WhatsAppBot />;
  if (route === 'crm') return <CRMApp />;
  if (route === 'leads') return <LeadsApp />;

  return <LandingPage />;
}

export default App;
