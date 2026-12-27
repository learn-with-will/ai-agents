// AI Agents 21.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red pushpin is the motif: it fixes a statement to the place that supports it. Yellow marking = the quoted words, red cookie cutter = the fixed form, red gavel = a judge.
import type { FC, ReactNode } from 'react';
import {
  Binder, Bubble, CafeSet, ClaimCard, CodeLaptop, CookieCutter, EndCard, Entry, Envelope, Gavel, Guest, lift, Magnifier, Mark, Memo, Missing, ModelHead, P, Pushpin, Put, Scissors, Server, Staff, Strike, Strip, Tag, Thread, WebPage, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={560} tilt={14} style={lift}><Pushpin size={440} /></Put>;
/** A small pin whose point is at (x, y). */
const Pin: FC<{ x: number; y: number; at: number; size?: number }> = ({ x, y, at, size = 90 }) => <Put x={x + size * 0.18} y={y - size * 0.7} at={at} tilt={14} style={lift}><Pushpin size={size} /></Put>;
const Allergens: FC<{ w?: number; size?: number; children?: ReactNode }> = ({ w = 560, size = 52 }) => <WebPage name="allergens" w={w} size={size} colour={P.brown} lines={[{ text: 'Croissant: …' }, { text: 'Scone: …' }]} />;

const NutAllergy: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1620} y={780} at={0} style={lift}><Guest size={430} /></Put>
      <Put x={1440} y={330} at={say('whether the croissant', -0.2)} tilt={1}><Bubble w={700} size={58} side="right">Is the croissant safe with a nut allergy?</Bubble></Put>
      <Put x={1080} y={790} at={say('and the assistant', -0.1)} style={lift}><ModelHead size={330} /></Put>
      <Put x={500} y={650} at={say('finds the allergen', -0.1)} tilt={2}><Allergens /></Put>
    </>
  );
};

const WhichLine: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={390} y={430} at={0} tilt={-1}><Bubble size={64}>It isn't safe.</Bubble></Put>
      <Put x={1390} y={440} at={0} tilt={0}><WebPage name="allergens" w={720} size={76} colour={P.brown} lines={[{ text: 'Croissant: …' }, { text: 'Scone: …' }]} /></Put>
      <Thread from={[640, 410]} to={[1010, 420]} bend={0} width={13} dashed at={say('the line about', -0.1)} />
      <Thread from={[640, 460]} to={[1010, 530]} bend={0} width={13} dashed at={say('about the scone', -0.2)} />
      <Strip x={820} y={320} size={70} tone="red" tilt={-2} at={say('about the scone', 0.2)}>?</Strip>
      <Strip x={960} y={830} size={64} tone="red" tilt={-1} at={say("you can't check it", -0.1)}>you can't check it</Strip>
    </>
  );
};

const AskForMore: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={230} at={0} tilt={-0.5}><Entry w={600} h={150} size={70} colour={P.blue}>the statement</Entry></Put>
      <Thread from={[800, 320]} to={[560, 500]} bend={0} width={12} at={say('together with its', -0.1)} />
      <Put x={500} y={610} at={say('together with its', -0.1)} tilt={-2}><Memo w={560} size={68} colour={P.brown} lines={[{ text: 'its source' }]} /></Put>
      <Pin x={500} y={545} at={say('together with its', 0.2)} size={110} />
      <Thread from={[1120, 320]} to={[1360, 500]} bend={0} width={12} at={say('the exact words', -0.2)} />
      <Put x={1400} y={610} at={say('the exact words', -0.2)} tilt={2}><Memo w={680} size={68} lines={[{ text: 'the exact words', mark: true }]} /></Put>
      <Pin x={1400} y={545} at={say('the exact words', 0.1)} size={110} />
      <Strip x={960} y={870} size={58} tone="red" tilt={-1} at={say('that support it', -0.1)}>all three together</Strip>
    </>
  );
};

const QUOTE = ['"…a new bakery that', 'also uses almonds…"'];
const FixedForm: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={450} at={0} tilt={-6} style={lift}><CookieCutter size={500} /></Put>
      <Strip x={440} y={850} size={56} tone="red" tilt={-1} at={say('a fixed form', -0.1)}>a fixed form</Strip>
      <Put x={1310} y={490} at={say('so for every fact', -0.3)} tilt={1}><ClaimCard w={900} size={64} at={say('you get a statement', 0)} statement="It isn't safe." source="allergens / Croissant" sourceAt={say('the name of its', -0.1)} quote={QUOTE} quoteAt={say("a quote that's", -0.1)} /></Put>
    </>
  );
};

const PlaceForGaps: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={530} y={450} at={0} tilt={-1}><Memo w={740} size={72} colour={P.blue} lines={[{ text: 'statements' }, { text: 'not found:', at: say('a place for', -0.1), mark: true }, { text: 'the price', at: say("the sources don't", 0) }]} /></Put>
      <Strip x={530} y={760} size={56} tone="cream" tilt={1} at={say('a place for', 0)}>a place for it</Strip>
      <Put x={1400} y={430} at={say('Without one', -0.1)}><Missing w={600} h={320} size={70}>no place</Missing></Put>
      <Put x={1400} y={430} at={say('fill the gap', -0.2)} tilt={-3}><Entry w={500} h={180} size={76} colour={P.red}>a guess</Entry></Put>
      <Strip x={1400} y={760} size={56} tone="red" tilt={-1} at={say('fill the gap', 0)}>it fills the gap</Strip>
    </>
  );
};

const AnySource: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={520} at={0} tilt={-2} style={lift}><Binder size={390} /></Put>
      <Pin x={360} y={300} at={say('café', 0.1)} size={130} />
      <Put x={960} y={520} at={say('a web page', -0.2)} tilt={1}><WebPage name="web page" w={500} size={56} rules={4} colour={P.blue} /></Put>
      <Pin x={960} y={330} at={say('a web page', 0.2)} size={130} />
      <Put x={1540} y={520} at={say('a saved email', -0.2)} tilt={-2} style={lift}><Envelope size={480} /></Put>
      <Pin x={1540} y={390} at={say('a saved email', 0.2)} size={130} />
      <Strip x={960} y={890} size={58} tone="ink" tilt={-1} at={0}>every provider</Strip>
    </>
  );
};

const CodeChecks: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={420} at={0} style={lift}><ModelHead size={360} /></Put>
      <Put x={820} y={260} at={say('copies those quotes', -0.1)} tilt={-2}><Memo w={420} size={62} lines={[{ text: '"a quote"', mark: true }]} /></Put>
      <Put x={820} y={560} at={say('make one up', -0.2)} tilt={2}><Memo w={420} size={62} colour={P.red} lines={[{ text: '"made up"' }]} /></Put>
      <Thread from={[1060, 410]} to={[1190, 410]} bend={0} width={13} tone="cream" arrow at={say('Your code can', -0.2)} />
      <Put x={1480} y={400} at={say('Your code can', -0.1)} style={lift}><CodeLaptop size={520} /></Put>
      <Put x={1480} y={740} at={say('the source too', -0.3)} tilt={1}><Allergens w={470} size={48} /></Put>
      <Strip x={760} y={840} size={52} tone="red" tilt={-1} at={say('the source too', -0.1)}>it has the source too</Strip>
    </>
  );
};

const MustMatch: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={170} size={56} tone="cream" tilt={0} at={0}>source: …also uses almonds…</Strip>
      <Put x={760} y={430} at={0} tilt={-1}><Memo w={960} size={72} colour={P.leaf} lines={[{ text: '"Also Uses', at: 0 }, { text: ' ALMONDS"', at: 0 }]} /></Put>
      <Mark x={1480} y={430} ok at={say('may differ', 0)} size={230} />
      <Put x={760} y={740} at={say('the words have to', -0.2)} tilt={1}><Memo w={960} size={72} colour={P.red} lines={[{ text: '"is free of almonds"' }]} /></Put>
      <Mark x={1480} y={740} at={say('without a real', 0)} size={210} />
      <Strip x={1480} y={920} size={54} tone="red" tilt={-1} at={say('left out', -0.2)}>left out</Strip>
    </>
  );
};

const CodeCannot: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={540} y={330} at={say('the croissant is safe', -0.2)} tilt={-1}><Entry w={860} h={170} size={68} colour={P.blue}>The croissant is safe.</Entry></Put>
      <Put x={530} y={620} at={say('a real quote about', -0.2)} tilt={1}><Memo w={800} size={64} lines={QUOTE.map((text) => ({ text, mark: true }))} /></Put>
      <Pin x={860} y={530} at={say('a real quote about', 0.2)} size={110} />
      <Put x={1450} y={370} at={0} style={lift}><CodeLaptop size={500} /></Put>
      <Mark x={1450} y={330} ok at={say('that would pass', -0.1)} size={230} />
      <Strip x={1450} y={720} size={60} tone="cream" tilt={1} at={say('that would pass', 0)}>the quote is real</Strip>
      <Strip x={1450} y={860} size={60} tone="red" tilt={-1} at={say('that would pass', 0.5)}>but it doesn't fit</Strip>
    </>
  );
};

const Judgment: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={540} y={470} at={0} style={lift}><Staff size={520} /></Put>
      <Strip x={540} y={850} size={62} tone="ink" tilt={-1} at={say('you need a person', 0)}>a person</Strip>
      <Put x={1370} y={440} at={say('or a judge', -0.2)} style={lift}><Gavel size={620} downAt={say('or a judge', 0.5)} /></Put>
      <Strip x={1370} y={850} size={62} tone="red" tilt={1} at={say('or a judge', 0)}>or a judge</Strip>
    </>
  );
};

const HeldUp: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={760} y={500} at={0} tilt={-1}><ClaimCard w={1040} size={74} statement="Not safe with a nut allergy." source="allergens / Croissant" quote={QUOTE} sourceAt={say('held up', -0.1)} quoteAt={say('with a real quote', -0.1)} /></Put>
      <Pin x={1180} y={600} at={say('with a real quote', 0.3)} size={130} />
      <Mark x={1560} y={440} ok at={say('held up', 0.1)} size={320} />
      <Strip x={1580} y={760} size={50} tone="green" tilt={1} at={say('with a real quote', 0.2)}>a real quote</Strip>
    </>
  );
};

const ThePrice: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={420} at={0} tilt={-4} style={lift}><Tag size={500} text="€ ?" /></Put>
      <Strip x={450} y={760} size={50} tone="cream" tilt={-1} at={0}>what does it cost?</Strip>
      <Put x={1330} y={330} at={say("isn't on the allergen", -0.3)} tilt={1}><Allergens w={600} size={58} /></Put>
      <Strip x={1330} y={570} size={54} tone="red" tilt={-1} at={say("isn't on the allergen", 0)}>no price here</Strip>
      <Put x={1330} y={790} at={say('should have listed', -0.2)} tilt={-1}><Memo w={680} size={64} colour={P.blue} lines={[{ text: 'not found: price', mark: true }]} /></Put>
    </>
  );
};

const ItsOwnWords: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={470} at={0} style={lift}><ModelHead size={400} /></Put>
      <Put x={1220} y={400} at={say('a sentence of its own', -0.2)} tilt={-1}><ClaimCard w={1000} size={64} colour={P.stone} statement="Price: no information" quote={['"No information about', 'cost is provided…"']} quoteAt={say('called it a quote', -0.2)} /></Put>
      <Strike x={1220} y={400} w={1040} at={say('no such words', 0)} tilt={-14} />
      <Strip x={1220} y={780} size={58} tone="ink" tilt={1} at={say('no such words', 0)}>no such words</Strip>
      <Strip x={1220} y={910} size={58} tone="red" tilt={-1} at={say('was left out', -0.1)}>left out</Strip>
    </>
  );
};

const FromProvider: FC = () => {
  const say = useSay();
  return (
    <>
      {[P.blue, P.leaf, P.brown].map((c, i) => (
        <div key={c}>
          <Put x={390 + i * 570} y={350} at={i * 6} style={lift}><Server size={260} colour={c} /></Put>
          <Put x={390 + i * 570} y={690} at={say('each one does it', i * 0.25 - 0.2)} tilt={i - 1}>
            {i === 0 ? <Memo w={400} size={58} lines={[{ text: 'a fact [1]' }]} /> : i === 1 ? <Entry w={400} h={130} size={58} colour={P.leaf}>a fact ↗</Entry> : <Memo w={400} size={58} colour={P.brown} lines={[{ text: 'a fact', mark: true }]} />}
          </Put>
        </div>
      ))}
      <Strip x={960} y={890} size={58} tone="red" tilt={-1} at={say('each one does it', 0.4)}>each in its own way</Strip>
    </>
  );
};

const OpenSome: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={420} at={0} tilt={-1}><Memo w={560} size={66} colour={P.blue} lines={[{ text: 'a statement' }, { text: '[its source]', mark: true }]} /></Put>
      <Thread from={[720, 440]} to={[880, 440]} bend={0} width={13} arrow at={say('supposed to come', -0.1)} />
      <Put x={1240} y={440} at={say('supposed to come', 0)} tilt={1}><WebPage name="the source" w={660} size={64} colour={P.brown} lines={[{ text: 'Croissant: …' }, { text: 'also uses almonds', markAt: say('and compare', -0.2) }, { text: 'Scone: …' }]} /></Put>
      <Put x={1640} y={690} at={say('open some', -0.1)} tilt={-8} style={lift}><Magnifier size={400} /></Put>
      <Strip x={960} y={890} size={60} tone="red" tilt={-1} at={say('and compare', -0.1)}>open some and compare</Strip>
    </>
  );
};

const DropBoth: FC = () => {
  const say = useSay();
  const cut = say('take the statement', 0.2);
  return (
    <>
      <Put x={1090} y={330} at={0} outAt={cut + 12} tilt={-1}><Entry w={900} h={180} size={76} colour={P.blue}>the statement</Entry></Put>
      <Put x={1090} y={560} at={0} outAt={cut} tilt={1}><Memo w={900} size={72} lines={[{ text: 'the wrong citation', mark: true }]} /></Put>
      <Mark x={1640} y={560} at={say('to be wrong', -0.1)} outAt={cut} size={180} />
      <Put x={1090} y={330} at={cut + 20}><Missing w={900} h={180} size={60}>taken out</Missing></Put>
      <Put x={1090} y={560} at={cut + 8}><Missing w={900} h={180} size={60}>taken out</Missing></Put>
      <Put x={330} y={450} at={0} tilt={90} style={lift}><Scissors size={300} /></Put>
      <Strip x={1090} y={830} size={62} tone="red" tilt={-1} at={cut + 4}>both of them</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={500} at={0} tilt={14} style={lift}><Pushpin size={400} /></Put>
      <Strip x={440} y={330} size={44} tone="ink" tilt={-1} at={say('the source and', -0.1)}>source + exact words</Strip>
      <Strip x={1500} y={420} size={56} tone="ink" tilt={1} at={say('Code can check', -0.1)}>code checks</Strip>
      <Strip x={420} y={680} size={56} tone="red" tilt={1} at={say('a person can', -0.1)}>a person judges</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1620} y={640} at={6} tilt={14} style={lift}><Pushpin size={290} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: NutAllergy, push: true },
  { Scene: WhichLine },
  { Scene: AskForMore, ground: 'night' },
  { Scene: FixedForm, ground: 'wood' },
  { Scene: PlaceForGaps, ground: 'blueprint' },
  { Scene: AnySource },
  { Scene: CodeChecks, ground: 'dark' },
  { Scene: MustMatch, ground: 'wood' },
  { Scene: CodeCannot, ground: 'night' },
  { Scene: Judgment },
  { Scene: HeldUp, ground: 'map' },
  { Scene: ThePrice, ground: 'dark' },
  { Scene: ItsOwnWords },
  { Scene: FromProvider, ground: 'blueprint' },
  { Scene: OpenSome, ground: 'wood' },
  { Scene: DropBoth, ground: 'night' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 21.2',
  title: 'Where did the agent ==get that?==',
  Art: () => <Motif />,
};
