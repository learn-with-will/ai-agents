// AI Agents 8.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red parrot is the motif: the one fact that matters, hidden in a long text. The red suitcase is the context window (8.1).
import type { FC } from 'react';
import {
  Bars, CafeSet, Croissant, CroissantTray, Database, DaySheet, EndCard, Half, lift, Magnifier, Mark, Memo, Missing, ModelHead, Notebook, P, Parrot, Put,
  Question, Ring, RowCard, Slip, SpecialsBoard, StepCard, Strip, Suitcase, Thread, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1530} y={590} tilt={2} style={lift}><Parrot size={520} /></Put>;
const Milk: FC<{ w?: number }> = ({ w = 250 }) => <DaySheet day="Day ?" w={w} colour={P.red}><Parrot size={w * 0.62} perch={false} /></DaySheet>;

const Nothing: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      {[1, 2, 3, 4, 5].map((n, i) => <Put key={n} x={310 + i * 325} y={690} at={i < 1 ? 3 : say('Day after day', (i - 1) * 0.35)} tilt={[-2, 2, -1, 2, -2][i]} style={lift}><DaySheet day={`Day ${n}`} w={270} /></Put>)}
      <Strip x={960} y={960} size={60} tone="red" tilt={-1} at={say('nothing special')}>nothing special happened</Strip>
    </>
  );
};

const Middle: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => i === 3 ? null : <Put key={i} x={240 + i * 240} y={330} at={i * 3} tilt={[-2, 2, -1, 0, 1, -2, 2][i]} style={lift}><DaySheet w={200} /></Put>)}
      <Put x={960} y={330} at={say('a parrot named')} style={lift}><Milk w={270} /></Put>
      <Slip x={560} y={770} size={78} at={say('Olaf')}>Olaf and the milk</Slip>
      <Put x={1170} y={780} at={say('you ask a model')} style={lift}><ModelHead size={280} /></Put>
      <Strip x={1610} y={780} size={58} tone="red" tilt={1} at={say('which day')}>which day?</Strip>
    </>
  );
};

const Experiment: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={350} y={290} at={say('a question and')} style={lift}><Question size={190} /></Put>
      <Strip x={760} y={290} size={62} tone="ink" tilt={-1} at={say('a question and')}>one question</Strip>
      <Strip x={1500} y={290} size={62} tone="cream" tilt={1} at={0}>2023</Strip>
      {[0, 1, 2, 3, 4].map((i) => <Put key={i} x={370 + i * 295} y={660} at={say('several documents', i * 0.12)} tilt={[-2, 1, -1, 2, -2][i]} style={lift}><DaySheet w={230} h={330} /></Put>)}
      <Put x={370 + 3 * 295} y={660} at={say('only one of them')} tilt={2} style={lift}><DaySheet w={230} h={330} colour={P.red} day="answer" /></Put>
      <Strip x={960} y={930} size={56} tone="red" tilt={-1} at={say('held the answer')}>one has the answer</Strip>
    </>
  );
};

const Positions: FC = () => {
  const say = useSay();
  const rows: [number, string, number, boolean][] = [[0, 'first', say('it came first', 0.3), true], [4, 'last', say('or last'), true], [2, 'middle', say('clearly worse'), false]];
  return (
    <>
      {rows.map(([pos, name, at, ok], r) => (
        <div key={name}>
          <Strip x={300} y={230 + r * 300} size={60} tone={ok ? 'ink' : 'red'} tilt={-1} at={r === 0 ? 2 : at}>{name}</Strip>
          {[0, 1, 2, 3, 4].map((i) => <Put key={i} x={620 + i * 200} y={230 + r * 300} at={r === 0 ? 2 + i * 3 : at - 6 + i * 2} style={lift}><DaySheet w={145} h={210} colour={P.red}>{i === pos ? <div style={{ width: '100%', height: '100%', background: P.red, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Parrot size={104} colour={P.cream} perch={false} /></div> : undefined}</DaySheet></Put>)}
          <Mark x={1650} y={230 + r * 300} ok={ok} size={150} at={r === 0 ? at : at + 12} />
        </div>
      ))}
    </>
  );
};

const StillHere: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={430} at={0} style={lift}><ModelHead size={360} colour={P.steel} /></Put>
      <Strip x={520} y={730} size={58} tone="cream" tilt={-1} at={say('old now')}>then</Strip>
      <Thread from={[760, 430]} to={[1110, 430]} bend={0.1} tone="cream" width={12} arrow at={say('and newer ones')} />
      <Put x={1390} y={430} at={say('and newer ones')} style={lift}><ModelHead size={440} /></Put>
      <Strip x={1390} y={760} size={58} tone="cream" tilt={1} at={say('long texts better')}>better</Strip>
      <Strip x={960} y={920} size={66} tone="red" tilt={-1} at={say("hasn't gone")}>still a problem</Strip>
    </>
  );
};

const Worse: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={330} y={190} size={58} tone="cream" tilt={-1} at={0}>2025</Strip>
      {Array.from({ length: 16 }, (_, i) => <Put key={i} x={330 + i * 82} y={850 - i * 10} at={6 + i * 6} style={lift}><DaySheet w={150} h={90 + i * 20} /></Put>)}
      <Thread from={[300, 320]} to={[1600, 440]} bend={0.12} tone="marker" width={16} arrow dur={60} at={say('models get worse')} />
      <Strip x={1000} y={200} size={62} tone="red" tilt={1} at={say('worse at recalling')}>recalls less and less</Strip>
    </>
  );
};

const Rot: FC = () => {
  const say = useSay();
  return (
    <>
      <Slip x={960} y={250} size={130} at={0}>context rot</Slip>
      {[0, 1, 2].map((i) => <Put key={i} x={350 + i * 310} y={600} at={say('every model', i * 0.25)} style={lift}><ModelHead size={230} colour={[P.blue, P.leaf, P.steel][i]} /></Put>)}
      {[0, 1, 2].map((i) => <Put key={i} x={350 + i * 310} y={830} at={say('some more', i * 0.2)} enter="fade"><div style={{ width: 220, height: 36, background: '#4a443c' }}><div style={{ width: [80, 150, 200][i], height: 36, background: P.red }} /></div></Put>)}
      <Put x={1480} y={650} at={say("doesn't give")}><Missing w={440} h={330} size={64}>a safe size?</Missing></Put>
    </>
  );
};

const FitsWorks: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={450} at={0} tilt={-2} style={lift}><Suitcase size={620} /></Put>
        <Strip x={480} y={820} size={66} tone="cream" tilt={-1} at={say('room for everything')}>it all fits</Strip>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1380} y={470} at={3} style={lift}><ModelHead size={400} /></Put>
        <Put x={1690} y={330} at={say('but not what')}><Question size={150} /></Put>
        <Strip x={1440} y={820} size={66} tone="red" tilt={1} at={say('will use well')}>but used well?</Strip>
      </Half>
    </>
  );
};

const Keep: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={190} size={60} tone="cream" tilt={-1} at={0}>a busy afternoon</Strip>
      <Put x={550} y={520} at={say('The instructions')} tilt={-1.5} style={lift}><RowCard head="instructions" w={620} colour={P.slate} rows={[{ k: 'who you are' }, { k: 'what to do' }]} /></Put>
      <Put x={1370} y={520} at={say('the current customer')} tilt={1.5} style={lift}><RowCard head="this customer" w={620} colour={P.slate} rows={[{ k: 'said', v: 'Two lattes and a scone, please.' }]} /></Put>
      <Mark x={550} y={850} ok size={170} at={say('worth keeping')} />
      <Mark x={1370} y={850} ok size={170} at={say('worth keeping', 0.2)} />
    </>
  );
};

const Leftovers: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={440} at={0} tilt={-2} style={lift}><SpecialsBoard size={390} /></Put>
      <Strip x={360} y={830} size={50} tone="cream" tilt={-1} at={say('an hour ago')}>an hour old</Strip>
      <Put x={880} y={440} at={say('tools the')} tilt={12}><Wrench size={180} ghost /></Put>
      <Strip x={880} y={830} size={50} tone="cream" tilt={1} at={say('never uses')}>never used</Strip>
      {Array.from({ length: 9 }, (_, i) => <Put key={i} x={1460 + (i % 2) * 24} y={740 - i * 66} at={say('the biggest pile', i * 0.09)} tilt={[-1, 1.5, 0, -1.5][i % 4]} style={lift}><Bars w={440} h={78} size={40} items={[{ text: 'stock check', colour: P.leaf }]} /></Put>)}
      <Strip x={1470} y={880} size={58} tone="red" tilt={-1} at={say('old stock')}>the biggest pile</Strip>
    </>
  );
};

const OutOfDate: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={420} at={0} tilt={-2} style={lift}><RowCard head="stock check" w={560} colour={P.leaf} rows={[{ k: 'croissants', v: '12 left' }]} /></Put>
      <Mark x={450} y={740} size={190} at={say('out of date')} />
      <Put x={1330} y={440} at={3} style={lift}><CroissantTray w={820} count={12} /></Put>
      <Put x={1330} y={440} at={say('somebody buys')} enter="fade" style={lift}><CroissantTray w={820} count={11} /></Put>
      <Put x={1330} y={760} at={say('somebody buys')} style={lift}><Croissant size={260} /></Put>
      <Strip x={1330} y={920} size={58} tone="red" tilt={-1} at={say('buys one')}>one sold</Strip>
    </>
  );
};

const Smallest: FC = () => {
  const say = useSay();
  return (
    <>
      {Array.from({ length: 14 }, (_, i) => <Put key={i} x={270 + (i % 5) * 95} y={330 + Math.floor(i / 5) * 170} at={i} tilt={(i * 37) % 24 - 12} style={lift}><DaySheet w={150} /></Put>)}
      <Thread from={[850, 500]} to={[1090, 500]} bend={0.08} tone="cream" width={13} arrow at={say('the smallest set')} />
      {[0, 1].map((i) => <Put key={i} x={1290 + i * 300} y={480} at={say('the smallest set', 0.3 + i * 0.2)} tilt={i ? 1.5 : -1.5} style={lift}><DaySheet w={250} colour={P.red} /></Put>)}
      <Strip x={1440} y={790} size={62} tone="red" tilt={-1} at={say('gets the job done')}>only what helps</Strip>
      <Strip x={960} y={940} size={56} tone="cream" at={say('Three habits')}>3 habits</Strip>
    </>
  );
};

const LoadIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={500} y={190} size={60} tone="red" tilt={-1} at={say('load things')}>load when needed</Strip>
      <Put x={380} y={560} at={0} style={lift}><ModelHead size={340} /></Put>
      <Thread from={[600, 530]} to={[830, 530]} bend={0.1} width={12} arrow at={say('can call a tool')} />
      <Put x={970} y={540} at={say('can call a tool')} tilt={10} style={lift}><Wrench size={190} /></Put>
      <Thread from={[1110, 530]} to={[1290, 530]} bend={0.1} width={12} arrow at={say('for the menu')} />
      <Put x={1520} y={540} at={say('for the menu')} tilt={2} style={lift}><SpecialsBoard size={410} /></Put>
      <Strip x={1520} y={900} size={54} tone="ink" tilt={-1} at={say('instead of')}>only when asked</Strip>
    </>
  );
};

const DropIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={490} y={170} size={60} tone="red" tilt={-1} at={say('drop what')}>drop what's done</Strip>
      <Put x={320} y={550} at={0} tilt={-3} dimAt={say('gets a new')} style={lift}><Notebook size={320} colour={P.slate} label="old" /></Put>
      <Put x={740} y={550} at={say('gets a new')} tilt={2} style={lift}><Notebook size={320} label="new" /></Put>
      <Strip x={740} y={840} size={52} tone="ink" tilt={-1} at={say('A new customer')}>new customer</Strip>
      <Put x={1110} y={270} anchor="corner" at={say('in a long one')} dimAt={say('a summary')} style={lift}><Bars w={260} h={62} size={34} items={['message', 'call', 'result', 'message', 'call', 'result', 'reply'].map((t) => ({ text: t, colour: t === 'call' ? P.blue : t === 'result' ? P.leaf : P.slate }))} /></Put>
      <Put x={1630} y={510} at={say('a summary')} tilt={2} style={lift}><Memo w={340} size={46} lines={[{ text: 'summary' }, { text: '2 orders' }]} /></Put>
      <Thread from={[1385, 510]} to={[1445, 510]} bend={0} width={11} arrow at={say('can replace')} />
      <Strip x={1420} y={840} size={52} tone="ink" tilt={1} at={say('in a long one')}>long conversation</Strip>
    </>
  );
};

const StoreIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={450} at={0} tilt={-2} style={lift}><Memo w={500} size={52} lines={[{ text: 'worth' }, { text: 'keeping' }]} /></Put>
      <Put x={1430} y={450} at={say('write it down')} style={lift}><Database size={400} colour={P.manilaDark} /></Put>
      <Thread from={[700, 390]} to={[1190, 390]} bend={0.12} tone="cream" width={12} arrow at={say('write it down', 0.2)} />
      <Thread from={[1190, 560]} to={[700, 560]} bend={0.12} tone="marker" width={12} dashed arrow at={say('it can come back')} />
      <Strip x={1430} y={810} size={60} tone="red" tilt={1} at={say('a file or a database')}>file or database</Strip>
      <Strip x={560} y={810} size={60} tone="cream" tilt={-1} at={say("when it's needed")}>back when needed</Strip>
    </>
  );
};

const Found: FC = () => {
  const say = useSay();
  return (
    <>
      {Array.from({ length: 9 }, (_, i) => i === 4 ? null : <Put key={i} x={200 + i * 190} y={430} at={i * 3} tilt={(i % 3) - 1} style={lift}><DaySheet w={165} /></Put>)}
      <Put x={960} y={430} at={12} style={lift}><DaySheet day="Day 200" w={230} colour={P.red}><Parrot size={150} perch={false} /></DaySheet></Put>
      <Put x={1034} y={504} at={say('found him')} tilt={-4} style={lift}><Magnifier size={720} /></Put>
      <Strip x={420} y={920} size={58} tone="ink" tilt={-1} at={say('four hundred days')}>up to 400 days</Strip>
      <Strip x={1500} y={920} size={58} tone="red" tilt={1} at={say('every time')}>found every time</Strip>
    </>
  );
};

const YourOwn: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={300} y={450} at={0} style={lift}><Parrot size={300} /></Put>
      <Strip x={300} y={770} size={52} tone="cream" tilt={-1} at={say('easy to spot')}>easy to spot</Strip>
      {['12 left', '11 left', '12 left', '14 left', '11 left', '12 left'].map((t, i) => <Put key={i} x={830 + (i % 3) * 380} y={330 + Math.floor(i / 3) * 260} at={say("An agent's facts", i * 0.15)} tilt={[-1, 1, -1, 1, -1, 1][i]} style={lift}><Memo w={340} size={54} colour={P.leaf} lines={[{ text: 'stock:' }, { text: t }]} /></Put>)}
      <Strip x={1210} y={830} size={64} tone="red" tilt={-1} at={say('test yours')}>test your own agent</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={490} at={0} style={lift}><Parrot size={330} /></Put>
      {Array.from({ length: 12 }, (_, i) => <Put key={i} x={260 + (i % 4) * 195} y={300 + Math.floor(i / 4) * 200} at={say('the more a model', i * 0.09)} tilt={(i * 29) % 16 - 8} style={lift}><DaySheet w={170} /></Put>)}
      <Strip x={550} y={920} size={56} tone="ink" tilt={-1} at={say('easily it can miss')}>easy to miss</Strip>
      <Put x={1430} y={480} at={say('easily it can miss')} style={lift}><Parrot size={380} /></Put>
      <Ring x={1430} y={490} r={330} ry={270} at={say('the thing you need')} width={12} />
      <Strip x={1430} y={920} size={56} tone="red" tilt={1} at={say('the thing you need')}>keep what helps</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1610} y={690} at={6} tilt={2} style={lift}><Parrot size={340} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif, still: 7.0 },
  { Scene: Nothing, push: true, still: 8.3 },
  { Scene: Middle, ground: 'wood', still: 7.9 },
  { Scene: Experiment, ground: 'map', still: 9.7 },
  { Scene: Positions, still: 8.3 },
  { Scene: StillHere, ground: 'night', still: 7.2 },
  { Scene: Worse, ground: 'blueprint', still: 8.3 },
  { Scene: Rot, ground: 'dark', still: 8.4 },
  { Scene: FitsWorks, still: 8.9 },
  { Scene: Keep, ground: 'wood', still: 9.1 },
  { Scene: Leftovers, ground: 'wood', still: 8.6 },
  { Scene: OutOfDate, still: 7.5 },
  { Scene: Smallest, ground: 'night', still: 7.3 },
  { Scene: LoadIt, still: 8.0 },
  { Scene: DropIt, ground: 'map', still: 9.1 },
  { Scene: StoreIt, ground: 'blueprint', still: 6.5 },
  { Scene: Found, still: 8.7 },
  { Scene: YourOwn, ground: 'wood', still: 9.2 },
  { Scene: Answer, still: 8.5 },
  { Scene: Next, ground: 'night', still: 4.2 },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 8.2',
  title: 'If it fits, ==why not keep everything?==',
  Art: () => <Motif />,
};
