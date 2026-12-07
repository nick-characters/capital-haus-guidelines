import { useEffect, useState } from 'react';
import { Search, Sidebar } from './components/shell';
import { Toaster } from './components/ui';
import { Top } from './sections/Top';
import { Brand } from './sections/Brand';
import { LogoSection } from './sections/Logo';
import { ColourSection } from './sections/Colour';
import { TypeSection } from './sections/Type';
import { FingerprintSection } from './sections/Fingerprints';
import { ImagerySection } from './sections/Imagery';
import { VoiceSection } from './sections/Voice';
import { SocialSection } from './sections/Social';
import { ApplicationsSection } from './sections/Applications';
import { SignatureSection } from './sections/Signature';
import { ResourcesSection } from './sections/Resources';

export default function App() {
  const [search, setSearch] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearch(true);
      }
      if (e.key === '/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener('keydown', onKey);
    // Deep links: scroll to the block named in the hash once the page has rendered.
    const id = location.hash.slice(1);
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 50);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <Sidebar onSearch={() => setSearch(true)} />
      <main className="app-main">
        <Top />
        <LogoSection />
        <ColourSection />
        <TypeSection />
        <FingerprintSection />
        <ImagerySection />
        <SocialSection />
        <Brand />
        <VoiceSection />
        <ApplicationsSection />
        <SignatureSection />
        <ResourcesSection />
        <footer className="app-foot">
          <span className="t-label muted">Capital Haus brand guidelines · Characters Agency</span>
        </footer>
      </main>
      <Search open={search} onClose={() => setSearch(false)} />
      <Toaster />
    </>
  );
}
