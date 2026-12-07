import { useState } from 'react';
import { Block, Section, Stack, Num } from '../components/layout';
import { Segmented, T } from '../components/ui';
import { Media } from '../components/brand';
import { approaches, images, principles, type Approach, type ImageEntry } from '../content/imagery';

const src = (i: ImageEntry) => `img/imagery/${i.file}.jpg`;

/** Imagery is reference only: shown, captioned, not downloadable. */
export function ImagerySection() {
  const [which, setWhich] = useState<Approach>('pov');
  const a = approaches[which];
  const set = images.filter((i) => i.approach === which);

  return (
    <Section id="imagery">
      <Block id="img-principles" wide>
        <Stack gap={7}>
          <ol className="x-principles">
            {principles.map((p, i) => (
              <li key={p}>
                <Num i={i} />
                <T v="strong">{p}</T>
              </li>
            ))}
          </ol>
          <div className="x-masonry">
            {images.map((im) => (
              <figure key={im.file} className="x-masonry__item">
                <Media src={src(im)} alt={im.alt} />
                <figcaption className="x-masonry__cap">
                  <T v="label">{approaches[im.approach].name}</T>
                  <T v="body-sm" muted as="span">{im.note}</T>
                </figcaption>
              </figure>
            ))}
          </div>
        </Stack>
      </Block>

      <Block id="img-approach" wide>
        <Stack gap={6}>
          <Segmented
            label="What does the image need to do?"
            size="md"
            value={which}
            onChange={setWhich}
            options={(Object.keys(approaches) as Approach[]).map((k) => ({ value: k, label: approaches[k].when }))}
          />
          <div className="x-approach">
            <Stack gap={4}>
              <T v="label" muted>
                Use
              </T>
              <T v="title" as="p">{a.name}</T>
              <T className="measure">{a.summary}</T>
              <ul className="x-checks">
                {a.criteria.map((c) => (
                  <li key={c} className="t-body-sm">
                    {c}
                  </li>
                ))}
              </ul>
            </Stack>
            <div className="x-approach__imgs">
              {set.slice(0, 4).map((im) => (
                <Media key={im.file} src={src(im)} alt={im.alt} ratio="4 / 5" />
              ))}
            </div>
          </div>
        </Stack>
      </Block>
    </Section>
  );
}
