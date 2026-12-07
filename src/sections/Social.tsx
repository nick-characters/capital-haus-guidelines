import { useState } from 'react';
import { Block, Section, Stack, Cluster, Table } from '../components/layout';
import { CopyButton, Segmented, T } from '../components/ui';
import { Media } from '../components/brand';
import { posts, profile, tone, types, type PostType } from '../content/social';

const src = (file: string) => `img/social/${file}.webp`;

export function SocialSection() {
  const [type, setType] = useState<PostType>('carousel');
  const [myth, setMyth] = useState('0');
  const t = types[type];
  const ex = tone.examples[Number(myth)];

  return (
    <Section id="social">
      <Block id="social-profile" wide>
        <div className="x-approach x-social">
          <Stack gap={5}>
            <Table
              showHead={false}
              rowHeader
              columns={[{ head: 'Field' }, { head: 'Value' }]}
              rows={[
                { key: 'handle', cells: ['Handle', profile.handle] },
                { key: 'name', cells: ['Name', profile.name] },
                { key: 'category', cells: ['Category', profile.category] },
                {
                  key: 'bio',
                  cells: [
                    'Bio',
                    <Cluster gap={3}>
                      <span>{profile.bio}</span>
                      <CopyButton value={profile.bio}>Copy</CopyButton>
                    </Cluster>,
                  ],
                },
                { key: 'link', cells: ['Link', profile.link] },
              ]}
            />
            <ul className="x-checks">
              {profile.rules.map((r) => (
                <li key={r} className="t-body-sm">
                  {r}
                </li>
              ))}
            </ul>
          </Stack>
          <div className="x-social__phone">
            <Media src={src(profile.file)} alt="The Capital Haus Instagram profile on a phone: icon avatar, platform line as bio, and a grid alternating photography with carousel and quote posts" fit="contain" />
          </div>
        </div>
      </Block>

      <Block id="social-posts" wide>
        <Stack gap={6}>
          <Segmented label="Post type" size="md" value={type} onChange={setType} options={(Object.keys(types) as PostType[]).map((k) => ({ value: k, label: types[k].name }))} />
          <div className="x-approach">
            <Stack gap={4}>
              <T v="title" as="p">{t.name}</T>
              <T className="measure">{t.purpose}</T>
              <Cluster gap={2}>
                {t.topics.map((x) => (
                  <span key={x} className="x-chip t-label">
                    {x}
                  </span>
                ))}
              </Cluster>
              <ul className="x-checks">
                {t.anatomy.map((a) =>
                  typeof a === 'string' ? (
                    <li key={a} className="t-body-sm">
                      {a}
                    </li>
                  ) : (
                    <li key={a.text} className="t-body-sm">
                      {a.text} <a href={`#${a.link.to}`}>{a.link.label}</a>.
                    </li>
                  ),
                )}
              </ul>
            </Stack>
            <div className="x-approach__imgs x-social__posts">
              {posts
                .filter((p) => p.type === type)
                .map((p) => (
                  <Media key={p.file} src={src(p.file)} alt={p.alt} />
                ))}
            </div>
          </div>
        </Stack>
      </Block>

      <Block id="social-tone">
        <Stack gap={6}>
          <T className="measure">{tone.principle}</T>
          <ul className="x-checks">
            {tone.checks.map((c) => (
              <li key={c} className="t-body-sm">
                {c}
              </li>
            ))}
          </ul>
          <Segmented label="Misconception" value={myth} onChange={setMyth} options={tone.examples.map((e, i) => ({ value: String(i), label: e.myth }))} />
          <Table
            className="x-tone"
            showHead={false}
            rowHeader
            columns={[{ head: 'Voice' }, { head: 'Line' }]}
            rows={[
              { key: 'lecturer', cells: ['Lecturer · not this', ex.lecturer] },
              { key: 'influencer', cells: ['Influencer · not this', ex.influencer] },
              { key: 'house', cells: ['Capital Haus', <T v="callout">{ex.house}</T>] },
            ]}
          />
        </Stack>
      </Block>
    </Section>
  );
}
