import { Cluster } from '../components/layout';
import { Fingerprint, Logo } from '../components/brand';
import { DownloadButton, T } from '../components/ui';
import { sections } from '../content/nav';

const quick = [
  { to: 'logo-selector', label: 'Get the right logo' },
  { to: 'fp-builder', label: 'Build a fingerprint' },
  { to: 'type-tester', label: 'Test the type' },
  { to: 'voice-checker', label: 'Check a draft' },
  { to: 'sig-builder', label: 'Make your email signature' },
];

export function Top() {
  return (
    <header id="top" className="x-top on-dark">
      <Fingerprint centre="red" edge="orange" drift className="x-top__fp" opacity={0.55} />
      <Fingerprint centre="gold" edge="blue" drift className="x-top__fp is-2" opacity={0.5} />
      <div className="x-top__inner">
        <div className="x-top__logo">
          <Logo variant="primary" />
        </div>
        <div className="x-top__body">
          <T v="label" muted>
            Brand guidelines · v1.0
          </T>
          <T v="display" as="h1">Enabling Ambition</T>
          <T className="measure">
            Everything needed to apply the Capital Haus identity, for the house, its agencies and its partners. {sections.length} sections.
          </T>
          <Cluster>
            <DownloadButton pack="all" variant="primary" size="md">
              Brand pack
            </DownloadButton>
          </Cluster>
        </div>
        <nav className="x-top__quick" aria-label="Common tasks">
          <T v="label" muted>
            Start here
          </T>
          <ul>
            {quick.map((q) => (
              <li key={q.to}>
                <a href={`#${q.to}`} className="t-strong">
                  {q.label}
                  <span aria-hidden>→</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
