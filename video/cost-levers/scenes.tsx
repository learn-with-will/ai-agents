// AI Agents 19.3, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red lever is the motif: one way to lower the cost. Small green head = a small model, large blue head = a large one.
import type { FC } from 'react';
import {
  Bars, Bubble, CafeSet, Calculator, CardBox, Clock, Coin, CoinStack, EndCard, Envelope, Lever, LoopArrow, Mark, MarkedBook, ModelHead, OpenCase, P, PlanBoard, Put, RowCard, ScoreCard, Staff, StopSign, Strike, Strip, Tag, TestTube, Thought, ThoughtText, Thread, lift, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={590} tilt={2} style={lift}><Lever size={560} /></Put>;

const Owner: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1480} y={740} at={0} style={lift}><Staff size={470} /></Put>
      <Put x={1430} y={290} at={say('a lower bill', -0.4)} tilt={-1}><Bubble size={56}>The cheapest one?</Bubble></Put>
      <Put x={430} y={700} at={say('a cheaper model', -0.2)} style={lift}><ModelHead size={230} colour={P.leaf} /></Put>
      <Strip x={850} y={700} size={54} tone="red" tilt={-1} at={say('give up quality', -0.1)}>lost quality</Strip>
    </>
  );
};

const TwoGroups: FC = () => {
  const say = useSay();
  return (
    <>
      <Thread from={[960, 170]} to={[960, 900]} bend={0} tone="cream" width={8} dashed at={0} />
      {[330, 640].map((x, i) => <Put key={x} x={x} y={440} at={i * 5} style={lift}><Lever size={270} colour={P.leaf} /></Put>)}
      <Strip x={485} y={760} size={62} tone="green" tilt={-1} at={say('cost no quality', -0.1)}>1. no quality lost</Strip>
      {[1280, 1590].map((x, i) => <Put key={x} x={x} y={440} at={say('two groups', i * 0.2 - 0.1)} style={lift}><Lever size={270} /></Put>)}
      <Strip x={1435} y={760} size={62} tone="red" tilt={1} at={say('that might for', 0)}>2. quality at risk</Strip>
    </>
  );
};

const Caching: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={600} y={450} at={0} style={lift}><MarkedBook size={680} /></Put>
      <Strip x={600} y={860} size={60} tone="green" tilt={-1} at={say('stays the same', -0.1)}>same beginning</Strip>
      <Put x={1410} y={500} at={say('much cheaper', -1)} outAt={say('much cheaper', 0)} style={lift}><CoinStack count={10} w={270} step={36} /></Put>
      <Put x={1410} y={630} at={say('much cheaper', 0)} style={lift}><CoinStack count={2} w={270} step={36} /></Put>
      <Strip x={1410} y={860} size={60} tone="ink" tilt={1} at={say('much cheaper', 0.1)}>much cheaper</Strip>
    </>
  );
};

const SendLess: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={550} at={0} style={lift}><OpenCase w={740} h={690}><Bars up w={620} h={118} size={52} items={[{ text: 'message', colour: P.blue }, { text: 'long results', colour: P.leaf, outAt: say('Shorter tool', 0) }, { text: 'extra tools', colour: P.brown, outAt: say('fewer tools', 0) }, { text: 'old conversation', colour: P.slate, outAt: say('a fresh conversation', 0) }]} /></OpenCase></Put>
      {([['shorter results', 'Shorter tool', 300], ['fewer tools', 'fewer tools', 460], ['fresh conversation', 'a fresh conversation', 620]] as const).map(([t, p, y], i) => <Strip key={t} x={1400} y={y} size={54} tone="cream" tilt={i % 2 ? 1 : -1} at={say(p, 0)}>{t}</Strip>)}
      <Strip x={1400} y={830} size={54} tone="green" tilt={-1} at={say('answers improve', -0.1)}>better answers, too</Strip>
    </>
  );
};

const NoModel: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={460} at={0} style={lift}><ModelHead size={360} /></Put>
      <Mark x={480} y={460} size={400} at={say("don't need a model", 0)} />
      <Put x={1230} y={460} at={say('Adding up a total', -0.1)} tilt={2} style={lift}><Calculator size={400} text="7.00" /></Put>
      <Strip x={1610} y={460} size={90} tone="green" tilt={-3} at={say('for nothing', -0.1)}>free</Strip>
      <Strip x={1230} y={860} size={58} tone="cream" tilt={1} at={say('plain code', -0.1)}>plain code</Strip>
    </>
  );
};

const HalfPrice: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={450} at={0} style={lift}><Clock size={460} /></Put>
      <Strip x={500} y={820} size={62} tone="cream" tilt={-1} at={say('let the work', 0)}>it can wait</Strip>
      <Put x={1250} y={500} at={say('hosted providers', -0.1)} style={lift}><CoinStack count={8} w={240} step={36} /></Put>
      <Put x={1580} y={572} at={say('half price', -0.2)} style={lift}><CoinStack count={4} w={240} step={36} /></Put>
      <Strip x={1420} y={820} size={76} tone="red" tilt={1} at={say('half price', 0)}>half price</Strip>
    </>
  );
};

const Limits: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={450} at={0} style={lift}><LoopArrow size={520} spin={3} stopAt={say('all the normal', 0)} /></Put>
      <Put x={1130} y={510} at={say('few endless runs', -0.1)} style={lift}><CoinStack count={14} w={230} step={34} /></Put>
      <Strip x={520} y={850} size={58} tone="red" tilt={-1} at={say('few endless runs', 0)}>an endless run</Strip>
      <Put x={1550} y={530} at={say('limits on', -0.1)} style={lift}><StopSign size={330} /></Put>
    </>
  );
};

const LessThinking: FC = () => {
  const say = useSay();
  const cut = say('lower the reasoning', 0);
  return (
    <>
      <Put x={560} y={330} at={0} outAt={cut}><Thought w={760} h={420}><ThoughtText size={72}>reasoning</ThoughtText></Thought></Put>
      <Put x={450} y={420} at={cut}><Thought w={420} h={230}><ThoughtText size={46}>reasoning</ThoughtText></Thought></Put>
      <Put x={330} y={790} at={0} style={lift}><ModelHead size={280} /></Put>
      <Put x={1370} y={500} at={3} outAt={say('saves money', 0)} style={lift}><CoinStack count={12} w={270} step={36} /></Put>
      <Put x={1370} y={644} at={say('saves money', 0)} enter="fade" style={lift}><CoinStack count={4} w={270} step={36} /></Put>
      <Strip x={1370} y={880} size={56} tone="red" tilt={1} at={say('written tokens', -0.1)}>written tokens</Strip>
    </>
  );
};

const ThreeTokens: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={560} y={180} size={54} tone="cream" tilt={-1} at={0}>a simple question</Strip>
      <Put x={330} y={500} at={say('two hundred', -0.2)} tilt={-2}><ScoreCard w={430} size={170} value="200" label="tokens" /></Put>
      <Put x={810} y={500} at={say('three tokens', -0.2)} tilt={2}><ScoreCard w={430} size={170} value="3" label="tokens" colour={P.leaf} /></Put>
      <Put x={1470} y={440} at={say('On hard tasks', 0)} tilt={1} style={lift}><PlanBoard w={480} size={52} lines={[{ text: 'a hard task' }, { text: 'more steps' }]} /></Put>
      <Mark x={1470} y={440} size={300} at={say('wrong answers', -0.1)} />
      <Strip x={1470} y={800} size={56} tone="red" tilt={-1} at={say('wrong answers', 0)}>wrong answers</Strip>
    </>
  );
};

const Smaller: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={430} at={0} style={lift}><ModelHead size={220} colour={P.leaf} /></Put>
      <Put x={720} y={360} at={say('Sorting messages', -0.1)} tilt={-4} style={lift}><Envelope size={280} /></Put>
      <Put x={760} y={520} at={say('Sorting messages', 0.2)} tilt={3} style={lift}><Envelope size={280} /></Put>
      <Mark x={540} y={760} ok size={170} at={say('a good job', 0)} />
      <Put x={1400} y={440} at={say('planning a catering', -0.1)} tilt={2} style={lift}><PlanBoard w={560} size={56} lines={[{ text: 'menu' }, { text: 'quantities' }, { text: 'price' }]} /></Put>
      <Strip x={1400} y={830} size={66} tone="red" tilt={-1} at={say('may not be', -0.1)}>maybe not</Strip>
    </>
  );
};

const MixThem: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={290} y={370} at={0} style={lift}><ModelHead size={210} colour={P.leaf} /></Put>
      <Strip x={290} y={590} size={50} tone="green" tilt={-1} at={say('small model tries', -0.1)}>small first</Strip>
      <Thread from={[430, 370]} to={[640, 370]} bend={0} width={13} arrow at={say('your code checks', -0.2)} />
      <Put x={790} y={390} at={say('your code checks', -0.1)} style={lift}><Calculator size={240} text="check" /></Put>
      <Thread from={[940, 370]} to={[1270, 250]} bend={0.1} tone="green" width={13} arrow at={say('the result', 0.2)} />
      <Mark x={1380} y={230} ok size={150} at={say('the result', 0.3)} />
      <Thread from={[940, 430]} to={[1290, 670]} bend={-0.1} width={13} arrow at={say('that check fails', -0.1)} />
      <Strip x={990} y={690} size={48} tone="red" tilt={1} at={say('that check fails', 0)}>check fails</Strip>
      <Put x={1490} y={690} at={say('ask the large', -0.2)} style={lift}><ModelHead size={360} /></Put>
    </>
  );
};

const PaysTwice: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={310} at={0} style={lift}><ModelHead size={200} colour={P.leaf} /></Put>
      <Put x={760} y={310} at={say('gets most', 0)} style={lift}><Coin size={190} /></Put>
      <Mark x={1100} y={310} ok size={170} at={say('tasks right', 0)} />
      <Strip x={1500} y={310} size={60} tone="green" tilt={-1} at={say('finds its mistakes', 0)}>saves money</Strip>
      <Put x={360} y={730} at={say('Otherwise you', -0.1)} style={lift}><ModelHead size={200} colour={P.leaf} /></Put>
      {[700, 910].map((x, i) => <Put key={x} x={x} y={730} at={say('Otherwise you', i * 0.4)} style={lift}><Coin size={190} /></Put>)}
      <Put x={1190} y={720} at={say('Otherwise you', 0.4)} style={lift}><ModelHead size={210} /></Put>
      <Strip x={1550} y={730} size={56} tone="red" tilt={1} at={say('pay twice', -0.1)}>paid twice</Strip>
    </>
  );
};

const NotAlways: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={360} at={0} style={lift}><ModelHead size={200} colour={P.leaf} /></Put>
      <Thread from={[460, 380]} to={[620, 380]} bend={0} width={10} at={2} />
      <Put x={770} y={350} at={2} style={lift}><ModelHead size={300} /></Put>
      <Strip x={560} y={690} size={56} tone="red" tilt={-1} at={say('more to test', -0.1)}>more to test</Strip>
      <Put x={1330} y={380} at={say('try one model', -0.1)} style={lift}><ModelHead size={280} /></Put>
      <Put x={1620} y={440} at={say('different settings', -0.1)} style={lift}><Lever size={220} at={say('different settings', 0.3)} /></Put>
      <Strip x={1450} y={690} size={56} tone="cream" tilt={1} at={say('try one model', 0)}>one model first</Strip>
    </>
  );
};

const Measure: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={470} at={0} style={lift}><CardBox size={480} label="tasks" /></Put>
      <Put x={990} y={420} at={say('before the change', -0.1)} tilt={-1.5}><RowCard head="Before" w={440} colour={P.slate} rows={[{ k: 'success rate', at: say('success rate', -0.1) }, { k: 'cost per task', at: say('the cost per', -0.1) }]} /></Put>
      <Put x={1530} y={420} at={say('after it.', -0.1)} tilt={1.5}><RowCard head="After" w={440} colour={P.red} rows={[{ k: 'success rate', at: say('success rate', 0.1) }, { k: 'cost per task', at: say('the cost per', 0.1) }]} /></Put>
      <Strip x={1260} y={800} size={62} tone="cream" tilt={-1} at={say('Then compare', 0)}>compare both</Strip>
    </>
  );
};

const OneThing: FC = () => {
  const say = useSay();
  return (
    <>
      {[400, 960, 1520].map((x, i) => <Put key={x} x={x} y={460} at={i * 4} style={lift}><Lever size={420} colour={i === 1 ? P.red : P.stone} at={i === 1 ? say('change one thing', 0) : undefined} /></Put>)}
      <Strip x={960} y={850} size={68} tone="red" tilt={-1} at={say('change one thing', 0.1)}>one at a time</Strip>
      <Strip x={960} y={150} size={52} tone="green" tilt={1} at={say('the quality holds', -0.2)}>only if quality holds</Strip>
    </>
  );
};

const NotTests: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={490} at={0} tilt={8} style={lift}><TestTube size={680} /></Put>
      <Put x={1320} y={400} at={say('to save', -0.6)} tilt={-3} style={lift}><Tag size={480} text="save?" /></Put>
      <Strike x={1330} y={400} w={560} at={say('to save', 0.2)} />
      <Strip x={1320} y={740} size={62} tone="red" tilt={1} at={say('went too far', -0.3)}>they show the limit</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={500} at={0} style={lift}><Lever size={600} at={say('Take the savings', 0)} /></Put>
      <Strip x={370} y={420} size={54} tone="green" tilt={-1} at={say('cost no quality', -0.1)}>1. free savings</Strip>
      <Strip x={1560} y={660} size={54} tone="red" tilt={1} at={say('then test whether', 0)}>2. then test</Strip>
      <Put x={1560} y={830} at={say('a smaller model', 0)} style={lift}><ModelHead size={170} colour={P.leaf} /></Put>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1540} y={600} at={6} tilt={2} style={lift}><Lever size={500} pulled /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Owner, push: true },
  { Scene: TwoGroups, ground: 'night' },
  { Scene: Caching },
  { Scene: SendLess, ground: 'wood' },
  { Scene: NoModel, ground: 'blueprint' },
  { Scene: HalfPrice, ground: 'night' },
  { Scene: Limits, ground: 'dark' },
  { Scene: LessThinking },
  { Scene: ThreeTokens, ground: 'wood' },
  { Scene: Smaller, ground: 'blueprint' },
  { Scene: MixThem },
  { Scene: PaysTwice, ground: 'night' },
  { Scene: NotAlways, ground: 'wood' },
  { Scene: Measure, ground: 'blueprint' },
  { Scene: OneThing },
  { Scene: NotTests, ground: 'dark' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 19.3',
  title: "Can't we just use ==the cheapest model?==",
  Art: () => <Motif />,
};
