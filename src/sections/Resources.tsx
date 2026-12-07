import { Block, Section, Stack } from '../components/layout';
import { DownloadButton, T } from '../components/ui';
import { changelog, contact, pack, version } from '../content/resources';

export function ResourcesSection() {
  return (
    <Section id="resources">
      <Block id="res-pack">
        <Stack gap={5}>
          <div>
            <DownloadButton pack="all" variant="primary" size="md">
              Everything (zip)
            </DownloadButton>
          </div>
          <ul className="x-pack">
            {pack.map((p) => (
              <li key={p.id}>
                <Stack gap={1}>
                  <T v="strong" as="span">
                    {p.label}
                  </T>
                  <T v="body-sm" muted>
                    {p.detail}
                  </T>
                </Stack>
                <DownloadButton pack={p.id}>Zip</DownloadButton>
              </li>
            ))}
          </ul>
        </Stack>
      </Block>

      <Block id="res-contact">
        <Stack gap={3}>
          <T v="heading" as="p">{contact.name}</T>
          <T muted>{contact.role}</T>
          {contact.email ? (
            <T>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </T>
          ) : null}
          <T v="body-sm" muted>
            {contact.turnaround}
          </T>
        </Stack>
      </Block>

      <Block id="res-version">
        <Stack gap={4}>
          <T v="heading" as="p" className="t-num" style={{ fontFamily: 'var(--font-label)' }}>
            v{version}
          </T>
          <ul className="x-log">
            {changelog.map((c) => (
              <li key={c.version}>
                <T v="label">
                  v{c.version} · {c.date}
                </T>
                {c.changes.map((x) => (
                  <T key={x} v="body-sm" muted>
                    {x}
                  </T>
                ))}
              </li>
            ))}
          </ul>
        </Stack>
      </Block>
    </Section>
  );
}
