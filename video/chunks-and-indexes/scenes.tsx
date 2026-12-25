// AI Agents 10.3, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red scissors are the motif: they cut a document into chunks (yellow-topped cards). The drawer is the index.
import type { FC, ReactNode } from 'react';
import {
  Bubble, CafeSet, ChunkCard, Database, EndCard, FACE, Figure, FileSheet, Guest, IndexDrawer, lift, Mark, ModelHead, NumberStrip, P, Put,
  Question, Ranking, Scissors, Stopwatch, Strike, Strip, Thread, useSay, useScene,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1490} y={560} tilt={14} style={lift}><Scissors size={440} open={0.75} /></Put>;

/** The allergen sheet with its sections written out; one can be marked, and cuts can run between them. */
const Sheet: FC<{ w?: number; mark?: boolean; markAt?: number }> = ({ w = 560, mark, markAt = Infinity }) => { const { frame } = useScene(); return (
  <div style={{ width: w, background: P.cream, boxShadow: '0 9px 15px rgba(20,16,10,.38)', color: P.ink, paddingBottom: w * 0.03 }}>
    <div style={{ background: P.red, color: P.cream, fontFamily: FACE.mono, fontWeight: 700, fontSize: w * 0.1, lineHeight: 1, padding: `${w * 0.045}px ${w * 0.06}px` }}>allergens</div>
      {['Croissant', 'Scone', 'Tea', 'Flat white'].map((n, i) => (
      <div key={n} style={{ height: w * 0.27, boxSizing: 'border-box', padding: `${w * 0.035}px ${w * 0.06}px`, background: (mark || frame >= markAt) && i === 0 ? P.marker : undefined }}>
        <div style={{ fontFamily: FACE.serif, fontWeight: 900, fontSize: w * 0.085, lineHeight: 1.1 }}>{n}</div>
        {[0.8, 0.55].map((l) => <div key={l} style={{ width: w * l, height: w * 0.026, background: '#8f8a7a', marginTop: w * 0.03 }} />)}
      </div>
    ))}
  </div>
);
};
/** Typed text on a strip of paper, for a sentence that gets cut. */
const Typed: FC<{ children: ReactNode; size?: number }> = ({ children, size = 56 }) => (
  <div style={{ background: P.cream, color: P.ink, fontFamily: FACE.type, fontSize: size, lineHeight: 1, padding: `${size * 0.5}px ${size * 0.45}px ${size * 0.32}px`, whiteSpace: 'pre', boxShadow: '0 7px 12px rgba(20,16,10,.36)' }}>{children}</div>
);

const OneParagraph: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={330} y={740} at={0} style={lift}><Guest size={450} /></Put>
      <Put x={850} y={690} at={say('asks about', -0.2)} tilt={-1}><Bubble size={56} w={560}>Is the croissant nut-free?</Bubble></Put>
      <Put x={1460} y={560} at={say('the answer is')} tilt={1.5} style={lift}><Sheet w={600} markAt={say('one paragraph')} /></Put>

    </>
  );
};

const General: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={350} y={520} at={0} tilt={-2} style={lift}><Sheet w={440} /></Put>
      <Thread from={[590, 520]} to={[690, 520]} bend={0} tone="cream" width={13} arrow at={say('one embedding', -0.2)} />
      <Put x={960} y={520} at={say('one embedding')} style={lift}><NumberStrip size={50} values={['0.021', '-0.032']} /></Put>
      <Strip x={920} y={690} size={42} tone="cream" tilt={-1} at={say('like allergens')}>allergens in general</Strip>
      <Put x={1580} y={300} at={say('to croissants', -0.2)} tilt={1} style={lift}><ChunkCard title="Croissant" w={380} /></Put>
      <Put x={1580} y={760} at={say('than to scones')} tilt={-1} style={lift}><ChunkCard title="Scone" w={380} /></Put>
      <Thread from={[1245, 480]} to={[1370, 340]} bend={0.1} width={13} dashed at={say('to croissants')} />
      <Thread from={[1245, 560]} to={[1370, 720]} bend={-0.1} width={13} dashed at={say('than to scones', 0.2)} />
      <Strip x={1580} y={530} size={46} tone="red" tilt={1} at={say('than to scones', 0.3)}>no closer</Strip>
    </>
  );
};

const Heavy: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={520} at={0} style={lift}><ModelHead size={400} /></Put>
      <Put x={960} y={520} at={say('the whole sheet', -0.3)} tilt={-2} style={lift}><Sheet w={520} mark /></Put>
      <Strip x={960} y={960} size={50} tone="cream" tilt={1} at={say('one line of')}>for one line</Strip>
      <Put x={1540} y={470} at={say('smaller pieces', -0.2)} tilt={2} style={lift}><ChunkCard title="Croissant" w={460} /></Put>
      <Strip x={1560} y={730} size={48} tone="red" tilt={-1} at={say('smaller pieces')}>a smaller piece</Strip>
    </>
  );
};

const TwoWays: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={470} at={0} tilt={8} style={lift}><Scissors size={280} open={0.7} /></Put>
      <Put x={430} y={480} at={say('two basic ways')} tilt={-1.5} style={lift}><Sheet w={500} /></Put>
      <Strip x={430} y={930} size={62} tone="ink" tilt={-1} at={say('the structure')}>by structure</Strip>
      <Put x={1480} y={480} at={say('or you can', 0.2)} tilt={1.5} style={lift}><FileSheet w={500} name="any text" /></Put>
      {[340, 480, 620].map((y, i) => <Thread key={y} from={[1200, y + 60]} to={[1760, y + 60]} bend={0} dashed width={11} at={say('cut by size', -0.2 + i * 0.15)} />)}
      <Strip x={1480} y={930} size={62} tone="red" tilt={1} at={say('cut by size')}>by size</Strip>
    </>
  );
};

const Structure: FC = () => {
  const say = useSay();
  const at = say('so every section');
  return (
    <>
      <Put x={450} y={530} at={0} style={lift}><Sheet w={600} /></Put>
      {[0, 1, 2].map((i) => <Thread key={i} from={[110, 412 + i * 162]} to={[790, 412 + i * 162]} bend={0} dashed width={11} at={say('one heading', i * 0.2)} />)}
      {['Croissant', 'Scone', 'Tea', 'Flat white'].map((n, i) => <Put key={n} x={1130 + (i % 2) * 440} y={330 + Math.floor(i / 2) * 300} at={at + i * 4} tilt={[-1.5, 1.5, 1, -1][i]} style={lift}><ChunkCard title={n} w={390} colour={i === 0 ? P.red : P.marker} /></Put>)}
      <Strip x={1350} y={850} size={56} tone="red" tilt={-1} at={say('stays with')}>heading and text together</Strip>
    </>
  );
};

const RunsOut: FC = () => {
  const say = useSay();
  const cut = say('the count runs out');
  return (
    <>
      <Put x={680} y={470} at={0} moveAt={cut} to={[570, 440]} style={lift}><Typed size={72}>from a new bakery tha</Typed></Put>
      <Put x={1337} y={470} at={0} moveAt={cut} to={[1480, 505]} style={lift}><Typed size={72}>t also uses</Typed></Put>
      <Put x={1108} y={690} at={say('but it cuts')} style={lift}><Scissors size={210} open={0.35} /></Put>
      <Strip x={570} y={760} size={62} tone="red" tilt={-1} at={say('the middle')}>cut in mid-sentence</Strip>
    </>
  );
};

const Overlap: FC = () => {
  const say = useSay();
  const row = (label: string, a: number, b: number) => (
    <div style={{ width: 950, height: 210, background: P.cream, boxShadow: '0 8px 13px rgba(20,16,10,.36)', position: 'relative', borderTop: `18px solid ${P.slate}`, boxSizing: 'border-box' }}>
      <div style={{ position: 'absolute', left: a, width: b, top: 0, bottom: 0, background: P.marker }} />
      <div style={{ position: 'absolute', left: a ? 34 : 380, top: 22, fontFamily: FACE.serif, fontWeight: 900, fontSize: 56, color: P.ink }}>{label}</div>
      {[116, 150].map((t, i) => <div key={t} style={{ position: 'absolute', left: 34, top: t, width: i ? 820 : 880, height: 14, background: '#8f8a7a' }} />)}
    </div>
  );
  return (
    <>
      <Put x={640} y={330} at={0} style={lift}>{row('chunk 1', 640, 310)}</Put>
      <Put x={1280} y={600} at={say('often overlap')} style={lift}>{row('chunk 2', 0, 310)}</Put>
      <Strip x={960} y={850} size={62} tone="red" tilt={-1} at={say('repeats the end')}>the same words twice</Strip>
    </>
  );
};

const RightSize: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={420} at={0} tilt={-2} style={lift}><ChunkCard title="…t nuts" w={290} rules={1} /></Put>
      <Put x={860} y={420} at={4} tilt={1} style={lift}><ChunkCard title="Croissant" w={460} rules={3} /></Put>
      <Put x={1470} y={440} at={8} tilt={-1} style={lift}><ChunkCard title="Everything" w={560} rules={7} /></Put>
      <Mark x={860} y={720} ok size={170} at={say('good chunk', 0.2)} />
      <Strip x={560} y={900} size={58} tone="cream" tilt={-1} at={say('about one thing')}>about one thing</Strip>
      <Strip x={1330} y={900} size={58} tone="red" tilt={1} at={say('makes sense')}>makes sense alone</Strip>
    </>
  );
};

const Source: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={500} at={0} tilt={-1.5} style={lift}><ChunkCard title="Croissant" w={820} lines={[{ text: 'wheat (gluten),' }, { text: 'milk and egg…' }]} /></Put>
      <Strip x={320} y={330} size={54} tone="ink" tilt={-2} at={say('the file name')}>allergens</Strip>
      <Thread from={[320, 385]} to={[545, 480]} bend={-0.15} width={12} at={say('the file name', 0.2)} />
      <Strip x={1620} y={330} size={54} tone="ink" tilt={2} at={say('the heading')}>Croissant</Strip>
      <Thread from={[1620, 385]} to={[1375, 480]} bend={0.15} width={12} at={say('the heading', 0.2)} />
      <Strip x={960} y={860} size={62} tone="red" tilt={-1} at={say('where it came')}>where it came from</Strip>
    </>
  );
};

const NAMES = ['Croissant', 'Scone', 'Tea', 'Payment'];
const Table: FC<{ w?: number; from?: number }> = ({ w = 900, from = 0 }) => (
  <div style={{ width: w, background: P.cream, boxShadow: '0 9px 14px rgba(20,16,10,.38)', color: P.ink }}>
    {NAMES.map((n, i) => (
      <div key={n} style={{ display: 'flex', alignItems: 'center', height: w * 0.125, borderTop: i ? '3px solid #cfc8b4' : `18px solid ${P.marker}`, padding: `0 ${w * 0.04}px`, fontSize: w * 0.06 }}>
        <span style={{ fontFamily: FACE.serif, fontWeight: 900, width: '46%' }}>{n}</span>
        {[0, 1, 2, 3, 4, 5].map((k) => <span key={k} style={{ width: w * 0.055, height: w * 0.055, marginRight: w * 0.014, background: [P.blue, P.slate, P.steel, P.green, P.stone][(i * 3 + k * 2 + from) % 5] }} />)}
      </div>
    ))}
  </div>
);
const SmallTable: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={550} at={0} style={lift}><IndexDrawer w={640} /></Put>
      <Figure x={1190} y={270} to={14} at={say('fourteen')} size={260} tone="cream" />
      <Strip x={1530} y={290} size={60} tone="cream" tilt={1} at={say('sections')}>sections</Strip>
      <Put x={1340} y={650} at={say('a small table')} tilt={1} style={lift}><Table w={860} /></Put>
      <Strip x={1340} y={940} size={50} tone="red" tilt={-1} at={say('row of numbers')}>numbers in every row</Strip>
    </>
  );
};

const EveryRow: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={220} at={0} tilt={-1} style={lift}><Typed>Is the croissant nut-free?</Typed></Put>
      <Put x={480} y={620} at={3} tilt={-1} style={lift}><Table w={760} from={2} /></Put>
      <Thread from={[480, 290]} to={[480, 400]} bend={0} tone="cream" width={13} arrow at={say('you compare')} />
      <Thread from={[900, 620]} to={[1060, 620]} bend={0} tone="cream" width={13} arrow at={say('sort the rows')} />
      <Put x={1430} y={600} at={say('sort the rows', 0.1)} tilt={1} style={lift}><Ranking head="sorted" w={680} size={68} rows={[{ name: 'Croissant', mark: true, at: say('the best match') }, { name: 'Scone' }, { name: 'Tea' }]} /></Put>
      <Strip x={1430} y={930} size={56} tone="red" tilt={-1} at={say('match on top')}>best on top</Strip>
    </>
  );
};

const WellAhead: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={250} at={0} tilt={-1}><Bubble size={64}>Is the croissant nut-free?</Bubble></Put>
      <Put x={960} y={650} at={say('the croissant section', -0.3)} tilt={0.6} style={lift}><Ranking w={1200} size={92} rows={[{ name: 'Croissant', score: '0.801', mark: true, at: say('came first') }, { name: 'Scone', score: '0.584', at: say('the scone') }, { name: 'Tea', score: '0.554', at: say('the tea') }]} /></Put>
    </>
  );
};

const Always: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={680} y={260} at={0} tilt={-1}><Bubble size={64}>Something they don't cover?</Bubble></Put>
      {['chunk 1', 'chunk 2', 'chunk 3'].map((n, i) => (
        <div key={n}>
          <Put x={420 + i * 540} y={620} at={say('three chunks', i * 0.2 - 0.2)} tilt={[-2, 1.5, -1][i]} style={lift}><ChunkCard title={n} w={420} /></Put>
          <Put x={560 + i * 540} y={680} at={say('three chunks', i * 0.2)} tilt={6}><Question size={110} /></Put>
        </div>
      ))}
      <Strip x={960} y={900} size={62} tone="red" tilt={-1} at={say('chunks back')}>three, whatever you ask</Strip>
    </>
  );
};

const Vectors: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={470} at={0} style={lift}><IndexDrawer w={560} /></Put>
      <Strip x={450} y={790} size={70} tone="ink" tilt={-1} at={say('thousands')}>thousands</Strip>
      <Thread from={[800, 480]} to={[1090, 480]} bend={0.12} width={14} arrow at={say('Once you have', 0.1)} />
      <Put x={1410} y={470} at={say('Once you have', 0.1)} style={lift}><Database size={430} /></Put>
      <Strip x={1410} y={790} size={70} tone="ink" tilt={1} at={say('millions')}>millions</Strip>
      <Strip x={1410} y={920} size={58} tone="red" tilt={-1} at={say('a vector database')}>vector database</Strip>
    </>
  );
};

const Misses: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={480} at={0} style={lift}><Database size={420} /></Put>
      <Strip x={480} y={810} size={46} tone="cream" tilt={-1} at={say('nearest ones')}>finds the nearest</Strip>
      <Put x={1080} y={450} at={say('an index')} style={lift}><Stopwatch size={320} /></Put>
      <Strip x={1080} y={810} size={46} tone="cream" tilt={1} at={say('much faster')}>much faster</Strip>
      <Put x={1580} y={470} at={say('it may miss', -0.1)} tilt={9} style={lift}><ChunkCard title="Croissant" w={380} /></Put>
      <Strip x={1590} y={810} size={46} tone="red" tilt={-1} at={say('miss a match')}>may miss one</Strip>
    </>
  );
};

const Simple: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={500} at={0} style={lift}><IndexDrawer w={700} /></Put>
      <Strip x={520} y={850} size={62} tone="red" tilt={-1} at={say('the simplest')}>start here</Strip>
      <Put x={1190} y={500} at={say("when you've measured", -0.1)} style={lift}><Stopwatch size={300} /></Put>
      <Strip x={1170} y={850} size={44} tone="cream" tilt={1} at={say("you've measured")}>measure first</Strip>
      <Put x={1610} y={500} at={say('search is too')} style={lift}><Database size={300} /></Put>
      <Strip x={1610} y={850} size={44} tone="cream" tilt={-1} at={say('search is too', 0.2)}>then move</Strip>
    </>
  );
};

const Update: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={490} at={0} tilt={-2} style={lift}><FileSheet w={500} name="allergens" colour={P.red}><div style={{ fontFamily: FACE.type, fontSize: 44, lineHeight: 1.5, padding: '30px 40px', color: P.ink }}>Croissant<br />the old text<br />the new text</div></FileSheet></Put>
      <Strike x={375} y={455} w={350} tilt={-2} at={say('document changes')} />
      <Thread from={[730, 480]} to={[950, 480]} bend={0.1} width={14} arrow at={say('update the index')} />
      <Put x={1370} y={520} at={say('update the index', -0.2)} style={lift}><IndexDrawer w={740} /></Put>
      <Strip x={1370} y={890} size={60} tone="red" tilt={1} at={say('update the index', 0.2)}>update this too</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={520} at={0} tilt={12} style={lift}><Scissors size={360} open={0.75} /></Put>
      {['Croissant', 'Scone', 'Tea', 'Flat white'].map((n, i) => <Put key={n} x={1020 + (i % 2) * 520} y={300 + Math.floor(i / 2) * 290} at={say('each piece', i * 0.15)} tilt={[-1.5, 1.5, 1, -1][i]} style={lift}><ChunkCard title={n} w={440} colour={i === 0 ? P.red : P.marker} /></Put>)}
      <Mark x={1200} y={370} ok size={150} at={say('can find just')} />
      <Strip x={1280} y={860} size={62} tone="red" tilt={-1} at={say('just the part')}>just the part it needs</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1600} y={640} at={6} tilt={14} style={lift}><Scissors size={260} open={0.75} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: OneParagraph, push: true },
  { Scene: General, ground: 'wood', still: 8.5 },
  { Scene: Heavy, ground: 'night', still: 7.4 },
  { Scene: TwoWays, still: 7.1 },
  { Scene: Structure, ground: 'blueprint', still: 8.2 },
  { Scene: RunsOut, ground: 'dark' },
  { Scene: Overlap, ground: 'map' },
  { Scene: RightSize, ground: 'wood' },
  { Scene: Source },
  { Scene: SmallTable, ground: 'blueprint', still: 9.7 },
  { Scene: EveryRow, ground: 'night', still: 6.6 },
  { Scene: WellAhead, still: 7 },
  { Scene: Always, ground: 'dark', still: 6.5 },
  { Scene: Vectors, ground: 'map', still: 9.3 },
  { Scene: Misses, ground: 'blueprint', still: 9.4 },
  { Scene: Simple, ground: 'wood', still: 6.2 },
  { Scene: Update },
  { Scene: Answer, still: 8.4 },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 10.3',
  title: 'Why cut a document ==into small pieces?==',
  Art: () => <Motif />,
};
