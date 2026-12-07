import { useState } from 'react';
import { Block, Section, Stack, Split } from '../components/layout';
import { DownloadButton, Segmented, T } from '../components/ui';
import { Media } from '../components/brand';
import { applications, channels, type Channel } from '../content/applications';

type Filter = 'All' | Channel;

export function ApplicationsSection() {
  const [filter, setFilter] = useState<Filter>('All');
  const list = applications.filter((a) => filter === 'All' || a.channel === filter);

  return (
    <Section id="applications">
      <Block id="app-grid" wide>
        <Stack gap={6}>
          <Split>
            <Segmented label="Channel" value={filter} onChange={setFilter} options={(['All', ...channels] as Filter[]).map((c) => ({ value: c, label: c }))} />
            <DownloadButton pack="mockups">All (zip)</DownloadButton>
          </Split>
          <div className="x-apps">
            {list.map((a) => (
              <figure key={a.file} className="x-app">
                <span className={`x-app__img${a.fit === 'contain' ? ' is-contain' : ''}`}>
                  <Media src={`img/mockups/${a.file}.webp`} alt={a.title} fit={a.fit ?? 'cover'} />
                </span>
                <figcaption className="x-app__meta">
                  <T v="strong">{a.title}</T>
                  <T v="label" muted>{a.channel}</T>
                </figcaption>
              </figure>
            ))}
          </div>
        </Stack>
      </Block>
    </Section>
  );
}
