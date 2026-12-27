// AI Agents 17.5, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The traffic light is the motif: red stops a change that made something worse. Green dot = a trial that passed, red dot = one that failed.
import type { FC } from 'react';
import {
  Barrier, Bubble, CafeSet, CardBox, CoinStack, CroissantTray, Cup, Dots, EndCard, Entry, HITS, lift, LoopArrow, Magnifier, Mark, Memo, Missing, ModelHead, OrderPad, P, PlanBoard, Put,
  RowCard, Scone, ScoreCard, Shop, Staff, StepCard, Strip, Target, TerminalWindow, Thread, TrafficLight, useScene, useSay,
  type Dot, type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={575} tilt={2} style={lift}><TrafficLight size={820} /></Put>;

const OneSentence: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={600} y={620} at={0} tilt={-1.5}><RowCard head="Instructions" w={500} colour={P.green} rows={[{ k: '1' }, { k: '2', mark: true }, { k: '3' }]} /></Put>
      <Put x={1210} y={790} at={say('all twenty cases', -0.1)} style={lift}><CardBox size={360} label="20 cases" /></Put>
      <Put x={1610} y={790} at={say('real assistant', -0.1)} style={lift}><ModelHead size={320} /></Put>
      <Strip x={1450} y={350} size={64} tone="red" tilt={1} at={say('three times', -0.1)}>3 times each</Strip>
    </>
  );
};

const Record: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={480} at={0} style={lift}><LoopArrow size={330} spin={1.2} /></Put>
      <Strip x={400} y={770} size={62} tone="cream" tilt={-1} at={5}>every trial</Strip>
      <Put x={1200} y={510} at={say('keeps a record', -0.2)} tilt={1} style={lift}><PlanBoard w={820} size={66} lines={[['the replies', 'the replies'], ['the tool calls', 'tool calls'], ['the orders', 'the orders'], ['the number of steps', 'number of steps']].map(([text, p]) => ({ text, at: say(p, -0.2), tickAt: say(p, 0.2) }))} /></Put>
    </>
  );
};

const Reset: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={450} at={0} style={lift}><LoopArrow size={330} spin={-1.5} /></Put>
      <Strip x={340} y={740} size={76} tone="red" tilt={-1} at={say('resets the', -0.1)}>reset</Strip>
      <Put x={950} y={450} at={say('the stock is', -0.1)} style={lift}><CroissantTray w={640} count={12} /></Put>
      <Strip x={950} y={740} size={56} tone="ink" tilt={1} at={say('the same each', -0.1)}>the same stock</Strip>
      <Put x={1550} y={450} at={say('there are no', -0.1)} tilt={2} style={lift}><OrderPad w={350} /></Put>
      <Strip x={1550} y={740} size={56} tone="ink" tilt={-1} at={say('no orders', 0)}>no orders</Strip>
    </>
  );
};

const Interfere: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={460} y={220} size={62} tone="cream" tilt={-1} at={0}>trial 1</Strip>
      <Put x={460} y={450} at={0} style={lift}><CroissantTray w={620} count={12} /></Put>
      <Thread from={[800, 450]} to={[1090, 450]} bend={0.15} width={16} arrow at={say('would leave', -0.1)} />
      <Strip x={1430} y={220} size={62} tone="cream" tilt={1} at={say('fewer for the', -0.2)}>trial 2</Strip>
      <Put x={1430} y={450} at={say('fewer for the', -0.1)} style={lift}><CroissantTray w={620} count={4} /></Put>
      <Strip x={1430} y={680} size={56} tone="red" tilt={-1} at={say('fewer for the', 0.3)}>fewer left</Strip>
      <Strip x={940} y={890} size={56} tone="cream" tilt={1} at={say('order of the cases', -0.2)}>the order of cases matters</Strip>
    </>
  );
};

const PlayCustomer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={430} y={300} at={say("the customer's messages", -0.3)} tilt={-1}><Bubble size={50}>Two lattes, please.</Bubble></Put>
      <Put x={430} y={600} at={say('one after', -0.1)} tilt={1}><Bubble size={50}>Yes, one croissant.</Bubble></Put>
      <Thread from={[740, 300]} to={[870, 400]} bend={0} width={14} arrow at={say("the customer's messages", 0.2)} />
      <Thread from={[740, 600]} to={[870, 500]} bend={0} width={14} arrow at={say('one after', 0.2)} />
      <Put x={1040} y={450} at={0} style={lift}><ModelHead size={300} /></Put>
      <Put x={1540} y={480} at={say('it reads what', -0.4)} tilt={2} style={lift}><OrderPad w={430} lines={[{ text: '2 × latte' }, { text: '1 × croissant' }]} /></Put>
      <Put x={1650} y={650} at={say('it reads what', 0)} style={lift}><Magnifier size={290} colour={P.stone} /></Put>
      <Strip x={1490} y={890} size={56} tone="cream" tilt={-1} at={say('in the shop', -0.2)}>what happened</Strip>
    </>
  );
};

const Grader: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={430} at={0} tilt={-2} style={lift}><OrderPad w={400} lines={[{ text: '2 × latte' }]} /></Put>
      <Strip x={360} y={790} size={54} tone="ink" tilt={-1} at={4}>happened</Strip>
      <Put x={870} y={430} at={say('the case expects', -0.2)} tilt={2} style={lift}><OrderPad w={400} lines={[{ text: '2 × latte' }]} /></Put>
      <Strip x={870} y={790} size={54} tone="ink" tilt={1} at={say('the case expects', 0)}>expected</Strip>
      {([['1. orders', 'the orders first', 'red'], ['2. tool calls', 'rules for tool', 'ink'], ['3. the reply', 'the reply', 'ink']] as const).map(([t, p, c], i) => <Strip key={t} x={1490} y={270 + i * 190} size={66} tone={c} tilt={i % 2 ? 1 : -1} at={say(p, -0.1)}>{t}</Strip>)}
    </>
  );
};

const EmptyList: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={450} at={0} tilt={-1}><Memo w={720} size={52} colour={P.red} lines={[{ text: 'What went wrong:' }, { text: 'called place_order', at: say('the things that', 0), mark: true }]} /></Put>
      <Mark x={500} y={750} size={190} at={say('went wrong', 0.1)} />
      <Put x={1400} y={450} at={say('the list is', -0.2)} tilt={1}><Memo w={720} size={52} colour={P.green} lines={[{ text: 'What went wrong:' }, { text: '(empty)' }]} /></Put>
      <Mark x={1400} y={750} ok size={210} at={say('the trial passed', 0)} />
    </>
  );
};

const AnError: FC = () => {
  const say = useSay();
  const { frame } = useScene();
  const row = (t: string, n: string, i: number) => <div key={t} style={{ opacity: frame >= say('a line for', i * 0.25 - 0.2) ? 1 : 0, color: n === '3/3' ? P.cream : P.marker }}>{t.padEnd(18)}{n}</div>;
  return (
    <>
      <Put x={680} y={500} at={0}><TerminalWindow w={1060} h={600} title="python -m cafe.run_eval" size={54}>{[['three-teas', '3/3'], ['one-flat-white', '3/3'], ['greeting-only', '3/3'], ['short-hand-order', '2/3']].map(([t, n], i) => row(t, n, i))}{frame >= say('ends with an', -0.1) && <div style={{ color: '#e5747a' }}>exit code 1</div>}</TerminalWindow></Put>
      <Put x={1520} y={510} at={4} style={lift}><TrafficLight size={760} lit="off" then="red" at={say('ends with an', 0)} /></Put>
    </>
  );
};

const StopChange: FC = () => {
  const say = useSay();
  return (
    <>
      <Thread from={[180, 760]} to={[1740, 760]} bend={0} tone="ink" width={12} at={0} dur={20} />
      <Put x={360} y={590} at={say('a workflow', -0.1)} tilt={-2}><StepCard name="a change" w={330} h={260} size={48} colour={P.blue}><div style={{ width: 200, height: 70, background: P.marker }} /></StepCard></Put>
      <Put x={860} y={440} at={3} style={lift}><TrafficLight size={600} lit="off" then="red" at={say('stop a bad', -0.1)} /></Put>
      <Put x={1140} y={680} at={say('stop a bad', -0.1)} style={lift}><Barrier size={300} /></Put>
      <Put x={1560} y={560} at={6} style={lift}><Shop size={400} sign="Café" /></Put>
      <Strip x={960} y={900} size={58} tone="red" tilt={-1} at={say('stop a bad', 0.2)}>a bad change stops here</Strip>
    </>
  );
};

/** All twenty cases of the lesson's run, in its order. */
const RUN: number[] = [0, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 3, 3, 3, 3, 3, 3];
const OurRun: FC = () => {
  const say = useSay();
  const dots = (n: number): Dot[] => (n === 3 ? [1, 1, 1] : n === 2 ? [1, 0, 1] : [0, 0, 0]);
  return (
    <>
      {RUN.map((n, i) => (
        <Put key={i} x={270 + (i % 4) * 280} y={230 + Math.floor(i / 4) * 150} at={i} enter="fade">
          <div style={{ padding: 14, background: P.cream, boxShadow: '0 6px 10px rgba(30,22,14,.32)' }}><Dots size={62} gap={0.2} marks={dots(n)} /></div>
        </Put>
      ))}
      <Strip x={1560} y={260} size={56} tone="cream" tilt={-1} at={say('about seven', -0.1)}>7 minutes</Strip>
      <Put x={1560} y={500} at={say('Seventeen of', -0.1)} tilt={2}><ScoreCard w={440} size={170} value="17" label="of 20 cases" colour={P.green} /></Put>
      <Strip x={1560} y={780} size={60} tone="red" tilt={-1} at={say("three didn't", -0.1)}>3 didn't pass</Strip>
    </>
  );
};

const Wobble: FC = () => {
  const say = useSay();
  return (
    <>
      {(['follow-up', 'shorthand'] as const).map((t, r) => (
        <div key={t}>
          <Put x={400} y={340 + r * 260} at={r * 6}><Entry w={480} h={150} size={62}>{t}</Entry></Put>
          <Put x={960} y={340 + r * 260} at={r * 6} enter="fade"><Dots size={140} gap={0.3} marks={r ? [1, 0, 1] : [1, 1, 0]} at={say('worked twice', r * 0.3 - 0.2)} step={9} /></Put>
        </div>
      ))}
      <Put x={1530} y={460} at={say('nothing ordered', -0.2)} tilt={3} style={lift}><OrderPad w={370} /></Put>
      <Strip x={960} y={880} size={66} tone="red" tilt={-1} at={say('A single run', 0)}>one run could miss it</Strip>
    </>
  );
};

const PassHat: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={500} at={0} style={lift}><Target size={560} darts={HITS.map((h, i) => ({ ...h, at: say('all three tries', i * 0.25 - 0.3) }))} /></Put>
      <Strip x={500} y={880} size={62} tone="cream" tilt={-1} at={say('all three tries', 0)}>all three tries</Strip>
      <Put x={1370} y={480} at={say('eighty-five', -0.2)} tilt={2}><ScoreCard w={700} size={280} value="85%" label="pass^3" colour={P.red} tone={P.redInk} /></Put>
    </>
  );
};

const SoldOut: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={420} y={190} size={56} tone="cream" tilt={-1} at={0}>the third case</Strip>
      <Put x={1560} y={210} at={0} enter="fade"><Dots size={110} marks={[0, 0, 0]} at={say('failed every', -0.1)} step={6} /></Put>
      <Put x={310} y={520} at={say('wanted lattes', -0.1)} style={lift}><Cup size={270} /></Put>
      <Put x={620} y={520} at={say('wanted lattes', 0.2)} style={lift}><Cup size={270} /></Put>
      <Put x={1040} y={540} at={say('and a scone', -0.1)} outAt={say('was sold out', 0)} style={lift}><Scone size={340} /></Put>
      <Put x={1040} y={540} at={say('was sold out', 0)} enter="fade" style={lift}><Scone size={340} gone /></Put>
      <Strip x={1040} y={730} size={56} tone="red" tilt={1} at={say('was sold out', 0)}>sold out</Strip>
      <Put x={1560} y={800} at={say('the assistant asked', -0.2)} style={lift}><ModelHead size={280} /></Put>
      <Put x={1500} y={490} at={say('the assistant asked', 0)} tilt={-1}><Bubble size={50} side="right">What instead?</Bubble></Put>
    </>
  );
};

const WrongOrPolite: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={420} at={0}><Missing w={400} h={320} size={60} colour={P.slate}>2 lattes</Missing></Put>
      <Strip x={360} y={690} size={52} tone="ink" tilt={-1} at={say('never ordered', 0)}>never ordered</Strip>
      <Strip x={960} y={330} size={100} tone="red" tilt={-2} at={say('calls that wrong', -0.1)}>wrong?</Strip>
      <Strip x={960} y={560} size={100} tone="green" tilt={2} at={say('is polite', -0.2)}>polite?</Strip>
      <Put x={1560} y={490} at={say('the café has', -0.1)} style={lift}><Staff size={410} /></Put>
      <Strip x={1490} y={850} size={54} tone="ink" tilt={1} at={say('to decide', -0.1)}>the café decides</Strip>
    </>
  );
};

const ReadFailures: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={170} size={66} tone="red" tilt={-1} at={0}>read every failure</Strip>
      <Put x={380} y={510} at={say('The agent may', -0.1)} tilt={-2}><StepCard name="agent?" w={420} h={440} size={62} colour={P.blue}><ModelHead size={230} /></StepCard></Put>
      <Put x={960} y={510} at={say('may the case', -0.1)} tilt={1}><StepCard name="case?" w={420} h={440} size={62} colour={P.marker}><CardBox size={270} /></StepCard></Put>
      <Put x={1540} y={510} at={say('the check may', -0.1)} tilt={-1}><StepCard name="check?" w={420} h={440} size={62} colour={P.red}><Magnifier size={230} /></StepCard></Put>
      <Strip x={1540} y={850} size={54} tone="cream" tilt={1} at={say('too strict', -0.1)}>too strict?</Strip>
    </>
  );
};

const OneThing: FC = () => {
  const say = useSay();
  const cols: [string, number, (Dot[])[], string][] = [['before', 700, [[1, 0, 1], [1, 1, 1], [1, 1, 1]], 'one thing'], ['after', 1370, [[1, 1, 1], [1, 1, 1], [1, 0, 0]], 'the whole set']];
  return (
    <>
      {cols.map(([t, x, rows, p], c) => (
        <div key={t}>
          <Strip x={x} y={190} size={62} tone="cream" tilt={c ? 1 : -1} at={c ? say(p, -0.1) : 0}>{t}</Strip>
          {rows.map((m, i) => <Put key={i} x={x} y={360 + i * 180} at={c ? say(p, i * 0.15) : 0} enter="fade"><Dots size={120} gap={0.3} marks={m} at={c ? say(p, i * 0.15) : -1} /></Put>)}
        </div>
      ))}
      {[1, 2, 3].map((n, i) => <Put key={n} x={300} y={360 + i * 180} at={0}><Entry w={250} h={110} size={48}>{`case ${n}`}</Entry></Put>)}
      <Mark x={1690} y={360} ok size={130} at={say('in both directions', -0.4)} />
      <Mark x={1690} y={720} size={130} at={say('in both directions', 0)} />
      <Strip x={1030} y={920} size={60} tone="red" tilt={-1} at={say('in both directions', 0.2)}>better and worse</Strip>
    </>
  );
};

const NotAlways: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={530} at={0} style={lift}><CoinStack count={14} w={300} step={34} /></Put>
      <Put x={1260} y={330} at={say('well over', -0.1)} tilt={1.5}><ScoreCard w={820} size={165} value="over 100" label="requests for one full run" colour={P.marker} /></Put>
      <Strip x={1250} y={650} size={58} tone="red" tilt={-1} at={say('something changes', -0.2)}>when something changes</Strip>
      <Strip x={1260} y={820} size={56} tone="cream" tilt={1} at={say('all the time', -0.2)}>not all the time</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={520} at={0} style={lift}><TrafficLight size={800} lit="off" then="green" at={say('every failure', 0.3)} /></Put>
      <Strip x={420} y={350} size={62} tone="ink" tilt={-1} at={say('Run the command', 0)}>1. run it</Strip>
      <Strip x={1500} y={350} size={52} tone="ink" tilt={1} at={say('which cases', -0.1)}>2. what changed</Strip>
      <Strip x={1500} y={640} size={52} tone="red" tilt={-1} at={say('read every', -0.1)}>3. read failures</Strip>
      <Put x={420} y={640} at={say('Run the command', 0.5)} style={lift}><CardBox size={330} /></Put>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1580} y={600} at={6} tilt={2} style={lift}><TrafficLight size={680} lit="green" /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: OneSentence, push: true },
  { Scene: Record, ground: 'blueprint' },
  { Scene: Reset },
  { Scene: Interfere, ground: 'night' },
  { Scene: PlayCustomer, ground: 'wood' },
  { Scene: Grader },
  { Scene: EmptyList, ground: 'blueprint' },
  { Scene: AnError, ground: 'dark' },
  { Scene: StopChange, ground: 'map' },
  { Scene: OurRun, ground: 'wood' },
  { Scene: Wobble },
  { Scene: PassHat, ground: 'night' },
  { Scene: SoldOut, ground: 'wood' },
  { Scene: WrongOrPolite },
  { Scene: ReadFailures, ground: 'blueprint' },
  { Scene: OneThing, ground: 'night' },
  { Scene: NotAlways, ground: 'dark' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 17.5',
  title: 'Did that change ==make your agent worse?==',
  Art: () => <Motif />,
};
