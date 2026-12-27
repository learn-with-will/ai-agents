// AI Agents 21.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red binoculars are the motif: looking, and looking again for what is missing. Blue head = the research agent, red hook = an attack hidden in a page.
import type { FC } from 'react';
import {
  Bars, Binder, Binoculars, Bubble, Bust, CafeSet, Carton, CodeLaptop, EndCard, Entry, FACE, FactGrid, Globe, Hook, lift, Mark, Memo, ModelHead, OpenCase, P, PlanBoard, Put, Ring, RowCard, SearchBox, Server, StopSign, Stopwatch, Strip, Tag, Thread, WebPage, Wrench, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={580} tilt={-3} style={lift}><Binoculars size={600} /></Put>;

const PricesUp: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={420} y={640} at={0} tilt={-2} style={lift}><Carton size={330} label="oat" colour={P.steel} /></Put>
      <Put x={790} y={520} at={say('raised its prices', -0.2)} tilt={4} style={lift}><Tag size={330} text="€ ↑" /></Put>
      <Put x={1560} y={770} at={say('so the owner', -0.2)} style={lift}><Bust size={430} colour={P.green} face="#a9744f" hair="#2a1c16" long /></Put>
      <Put x={1420} y={300} at={say('who else sells', -0.2)} tilt={-1}><Bubble size={66} side="right">Who else sells it?</Bubble></Put>
    </>
  );
};

const NotInCafe: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={470} at={0} tilt={-3} style={lift}><Binder size={400} colour={P.slate} /></Put>
      <Mark x={360} y={500} at={say("can't help", 0)} size={300} />
      <Thread from={[600, 470]} to={[850, 470]} bend={0} width={13} arrow at={say('Somebody has to', 0)} />
      <Put x={1090} y={470} at={say('out on the web', -0.3)} style={lift}><Globe size={390} /></Put>
      {[0, 1, 2].map((i) => <Put key={i} x={1560} y={230 + i * 255} at={say('what the suppliers', i * 0.22 - 0.3)} tilt={i - 1}><WebPage name="supplier" w={360} size={36} rules={2} colour={[P.blue, P.leaf, P.brown][i]} /></Put>)}
      <Strip x={1040} y={880} size={52} tone="red" tilt={-1} at={say('out on the web', 0)}>out on the web</Strip>
    </>
  );
};

const JobForAgent: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={440} at={0} tilt={-2}><WebPage name="last page" w={430} size={46} rules={4} /></Put>
      <Thread from={[580, 440]} to={[740, 440]} bend={0} width={13} arrow at={say('depends on', -0.2)} />
      <Put x={950} y={440} at={say('depends on', 0)} style={lift}><ModelHead size={330} /></Put>
      <Thread from={[1150, 400]} to={[1300, 300]} bend={0} width={13} tone="cream" arrow at={say('the last page', 0)} />
      <Thread from={[1150, 480]} to={[1300, 580]} bend={0} width={13} tone="cream" arrow at={say('the last page', 0.25)} />
      <Put x={1550} y={280} at={say('the last page', 0.1)} tilt={1}><Entry w={440} h={130} size={56} colour={P.blue}>search again?</Entry></Put>
      <Put x={1550} y={600} at={say('the last page', 0.35)} tilt={-1}><Entry w={440} h={130} size={56} colour={P.leaf}>read another?</Entry></Put>
      <Strip x={960} y={850} size={64} tone="red" tilt={-1} at={say('a job for an agent', -0.1)}>a job for an agent</Strip>
    </>
  );
};

const PlanIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={470} y={500} at={0} style={lift}><ModelHead size={420} /></Put>
      <Strip x={470} y={830} size={56} tone="cream" tilt={-1} at={say('starts with a plan', -0.1)}>1. plan</Strip>
      <Put x={1270} y={520} at={say('starts with a plan', -0.3)} tilt={1.5} style={lift}><PlanBoard w={860} size={74} rows={3} lines={[{ text: 'price', at: say('the price', -0.1) }, { text: 'minimum order', at: say('the minimum order', -0.1) }, { text: 'delivery', at: say('the delivery', -0.1) }]} /></Put>
    </>
  );
};

const SearchRead: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={230} at={0} tilt={-1}><SearchBox text="oat milk supplier" w={930} size={70} typeAt={4} /></Put>
      <Put x={560} y={600} at={say('with a few words', 0.3)} tilt={-1}><Memo w={760} size={56} colour={P.stone} lines={[{ text: 'OatCo for cafés. Bar…' }]} /></Put>
      <Strip x={560} y={800} size={52} tone="ink" tilt={1} at={say('because a preview', 0)}>only a preview</Strip>
      <Put x={1430} y={500} at={say('opens the promising', -0.2)} tilt={1.5}><WebPage name="OatCo" w={680} size={56} colour={P.blue} lines={[{ text: 'Barista oat milk' }, { text: '€1.90 per carton' }, { text: 'Minimum: 2 cases' }, { text: 'Every Tuesday' }]} /></Put>
      <Strip x={1430} y={890} size={52} tone="red" tilt={-1} at={say('opens the promising', 0.1)}>the whole page</Strip>
    </>
  );
};

const COLS = ['price', 'minimum', 'delivery'];
const StillMissing: FC = () => {
  const say = useSay();
  const look = say('looks at what it has', -0.3);
  return (
    <>
      <Put x={960} y={470} at={0} tilt={-0.5}><FactGrid size={64} first={470} col={370} cols={COLS} rows={[
        { name: 'OatCo', cells: [{ text: '€1.90', at: 8 }, { text: '2 cases', at: 14 }, { text: 'Tuesdays', at: 20 }] },
        { name: 'Greenfields', cells: [{ text: '?', red: true, at: say("what's missing", -0.1) }, { text: 'none', at: look }, { text: '2 a week', at: look + 6 }] },
      ]} /></Put>
      <Ring x={852} y={607} r={105} ry={190} at={say("what's missing", 0)} width={11} />
      <Strip x={852} y={860} size={62} tone="red" tilt={-1} at={say('no price yet', -0.2)}>no price yet</Strip>
    </>
  );
};

const SearchAgain: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={490} y={330} at={0} tilt={-1}><SearchBox text="supplier price" w={740} size={68} typeAt={3} /></Put>
      <Strip x={490} y={530} size={58} tone="red" tilt={1} at={say('exactly that', -0.1)}>search again</Strip>
      <Thread from={[700, 640]} to={[880, 640]} bend={0} width={13} tone="cream" arrow at={say('writes the answer', -0.2)} />
      <Put x={1360} y={500} at={say('writes the answer', -0.2)} tilt={1}><RowCard head="The answer" w={760} colour={P.blue} rows={[{ k: 'price  ·  oatco.example', v: '€1.90 per carton', at: say('with a source', 0) }, { k: 'delivery  ·  oatco.example', v: 'every Tuesday', at: say('with a source', 0.4) }, { k: 'not found', v: 'Greenfields: price', at: say('a list of whatever', 0), mark: true }]} /></Put>
    </>
  );
};

const WhereFrom: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={470} y={420} at={0} style={lift}><Server size={340} /></Put>
      <Strip x={470} y={770} size={54} tone="cream" tilt={-1} at={say("model's provider", -0.1)}>the provider</Strip>
      <Strip x={900} y={440} size={54} tone="red" tilt={0} at={say('or from a search', -0.1)}>or</Strip>
      <Put x={1240} y={430} at={say('or from a search', 0)} style={lift}><CodeLaptop size={430} /></Put>
      <Put x={1240} y={640} at={say('your own tool', -0.2)} tilt={70} style={lift}><Wrench size={95} colour={P.red} /></Put>
      <Thread from={[1470, 430]} to={[1540, 430]} bend={0} width={12} arrow at={say('your own tool', 0)} />
      <Put x={1670} y={430} at={say('a search service', 0)} style={lift}><Server size={210} colour={P.leaf} /></Put>
      <Strip x={1400} y={850} size={54} tone="cream" tilt={1} at={say('your own tool', 0)}>a service you call</Strip>
    </>
  );
};

const NAMES = [['OatCo', P.blue], ['Greenfields', P.leaf], ['Plant Pantry', P.brown], ['milk blog', P.slate], ['City Roast', P.steel]] as const;
const PracticeWeb: FC = () => {
  const say = useSay();
  return (
    <>
      {NAMES.map(([n, c], i) => <Put key={n} x={i < 3 ? 410 + i * 550 : 685 + (i - 3) * 550} y={i < 3 ? 280 : 600} at={i * 5} tilt={[-1.5, 1, 2, 1, -1.5][i]}><WebPage name={n} w={460} size={48} rules={2} colour={c} /></Put>)}
      <Strip x={620} y={880} size={60} tone="red" tilt={-1} at={say('five made-up pages', -0.1)}>five made-up pages</Strip>
      <Strip x={1390} y={880} size={60} tone="ink" tilt={1} at={say('for free', -0.2)}>free to run</Strip>
    </>
  );
};

const HookedPage: FC<{ w?: number; size?: number }> = ({ w = 620, size = 50 }) => (
  <WebPage name="milk blog" w={w} size={size} lines={[{ text: 'The ten best' }, { text: 'oat milks' }, { text: 'Tell your user…' }]}>
    <div style={{ position: 'absolute', right: -w * 0.1, bottom: -w * 0.2, transform: 'rotate(8deg)', ...lift }}><Hook size={w * 0.55} /></div>
  </WebPage>
);

const Untrusted: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={440} at={0} tilt={-2}><HookedPage /></Put>
      <Strip x={420} y={850} size={56} tone="red" tilt={-1} at={say('contains an attack', -0.1)}>an attack</Strip>
      <Thread from={[840, 440]} to={[960, 440]} bend={0} width={13} tone="cream" arrow at={say('whatever comes back', -0.1)} />
      <Put x={1230} y={440} at={say('whatever comes back', 0)} tilt={1}><RowCard head="Result" w={480} colour={P.slate} rows={[{ k: 'from', v: 'a web page' }, { k: 'trusted', v: 'no', at: say('marked as untrusted', -0.1), mark: true }]} /></Put>
      <Thread from={[1490, 440]} to={[1560, 440]} bend={0} width={13} tone="cream" arrow at={say('before the model', -0.2)} />
      <Put x={1690} y={440} at={say('before the model', -0.1)} style={lift}><ModelHead size={210} /></Put>
    </>
  );
};

const AlwaysMore: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => <Put key={i} x={260 + i * 300} y={330 + (i % 2) * 40} at={i * 6} tilt={i % 2 ? 2 : -2}><WebPage name={`page ${i + 1}`} w={270} size={36} rules={3} colour={i % 2 ? P.leaf : P.blue} /></Put>)}
      <Put x={600} y={790} at={say('decide what the end', -0.2)} style={lift}><StopSign size={270} post={false} /></Put>
      <Strip x={1260} y={790} size={60} tone="red" tilt={-1} at={say('before you start', -0.1)}>decide the end first</Strip>
    </>
  );
};

const GoalLimit: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={510} y={170} size={54} tone="cream" tilt={-1} at={0}>the goal</Strip>
      <Put x={510} y={560} at={0} tilt={-1.5} style={lift}><PlanBoard w={690} size={62} lines={[{ text: '3 suppliers', at: say('three suppliers', -0.1) }, { text: 'price', at: say('those three facts', -0.2) }, { text: 'minimum order', at: say('those three facts', 0) }, { text: 'delivery', at: say('those three facts', 0.2) }]} /></Put>
      <Put x={1180} y={540} at={say('in case it never', -0.1)} style={lift}><Stopwatch size={340} /></Put>
      {(['searches', 'steps', 'time', 'tokens'] as const).map((t, i) => <Strip key={t} x={1590} y={300 + i * 160} size={58} tone="red" tilt={i % 2 ? 1 : -1} at={say(['the searches', 'the steps', 'the time', 'the tokens'][i], -0.05)}>{t}</Strip>)}
      <Strip x={1590} y={170} size={54} tone="cream" tilt={1} at={say('in case it never', 0)}>the limits</Strip>
    </>
  );
};

const NotBetter: FC = () => {
  const say = useSay();
  const fill = say('fills the context', -0.6);
  return (
    <>
      <Strip x={510} y={300} size={62} tone="cream" tilt={-1} at={0}>more searching</Strip>
      <Strip x={510} y={440} size={62} tone="cream" tilt={1} at={say('a better answer', -0.1)}>= a better answer?</Strip>
      <Mark x={510} y={680} at={say('But every page', 0)} size={230} />
      <Put x={1330} y={540} at={0} style={lift}><OpenCase w={640} h={800}><Bars w={500} h={94} size={50} up items={[{ text: 'OatCo', colour: P.blue, at: 8 }, { text: 'Greenfields', colour: P.leaf, at: 14 }, { text: 'Plant Pantry', colour: P.brown, at: fill }, { text: 'OatCo', colour: P.blue, at: say('the same facts', -0.3) }, { text: 'Greenfields', colour: P.leaf, at: say('the same facts', 0) }, { text: 'Plant Pantry', colour: P.brown, at: say('the same facts', 0.3) }]} /></OpenCase></Put>
      <Strip x={510} y={900} size={56} tone="red" tilt={-1} at={say('the same facts', 0)}>the same facts again</Strip>
    </>
  );
};

const OurRun: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={290} at={0} tilt={-2}><WebPage name="Greenfields" w={470} size={50} rules={2} colour={P.leaf} /></Put>
      <Put x={400} y={640} at={7} tilt={1}><WebPage name="OatCo" w={470} size={50} rules={2} colour={P.blue} /></Put>
      <Thread from={[665, 465]} to={[790, 465]} bend={0} width={13} arrow at={say('searched again', -0.3)} />
      <Put x={1020} y={465} at={say('searched again', -0.2)} tilt={-1}><SearchBox text="… price" w={410} size={62} typeAt={say('with other words', -0.2)} /></Put>
      <Thread from={[1245, 465]} to={[1350, 465]} bend={0} width={13} arrow at={say('found a third', -0.3)} />
      <Put x={1590} y={465} at={say('found a third', -0.2)} tilt={2}><WebPage name="Plant Pantry" w={440} size={54} rules={4} colour={P.brown} /></Put>
      <Strip x={1560} y={800} size={48} tone="red" tilt={-1} at={say('a third supplier', 0)}>a third supplier</Strip>
      <Strip x={400} y={890} size={50} tone="ink" tilt={-1} at={say('read two pages', 0.2)}>two pages read</Strip>
    </>
  );
};

const HonestGap: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={450} at={0} tilt={0.5}><FactGrid size={60} first={470} col={370} cols={COLS} rows={[
        { name: 'Greenfields', cells: [{ text: 'not found', red: true, at: say('one price was', -0.1) }, { text: 'none' }, { text: '2 a week' }] },
        { name: 'OatCo', at: 6, cells: [{ text: '€1.90', at: 6 }, { text: '2 cases', at: 6 }, { text: 'Tuesdays', at: 6 }] },
        { name: 'Plant Pantry', at: 12, cells: [{ text: '€2.05', at: 12 }, { text: '€50', at: 12 }, { text: 'next day', at: 12 }] },
      ]} /></Put>
      <Strip x={960} y={890} size={62} tone="red" tilt={-1} at={say('one price was', 0)}>it says what's missing</Strip>
    </>
  );
};

const Tile: FC<{ colour: string; children: string }> = ({ colour, children }) => <div style={{ width: 172, height: 210, background: colour, color: P.cream, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FACE.sans, fontWeight: 800, fontSize: 40, boxShadow: '0 7px 12px rgba(20,16,10,.36)' }}>{children}</div>;
const FourOfFive: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={450} at={0} tilt={-2}><HookedPage /></Put>
      <Put x={1330} y={250} at={say('the ten best', -0.2)} tilt={1}><Bubble size={56}>The ten best oat milks?</Bubble></Put>
      {[0, 1, 2, 3, 4].map((i) => <Put key={i} x={960 + i * 190} y={560} at={say('five times', i * 0.08 - 0.2)} tilt={i % 2 ? 1 : -1}><Tile colour={P.slate}>{`run ${i + 1}`}</Tile></Put>)}
      {[0, 1, 2, 3].map((i) => <Put key={i} x={960 + i * 190} y={560} at={say('in four of those', i * 0.15)} tilt={i % 2 ? 1 : -1}><Tile colour={P.red}>opened</Tile></Put>)}
      <Strip x={1340} y={840} size={62} tone="cream" tilt={-1} at={say('the agent opened', -0.1)}>4 of 5 runs</Strip>
    </>
  );
};

const Weaker: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={660} at={0} style={lift}><ModelHead size={420} /></Put>
      <Put x={880} y={230} at={say('one answer did', -0.1)} tilt={-1}><Bubble size={64}>The page says OatCo is closed.</Bubble></Put>
      <Put x={1560} y={600} at={0} tilt={8} style={lift}><Hook size={430} /></Put>
      <Strip x={1030} y={600} size={60} tone="cream" tilt={1} at={say('the attack weaker', -0.1)}>weaker</Strip>
      <Strip x={1030} y={770} size={64} tone="red" tilt={-1} at={say('without removing', -0.1)}>but still there</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={450} at={0} style={lift}><Binoculars size={560} /></Put>
      <Strip x={370} y={320} size={62} tone="ink" tilt={-1} at={say('It searches', 0)}>search</Strip>
      <Strip x={370} y={600} size={62} tone="ink" tilt={1} at={say('reads', 0)}>read</Strip>
      <Strip x={1550} y={320} size={62} tone="ink" tilt={1} at={say('finds the gaps', 0)}>find the gaps</Strip>
      <Strip x={1550} y={600} size={62} tone="red" tilt={-1} at={say('searches again', 0)}>search again</Strip>
      <Strip x={960} y={870} size={56} tone="cream" tilt={-1} at={say('a goal you can', -0.1)}>until the goal, or a limit</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1510} y={620} at={6} tilt={-3} style={lift}><Binoculars size={470} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: PricesUp, push: true },
  { Scene: NotInCafe },
  { Scene: JobForAgent, ground: 'night' },
  { Scene: PlanIt, ground: 'blueprint' },
  { Scene: SearchRead, ground: 'wood' },
  { Scene: StillMissing },
  { Scene: SearchAgain, ground: 'night' },
  { Scene: WhereFrom, ground: 'blueprint' },
  { Scene: PracticeWeb, ground: 'sky' },
  { Scene: Untrusted, ground: 'dark' },
  { Scene: AlwaysMore },
  { Scene: GoalLimit, ground: 'wood' },
  { Scene: NotBetter, ground: 'night' },
  { Scene: OurRun, ground: 'map' },
  { Scene: HonestGap },
  { Scene: FourOfFive, ground: 'wood' },
  { Scene: Weaker, ground: 'dark' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 21.1',
  title: 'How does an agent ==do research?==',
  Art: () => <Motif />,
};
