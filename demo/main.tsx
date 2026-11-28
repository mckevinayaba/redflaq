// Standalone demo of the Document Check screen. Not part of the production app build.
import { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import '../src/prototype/prototype.css';
import './demo.css';
import logo from '../src/assets/redflaq-logo-official.png';
import DocumentCheck from '../src/prototype/DocumentCheck';

function Demo() {
  const [toast, setToast] = useState(''), [help, setHelp] = useState(false);
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(''), 3500); return () => clearTimeout(id); }, [toast]);
  return <div className="prototype-app"><div className="demo-shell">
    <header className="topbar demo-top"><img className="original-logo" src={logo} alt="RedFlaq" /><span className="demo-badge">Document Check demo</span></header>
    <main>{help ? <section className="page"><div className="hero"><p className="eyebrow">Help now</p><h1 className="h2">The first hour matters.</h1><ol className="recovery-list">{["Call your bank's fraud line on the number on your card.", 'Do not hand over anything else.', 'Keep the document, the chat and the listing.', 'Report the profile on the platform.', 'Open a case at SAPS and keep the case number.'].map((t) => <li key={t}>{t}</li>)}</ol><button className="btn line full" onClick={() => setHelp(false)}>Back</button></div></section> : <DocumentCheck onBack={() => window.scrollTo(0, 0)} onRecover={() => setHelp(true)} notify={setToast} />}</main>
  </div>{toast && <div className="toast show" role="status">{toast}</div>}</div>;
}
document.body.classList.add('prototype-active');
createRoot(document.getElementById('root')!).render(<Demo />);
