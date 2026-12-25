// AI Agents 10.4, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red carton of soy is the motif: the one word a customer types. Compass = search by meaning, magnifier = search by words.
import type { FC, ReactNode } from 'react';
import {
  Bar, Bubble, CafeSet, Carton, ChunkCard, Compass, EndCard, FACE, Figure, FileSheet, Half, lift, Magnifier, Mark, Marked, Missing, ModelHead, P, Put,
  Ranking, SearchBox, Stopwatch, Strike, Strip, Tag, Thread, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={560} tilt={4} style={lift}><Carton size={400} /></Put>;
const MILK = 'Milk and oat milk';

const Slip: FC<{ children: string; w?: number; size?: number; markAt?: number }> = ({ children, w, size = 56, markAt }) => (
  <div style={{ width: w, boxSizing: 'border-box', background: P.cream, borderTop: `16px solid ${P.marker}`, padding: '22px 32px 18px', fontFamily: FACE.type, fontSize: size, lineHeight: 1.3, color: P.ink, whiteSpace: w ? undefined : 'nowrap' }}><Marked text={children} markAt={markAt} /></div>
);
/** The two searches, each with its name. */
const Searches: FC<{ x: number; y1: number; y2: number; size?: number; at1?: number; at2?: number }> = ({ x, y1, y2, size = 260, at1 = -1, at2 = -1 }) => (
  <>
    <Put x={x} y={y1} at={at1} style={lift}><Compass size={size} angle={38} second={52} /></Put>
    <Put x={x} y={y2} at={at2} style={lift}><Magnifier size={size} colour={P.steel} /></Put>
  </>
);

const Soy: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={560} y={680} at={0} style={lift}><SearchBox text="soy" w={720} size={120} typeAt={say('a single word')} /></Put>
      <Put x={1430} y={480} at={say('the FAQ')} tilt={1.5} style={lift}><Slip w={640} size={64} markAt={say('stock soy')}>We don't stock ==soy== or almond milk.</Slip></Put>
      <Strip x={1250} y={300} size={56} tone="red" tilt={-1} at={say('the FAQ', 0.1)}>FAQ</Strip>
    </>
  );
};

const SconesFirst: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={440} at={0} style={lift}><Compass size={420} angle={130} /></Put>
      <Strip x={420} y={790} size={54} tone="cream" tilt={-1} at={3}>by meaning</Strip>
      <Thread from={[690, 450]} to={[880, 450]} bend={0} tone="cream" width={14} arrow at={say('puts the section', -0.3)} />
      <Put x={1320} y={440} at={say('puts the section', -0.2)} tilt={1} style={lift}><Ranking head="soy" w={780} size={96} rows={[{ name: 'Scone', mark: true, at: say('about scones') }, { name: 'Tea', at: say('on top') }]} /></Put>
      <Strip x={1320} y={820} size={58} tone="red" tilt={-1} at={say('very little')}>not much to go on</Strip>
    </>
  );
};

const ExactWords: FC = () => {
  const say = useSay();
  return (
    <>
      {[['names', 'product names'], ['codes', 'error codes'], ['rare', 'rare words']].map(([t, p], i) => <Put key={t} x={330} y={250 + i * 250} at={i ? say(p) : 0} tilt={[-3, 2, -1][i]} style={lift}><Tag size={400} text={t} /></Put>)}
      <Put x={960} y={430} at={say('errors in general', -0.3)} tilt={-1.5} style={lift}><FileSheet w={420} name="errors" /></Put>
      <Mark x={960} y={790} ok size={130} at={say('errors in general', 0.4)} />
      <Put x={1530} y={430} at={say('may miss')} tilt={2} style={lift}><FileSheet w={420} name="code" colour={P.red} /></Put>
      <Strip x={1500} y={800} size={48} tone="red" tilt={-1} at={say('exact code')}>your code, missed</Strip>
    </>
  );
};

const Both: FC = () => {
  const say = useSay();
  return (
    <>
      <Searches x={430} y1={290} y2={740} size={330} at1={0} at2={say('for the words')} />
      <Strip x={820} y={290} size={56} tone="cream" tilt={-1} at={2}>meaning</Strip>
      <Strip x={820} y={740} size={56} tone="cream" tilt={1} at={say('for the words')}>words</Strip>
      <Thread from={[1010, 300]} to={[1210, 450]} bend={0.12} width={14} arrow at={say('merging the two', -0.2)} />
      <Thread from={[1010, 730]} to={[1210, 590]} bend={-0.12} width={14} arrow at={say('merging the two', 0.1)} />
      <Put x={1500} y={520} at={say('merging the two')} tilt={1} style={lift}><Ranking head="hybrid" w={500} size={80} colour={P.red} rows={[{ name: '' }, { name: '' }, { name: '' }]} /></Put>
    </>
  );
};

const Bm25: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={430} at={0} style={lift}><Magnifier size={440} colour={P.cream} /></Put>
      <Strip x={400} y={800} size={96} tone="red" tilt={-1} at={say('BM25')}>BM25</Strip>
      <Put x={1290} y={270} at={say('a widely used')} tilt={-1}><Bubble size={72}>Do you have <span style={{ background: P.marker, padding: '0 10px' }}>soy</span> <span style={{ background: P.marker, padding: '0 10px' }}>milk</span>?</Bubble></Put>
      <Put x={1290} y={620} at={say('chunks by the words')} tilt={1} style={lift}><Slip w={860} size={66} markAt={say('they share')}>We don't stock ==soy== or almond ==milk.==</Slip></Put>
      <Strip x={1290} y={880} size={58} tone="cream" tilt={-1} at={say('they share')}>shared words</Strip>
    </>
  );
};

const RareWords: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={370} at={0} style={lift}><Carton size={250} /></Put>
      <Strip x={560} y={660} size={58} tone="cream" tilt={-1} at={say('only one chunk')}>in 1 chunk</Strip>
      <Put x={1370} y={390} at={say('the word "the"')} tilt={2} style={lift}><div style={{ background: P.cream, color: P.ink, fontFamily: FACE.serif, fontWeight: 900, fontSize: 150, lineHeight: 1, padding: '20px 60px 50px' }}>the</div></Put>
      <Strip x={1370} y={660} size={58} tone="cream" tilt={1} at={say('most of them')}>in most of them</Strip>
      <Strip x={560} y={840} size={92} tone="red" tilt={-1} at={say('so soy counts')}>counts more</Strip>
      <Strip x={1370} y={840} size={44} tone="ink" tilt={1} at={say('so soy counts', 0.4)}>counts less</Strip>
    </>
  );
};

const Repeats: FC = () => {
  const say = useSay();
  return (
    <>
      {[430, 190, 90].map((h, i) => <Bar key={h} x={200 + i * 200} y={700 - h / 2} w={150} h={h} colour={i ? P.steel : P.red} at={say('Repeating', i * 0.6)} />)}
      <Strip x={480} y={800} size={50} tone="ink" tilt={-1} at={say('a little less')}>less for each repeat</Strip>
      <Put x={1120} y={410} at={say('in two lines', -0.2)} tilt={-2} style={lift}><ChunkCard title="soy" w={360} /></Put>
      <Put x={1580} y={460} at={say('in a long text', -0.2)} tilt={1.5} style={lift}><ChunkCard title="soy" w={360} rules={14} /></Put>
      <Strip x={1120} y={800} size={50} tone="red" tilt={1} at={say('says more')}>says more</Strip>
      <Strip x={1580} y={800} size={50} tone="ink" tilt={-1} at={say('in a long text', 0.2)}>says less</Strip>
    </>
  );
};

/** A ruler with its ends labelled. */
const Ruler: FC<{ w: number; from: string; to: string; colour: string }> = ({ w, from, to, colour }) => (
  <div style={{ position: 'relative', width: w, height: 130, background: colour, color: P.cream, fontFamily: FACE.mono, fontWeight: 700, fontSize: 52 }}>
    {Array.from({ length: Math.floor(w / 40) }, (_, i) => <div key={i} style={{ position: 'absolute', left: 18 + i * 40, top: 0, width: 5, height: i % 5 ? 24 : 42, background: P.cream }} />)}
    <span style={{ position: 'absolute', left: 20, bottom: 8 }}>{from}</span><span style={{ position: 'absolute', right: 20, bottom: 8 }}>{to}</span>
  </div>
);
const Scales: FC = () => {
  const say = useSay();
  return (
    <>
      <Searches x={330} y1={290} y2={650} size={230} at1={0} at2={5} />
      <Put x={560} y={230} at={say('two sets')} anchor="corner" style={lift}><Ruler w={330} from="0.3" to="0.9" colour={P.blue} /></Put>
      <Put x={560} y={590} at={say('two sets', 0.3)} anchor="corner" style={lift}><Ruler w={1160} from="0" to="several points" colour={P.slate} /></Put>
      <Mark x={1200} y={300} size={190} at={say("can't just add")} />
      <Strip x={960} y={890} size={62} tone="red" tilt={-1} at={say('one side would')}>one side would decide it all</Strip>
    </>
  );
};

const Points: FC<{ head: string; rows: string[]; w?: number; at?: number }> = ({ head, rows, w = 640, at }) => {
  const size = w * 0.1;
  return (
    <div style={{ width: w, background: P.cream, color: P.ink, boxShadow: '0 9px 14px rgba(20,16,10,.38)' }}>
      <div style={{ background: P.slate, color: P.cream, fontFamily: FACE.serif, fontWeight: 900, fontSize: size, padding: '10px 30px 20px' }}>{head}</div>
      {rows.map((r, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 24, padding: '20px 30px', borderTop: '3px solid #cfc8b4', fontSize: size, height: size * 1.2 }}>
          <span style={{ fontFamily: FACE.serif, fontWeight: 900, color: P.redInk }}>{i + 1}</span><span style={{ fontFamily: FACE.sans, fontWeight: 700, flex: 1, whiteSpace: 'nowrap' }}>{r}</span>
          {at != null && Array.from({ length: 3 - i }, (_, k) => <div key={k} style={{ width: size * 0.5, height: size * 0.5, borderRadius: '50%', background: P.red }} />)}
        </div>
      ))}
    </div>
  );
};
const Positions: FC = () => {
  const say = useSay();
  const p = say('gets points');
  return (
    <>
      {['meaning', 'words'].map((h, i) => (
        <div key={h}>
          <Put x={500 + i * 920} y={460} at={i ? 5 : 0} outAt={p} tilt={i ? 1 : -1} style={lift}><Points head={h} rows={['', '', '']} w={720} /></Put>
          <Put x={500 + i * 920} y={460} at={p} enter="fade" tilt={i ? 1 : -1} style={lift}><Points head={h} rows={['', '', '']} w={720} at={0} /></Put>
        </div>
      ))}
      <Strip x={960} y={900} size={62} tone="red" tilt={-1} at={say('more points')}>higher place, more points</Strip>
    </>
  );
};

const BothLists: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={300} at={0} tilt={-1.5} style={lift}><Ranking head="meaning" w={480} size={60} rows={[{ name: 'chunk A' }, { name: 'chunk B', mark: true }]} /></Put>
      <Put x={360} y={740} at={5} tilt={1} style={lift}><Ranking head="words" w={480} size={60} rows={[{ name: 'chunk B', mark: true }, { name: 'chunk C' }]} /></Put>
      <Thread from={[630, 330]} to={[930, 470]} bend={0.12} tone="cream" width={13} arrow at={say('one near the top')} />
      <Thread from={[630, 720]} to={[930, 570]} bend={-0.12} tone="cream" width={13} arrow at={say('one near the top', 0.2)} />
      <Put x={1330} y={510} at={say('of both does')} tilt={0.6} style={lift}><Ranking head="merged" colour={P.red} w={740} size={84} rows={[{ name: 'chunk B', mark: true, at: say('does best') }, { name: 'chunk A' }, { name: 'chunk C' }]} /></Put>
      <Strip x={1290} y={930} size={48} tone="cream" tilt={-1} at={say('reciprocal rank')}>reciprocal rank fusion</Strip>
    </>
  );
};

const SoyAgain: FC = () => {
  const say = useSay();
  const cols: [string, string, string, number][] = [['meaning', 'Scone', P.slate, 6], ['words', MILK, P.slate, say('one right section', -0.3)], ['hybrid', MILK, P.red, say('puts it first')]];
  return (
    <>
      <Put x={960} y={210} at={0} style={lift}><SearchBox text="soy" w={520} size={96} typeAt={say("let's type")} /></Put>
      {cols.map(([h, v, c, at], i) => (
        <div key={h}>
          <Put x={390 + i * 570} y={550} at={at} tilt={[-1.5, 1, -1][i]} style={lift}><Ranking head={h} colour={c} w={530} size={46} rows={[{ name: v, mark: i > 0 }]} /></Put>
          <Mark x={390 + i * 570} y={790} ok={i > 0} size={150} at={at + 8} />
        </div>
      ))}
    </>
  );
};

const Word: FC<{ children: ReactNode }> = ({ children }) => <div style={{ background: P.cream, color: P.ink, fontFamily: FACE.mono, fontWeight: 700, fontSize: 110, lineHeight: 1, padding: '34px 46px 44px' }}>{children}</div>;
const Receipt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={420} at={0} tilt={-2} style={lift}><Word>receipt</Word></Put>
      <Strip x={480} y={640} size={52} tone="cream" tilt={-1} at={2}>the customer</Strip>
      <Put x={1410} y={420} at={say('The FAQ says')} tilt={1.5} style={lift}><Word>Receipt<span style={{ background: P.marker }}>s</span></Word></Put>
      <Strip x={1410} y={640} size={52} tone="cream" tilt={1} at={say('The FAQ says', 0.2)}>the FAQ</Strip>
      <Mark x={945} y={420} size={210} at={say('a different word', -0.2)} />
      <Strip x={945} y={850} size={62} tone="red" tilt={-1} at={say('a different word')}>two different words</Strip>
    </>
  );
};

const Covers: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={400} at={0} style={lift}><Compass size={400} angle={90} /></Put>
      <Thread from={[670, 420]} to={[960, 420]} bend={0} width={14} arrow at={say('finds the right')} />
      <Put x={1370} y={420} at={say('finds the right', 0.1)} tilt={1.5} style={lift}><ChunkCard title="Payment" w={660} lines={[{ text: 'Receipts…', mark: true }]} /></Put>
      <Strip x={960} y={850} size={66} tone="red" tilt={-1} at={say('covers for')}>each covers for the other</Strip>
    </>
  );
};

const KeepBoth: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={390} at={0} style={lift}><Magnifier size={330} colour={P.cream} /></Put>
        <Put x={480} y={740} at={say('switch to word')} tilt={-1} style={lift}><div style={{ background: P.cream, color: P.ink, fontFamily: FACE.serif, fontWeight: 900, fontSize: 66, lineHeight: 1.1, padding: '18px 34px 30px' }}>Words are enough</div></Put>
        <Strike x={480} y={745} w={660} at={say('But then')} />
      </Half>
      <Half side="right" kind="paper">
        <Put x={1440} y={380} at={say('a customer who', -0.3)} style={lift}><SearchBox text="dairy-free" w={720} size={80} typeAt={say('types dairy-free')} /></Put>
        <Put x={1440} y={700} at={say('find nothing', -0.2)}><Missing w={720} h={270} size={72} colour={P.slate}>nothing found</Missing></Put>
      </Half>
    </>
  );
};

const Rerank: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => <Put key={i} x={250 + (i % 3) * 130} y={310 + i * 80} at={i * 4} tilt={((i * 41) % 15) - 7} style={lift}><ChunkCard title={`${['C', 'A', 'E', 'B', 'F', 'D'][i]}`} w={270} /></Put>)}
      <Thread from={[700, 510]} to={[790, 510]} bend={0} tone="cream" width={13} arrow at={say('that reads the question')} />
      <Put x={985} y={490} at={say("It's a model", -0.2)} style={lift}><ModelHead size={320} colour={P.green} /></Put>
      <Strip x={985} y={790} size={54} tone="red" tilt={-1} at={say('add a reranker')}>reranker</Strip>
      <Thread from={[1180, 510]} to={[1265, 510]} bend={0} tone="cream" width={13} arrow at={say('a better order', -0.4)} />
      <Put x={1550} y={510} at={say('a better order', -0.3)} tilt={1} style={lift}><Ranking head="better order" w={480} size={58} rows={['A', 'B', 'C'].map((name) => ({ name }))} /></Put>
    </>
  );
};

const Cost: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={440} at={0} style={lift}><Stopwatch size={380} /></Put>
      <Strip x={480} y={800} size={58} tone="cream" tilt={-1} at={say('adds time')}>adds time</Strip>
      <Figure x={1400} y={400} to={14} at={say('fourteen', -0.1)} size={380} tone="cream" />
      <Strip x={1400} y={640} size={62} tone="cream" tilt={1} at={say('fourteen', 0.3)}>chunks</Strip>
      <Strip x={1400} y={800} size={58} tone="red" tilt={-1} at={say("doesn't need")}>no need for one</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={450} at={0} tilt={3} style={lift}><Carton size={320} /></Put>
      <Put x={400} y={450} at={say('Because it only')} style={lift}><Compass size={380} angle={130} /></Put>
      <Strip x={400} y={760} size={54} tone="ink" tilt={-1} at={say('looked at meaning')}>meaning</Strip>
      <Put x={1520} y={450} at={say('for the words', -0.2)} style={lift}><Magnifier size={400} /></Put>
      <Strip x={1520} y={760} size={54} tone="ink" tilt={1} at={say('for the words')}>and words</Strip>
      <Strip x={960} y={915} size={64} tone="red" tilt={-1} at={say('merge by position')}>merge by position</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1620} y={690} at={6} tilt={4} style={lift}><Carton size={240} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Soy, push: true, still: 9.4 },
  { Scene: SconesFirst, ground: 'wood' },
  { Scene: ExactWords, ground: 'night', still: 9.9 },
  { Scene: Both, ground: 'dark' },
  { Scene: Bm25, ground: 'blueprint' },
  { Scene: RareWords, ground: 'wood', still: 8 },
  { Scene: Repeats },
  { Scene: Scales, ground: 'map' },
  { Scene: Positions, ground: 'blueprint', still: 8 },
  { Scene: BothLists, ground: 'night' },
  { Scene: SoyAgain, still: 7 },
  { Scene: Receipt, ground: 'wood', still: 8.8 },
  { Scene: Covers, ground: 'map' },
  { Scene: KeepBoth, still: 7.1 },
  { Scene: Rerank, ground: 'blueprint', still: 9.4 },
  { Scene: Cost, ground: 'night' },
  { Scene: Answer, still: 9.4 },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 10.4',
  title: 'Why would a search miss ==one simple word?==',
  Art: () => <Motif />,
};
