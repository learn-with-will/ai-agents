// AI Agents 18.3, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The heart monitor is the motif: a few numbers watched over all runs. Receipts = traces (18.1).
import type { FC } from 'react';
import {
  Bubble, CafeSet, Clock, CoinStack, Cup, DaySheet, Dots, EndCard, FileBlock, Guest, HeartMonitor, IndexDrawer, Lock, Magnifier, Mark, Memo, Missing, ModelHead, NoteFolder, OrderPad, P, PlanBoard, Put, Receipt, RowCard, SpecialsBoard, Staff, StepCard, StopSign, Stopwatch, Strip, Tag, TestTube, Thread, Till, Wrench, lift, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1490} y={600} tilt={2} style={lift}><HeartMonitor size={600} /></Put>;

const Quiet: FC = () => {
  const say = useSay();
  const tones = [P.slate, P.red, P.blue, P.brown, P.green];
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={360} y={740} at={0} style={lift}><ModelHead size={330} /></Put>
      {tones.map((c, i) => <Put key={c} x={760 + i * 235} y={800} at={say('few hundred', i * 0.15 - 0.4)} style={lift}><Guest size={260} colour={c} /></Put>)}
      <Strip x={1450} y={330} size={62} tone="ink" tilt={-1} at={say('customers a day', -0.1)}>hundreds a day</Strip>
      <Strip x={1450} y={500} size={62} tone="red" tilt={1} at={say('never lead to', -0.1)}>few complain</Strip>
    </>
  );
};

const TheyLeave: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2].map((i) => <Put key={i} x={480} y={240 + i * 190} at={say('please ask', i * 0.35 - 0.3)} tilt={i % 2 ? 1 : -1}><Bubble size={52}>Please ask the staff.</Bubble></Put>)}
      <Put x={1080} y={460} at={0} outAt={say('just leaves', 0)} style={lift}><Guest size={360} /></Put>
      <Put x={1080} y={460} at={say('just leaves', 0.1)} enter="fade"><Missing w={330} h={390} size={56}>gone</Missing></Put>
      <Put x={1570} y={460} at={say('one more step', -0.3)} tilt={2} style={lift}><Receipt w={360} size={44} head="Bill" lines={[{ colour: P.slate }, { colour: P.slate }, { colour: P.slate }, { colour: P.red, at: say('one more step', 0.1) }]} /></Put>
      <Strip x={1500} y={850} size={56} tone="red" tilt={-1} at={say('on the bill', -0.1)}>one more step</Strip>
    </>
  );
};

const Unfinished: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={330} at={0} enter="fade"><Dots size={150} gap={0.25} marks={[1, 1, 0, 1, 1, 1, 0]} at={3} step={4} /></Put>
      <Strip x={960} y={570} size={78} tone="red" tilt={-1} at={say("weren't finished", -0.1)}>not finished</Strip>
      {[700, 960, 1220].map((x, i) => <Put key={x} x={x} y={830} at={say('more customers', i * 0.2 - 0.1)} style={lift}><Guest size={230} colour={[P.slate, P.brown, P.blue][i]} /></Put>)}
    </>
  );
};

const Detours: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={480} y={210} size={58} tone="cream" tilt={-1} at={0}>requests per task</Strip>
      <Put x={220} y={600} at={2} style={lift}><ModelHead size={190} /></Put>
      <Put x={860} y={600} at={4} style={lift}><OrderPad w={210} /></Put>
      <Thread from={[340, 600]} to={[470, 380]} bend={0.3} width={11} at={say('the agent is taking', -0.4)} dur={8} />
      <Thread from={[470, 380]} to={[560, 780]} bend={-0.3} width={11} at={say('the agent is taking', -0.1)} dur={8} />
      <Thread from={[560, 780]} to={[735, 610]} bend={-0.4} width={11} arrow at={say('the agent is taking', 0.2)} dur={8} />
      <Strip x={540} y={910} size={56} tone="red" tilt={1} at={say('detours', -0.1)}>detours</Strip>
      <Strip x={1420} y={210} size={58} tone="cream" tilt={1} at={say('the tokens per', -0.1)}>tokens per task</Strip>
      {[3, 7, 13].map((n, i) => <Put key={n} x={1180 + i * 230} y={760 - n * 14} at={say('your costs go', i * 0.25 - 0.3)} style={lift}><CoinStack count={n} w={180} step={28} /></Put>)}
      <Strip x={1420} y={910} size={56} tone="red" tilt={-1} at={say('your costs go', 0.2)}>costs</Strip>
    </>
  );
};

const SlowFailed: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={440} at={0} style={lift}><Stopwatch size={390} /></Put>
      <Strip x={560} y={840} size={66} tone="cream" tilt={-1} at={say('wait too long', -0.2)}>slowest tasks</Strip>
      <Put x={1360} y={420} at={say('failed tool calls', -0.1)} tilt={10} style={lift}><Wrench size={220} /></Put>
      <Mark x={1560} y={320} size={190} at={say('is broken', -0.1)} />
      <Strip x={1360} y={840} size={66} tone="red" tilt={1} at={say('failed tool calls', 0)}>failed tool calls</Strip>
    </>
  );
};

const FromTraces: FC = () => {
  const say = useSay();
  const lines = [P.slate, P.blue, P.leaf, P.blue].map((colour, i) => ({ colour, indent: i ? 1 : 0 }));
  return (
    <>
      {[270, 520, 770].map((x, i) => <Put key={x} x={x} y={430 + (i % 2) * 50} at={i * 4} tilt={i * 3 - 3} style={lift}><Receipt w={270} size={36} lines={lines} /></Put>)}
      <Strip x={520} y={840} size={58} tone="cream" tilt={-1} at={say('traces you already', -0.1)}>traces you have</Strip>
      <Thread from={[935, 460]} to={[1110, 460]} bend={0} width={14} arrow at={say('five numbers', -0.3)} />
      <Put x={1470} y={460} at={say('five numbers', -0.1)} style={lift}><HeartMonitor size={600} /></Put>
      <Strip x={1470} y={840} size={58} tone="red" tilt={1} at={say('five numbers', 0.3)}>5 numbers</Strip>
    </>
  );
};

const FiveCustomers: FC = () => {
  const say = useSay();
  const tones = [P.slate, P.red, P.blue, P.brown, P.green];
  return (
    <>
      {tones.map((c, i) => <Put key={c} x={240 + i * 225} y={420} at={i * 5} style={lift}><Guest size={225} colour={c} /></Put>)}
      <Strip x={690} y={690} size={60} tone="ink" tilt={-1} at={say('five customers', 0)}>5 customers</Strip>
      <Put x={1560} y={510} at={say('only three steps', -0.2)} style={lift}><StopSign size={360} label="3 STEPS" /></Put>
    </>
  );
};

const TwoOfFive: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={720} y={400} at={0} enter="fade"><Dots size={180} gap={0.3} marks={[0, 1, 0, 1, 1]} at={2} step={5} /></Put>
      <Strip x={720} y={680} size={70} tone="red" tilt={-1} at={say("didn't finish", -0.1)}>2 of 5 not finished</Strip>
      <Put x={1560} y={440} at={say('where to look', -0.2)} style={lift}><Magnifier size={340} colour={P.stone} /></Put>
      <Strip x={1530} y={800} size={60} tone="cream" tilt={1} at={say('where to look', 0)}>look here</Strip>
    </>
  );
};

const ThreeSteps: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={430} at={0} tilt={-1.5}><StepCard name="1. menu" w={360} h={410} size={52} colour={P.leaf}><SpecialsBoard size={200} /></StepCard></Put>
      <Put x={750} y={430} at={say('check the stock', -0.2)} tilt={1}><StepCard name="2. stock" w={360} h={410} size={52} colour={P.leaf}><Cup size={210} /></StepCard></Put>
      <Put x={1170} y={430} at={say('place the order', -0.2)} tilt={-1}><StepCard name="3. order" w={360} h={410} size={52} colour={P.leaf}><OrderPad w={210} /></StepCard></Put>
      <Put x={1590} y={510} at={say('place the order', 0.4)} style={lift}><StopSign size={310} /></Put>
      <Strip x={750} y={820} size={60} tone="cream" tilt={-1} at={say('its three steps', 0)}>three steps used up</Strip>
    </>
  );
};

const NoStep: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={210} at={0}><Missing w={720} h={170} size={60}>no step for the reply</Missing></Put>
      <Put x={420} y={590} at={say('in the till', -0.4)} style={lift}><Till size={410} /></Put>
      <Mark x={690} y={470} ok size={150} at={say('in the till', 0)} />
      <Put x={1520} y={730} at={say('the customer was', -0.2)} style={lift}><Guest size={340} /></Put>
      <Put x={1310} y={430} at={say('a member of staff', -0.3)} tilt={-1}><Bubble size={52} side="right">Please ask the staff.</Bubble></Put>
      <Strip x={420} y={900} size={54} tone="cream" tilt={-1} at={say('in the till', 0.2)}>ordered</Strip>
    </>
  );
};

const ReadSome: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={480} at={0} style={lift}><HeartMonitor size={440} /></Put>
      <Strip x={400} y={800} size={54} tone="ink" tilt={-1} at={say('has become rude', -0.1)}>rude? can't tell</Strip>
      <Put x={920} y={480} at={say('somebody has to', -0.1)} style={lift}><Staff size={400} /></Put>
      <Put x={1430} y={250} at={say('at random', -0.4)} tilt={-2}><Bubble size={44}>Two teas, please.</Bubble></Put>
      <Put x={1470} y={480} at={say('at random', 0)} tilt={1}><Bubble size={44}>Is it nut-free?</Bubble></Put>
      <Strip x={1450} y={640} size={48} tone="ink" tilt={-1} at={say('at random', 0.2)}>a few at random</Strip>
      <Strip x={1430} y={810} size={48} tone="red" tilt={1} at={say('every one that', -0.1)}>+ every unfinished</Strip>
    </>
  );
};

const NotCorrect: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={430} at={0} tilt={-1.5}><PlanBoard w={740} size={76} lines={[{ text: 'finished', tickAt: say('a finished task', 0.2) }, { text: 'correct', at: say('a correct one', -0.1) }]} /></Put>
      <Mark x={790} y={522} size={110} at={say('confident wrong', 0)} />
      <Strip x={560} y={840} size={60} tone="red" tilt={1} at={say('confident wrong', 0)}>confident and wrong</Strip>
      <Put x={1460} y={450} at={say('still need your', -0.1)} tilt={8} style={lift}><TestTube size={560} /></Put>
      <Strip x={1460} y={860} size={60} tone="cream" tilt={-1} at={say('your evals', 0)}>evals</Strip>
    </>
  );
};

const Store: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={460} at={0} style={lift}><IndexDrawer w={700} label="numbers" /></Put>
      <Strip x={560} y={800} size={62} tone="cream" tilt={-1} at={say('for every run', -0.1)}>for every run</Strip>
      <Put x={1430} y={460} at={say('the texts only', -0.2)} style={lift}><NoteFolder size={430} label="texts" /></Put>
      <Strip x={1430} y={800} size={62} tone="red" tilt={1} at={say('for a sample', -0.1)}>only a sample</Strip>
    </>
  );
};

const DeleteThem: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={430} at={0} tilt={-2}><DaySheet day="delete on" w={360} colour={P.red}><Clock size={210} spin={0} /></DaySheet></Put>
      <Put x={880} y={420} at={say('only a few people', -0.2)} style={lift}><Lock size={270} colour={P.red} /></Put>
      <Strip x={880} y={800} size={54} tone="ink" tilt={1} at={say('see them', -0.1)}>few people</Strip>
      <Put x={1430} y={430} at={say("task's ID", -0.8)} tilt={1}><Memo w={620} size={56} colour={P.blue} lines={[{ text: 'task ID:' }, { text: 'customer name', strikeAt: say("task's ID", 0) }, { text: 'order-0001', at: say("task's ID", 0.4), mark: true }]} /></Put>
      <Strip x={1430} y={800} size={54} tone="ink" tilt={-1} at={say("task's ID", 0.2)}>no names here</Strip>
      <Strip x={340} y={800} size={54} tone="ink" tilt={-1} at={say('a time that', -0.1)}>set a time</Strip>
    </>
  );
};

const Alerts: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={170} size={62} tone="cream" tilt={-1} at={0}>alerts</Strip>
      <Put x={440} y={480} at={say('One unfinished', -0.1)} enter="fade"><Dots size={220} marks={[0]} /></Put>
      <Strip x={440} y={830} size={62} tone="cream" tilt={-1} at={say("isn't news", -0.1)}>not news</Strip>
      <Put x={1160} y={630} at={say('twice as many', -0.3)}><FileBlock w={200} h={230} colour={P.steel} /></Put>
      <Put x={1470} y={515} at={say('twice as many', 0)}><FileBlock w={200} h={460} colour={P.red} /></Put>
      <Strip x={1160} y={830} size={54} tone="cream" tilt={1} at={say('as usual', -0.1)}>usual</Strip>
      <Strip x={1500} y={830} size={54} tone="red" tilt={-1} at={say('within an hour', -0.1)}>this hour</Strip>
    </>
  );
};

const Rates: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={430} at={0} style={lift}><HeartMonitor size={440} colour={P.stone} /></Put>
      <Strip x={400} y={750} size={54} tone="ink" tilt={-1} at={say('last week', -0.1)}>last week</Strip>
      <Put x={960} y={430} at={say('compare them', -0.2)} style={lift}><HeartMonitor size={440} /></Put>
      <Strip x={960} y={750} size={54} tone="red" tilt={1} at={say('compare them', 0.1)}>today</Strip>
      <Put x={1540} y={450} at={say('somebody who can', -0.2)} style={lift}><Staff size={380} /></Put>
      <Strip x={1540} y={750} size={54} tone="ink" tilt={-1} at={say('can act', -0.1)}>can act</Strip>
    </>
  );
};

const YourChange: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={440} at={0} tilt={-1.5}><RowCard head="Instructions" w={640} colour={P.green} rows={[{ k: '1' }, { k: '2', mark: true }, { k: '3' }]} /></Put>
      <Strip x={520} y={870} size={58} tone="red" tilt={-1} at={say('that you made', -0.2)}>your own change</Strip>
      <Put x={1350} y={430} at={say('record the', -0.2)} tilt={2} style={lift}><Receipt w={440} size={46} lines={[{ text: 'the task' }, { colour: P.blue, indent: 1 }, { colour: P.leaf, indent: 1 }, { colour: P.blue, indent: 1 }]} /></Put>
      <Put x={1560} y={680} at={say('version with', -0.1)} tilt={-5} style={lift}><Tag size={340} text="version" /></Put>
      <Strip x={1350} y={900} size={54} tone="cream" tilt={1} at={say('every task', -0.1)}>on every task</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={460} at={0} style={lift}><HeartMonitor size={680} /></Put>
      <Strip x={330} y={400} size={56} tone="red" tilt={-1} at={say('a few numbers', -0.1)}>the numbers</Strip>
      <Strip x={1580} y={400} size={56} tone="ink" tilt={1} at={say('read some of', -0.1)}>some chats</Strip>
      <Strip x={960} y={870} size={56} tone="ink" tilt={-1} at={say('over all the runs', -0.1)}>over all runs</Strip>
      <Put x={1580} y={650} at={say('read some of', 0.2)} style={lift}><Staff size={250} /></Put>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1530} y={660} at={6} tilt={2} style={lift}><HeartMonitor size={480} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Quiet, push: true },
  { Scene: TheyLeave, ground: 'night' },
  { Scene: Unfinished },
  { Scene: Detours, ground: 'blueprint' },
  { Scene: SlowFailed, ground: 'wood' },
  { Scene: FromTraces, ground: 'night' },
  { Scene: FiveCustomers },
  { Scene: TwoOfFive, ground: 'dark' },
  { Scene: ThreeSteps, ground: 'blueprint' },
  { Scene: NoStep, ground: 'wood' },
  { Scene: ReadSome },
  { Scene: NotCorrect, ground: 'night' },
  { Scene: Store, ground: 'blueprint' },
  { Scene: DeleteThem },
  { Scene: Alerts, ground: 'dark' },
  { Scene: Rates, ground: 'map' },
  { Scene: YourChange, ground: 'wood' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 18.3',
  title: 'How do you know your agent ==is healthy?==',
  Art: () => <Motif />,
};
