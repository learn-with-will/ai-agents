// AI Agents 19.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red wallet is the motif: what the agent costs. The red suitcase = what the model reads in one request (8.1).
import type { FC } from 'react';
import {
  Balance, Bar, Bars, CafeSet, Coin, CoinStack, DaySheet, EndCard, Entry, FACE, LoopArrow, Magnifier, Memo, ModelHead, Note, OpenCase, OrderPad, P, Put, Question, Receipt, RowCard, ScoreCard, Strip, TestTube, Thought, ThoughtText, Thread, Wallet, lift, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={580} tilt={3} style={lift}><Wallet size={560} /></Put>;

const TheBill: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1480} y={520} at={0} tilt={2} style={lift}><Receipt w={500} size={60} head="Model bill" lines={[{ colour: P.slate }, { colour: P.slate }, { colour: P.slate }, { colour: P.red, at: say('higher than', -0.1) }]} /></Put>
      <Strip x={1450} y={920} size={42} tone="red" tilt={-1} at={say('higher than', 0)}>higher than expected</Strip>
      {[0, 1, 2].map((i) => <Put key={i} x={330 + i * 290} y={720} at={say('just a few', i * 0.2 - 0.1)} tilt={i - 1}><Entry w={260} h={130} size={48} colour={P.blue}>request</Entry></Put>)}
    </>
  );
};

const ByToken: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={420} at={0} style={lift}><ModelHead size={300} /></Put>
      <Strip x={420} y={860} size={68} tone="ink" tilt={-1} at={say('model reads', -0.1)}>read</Strip>
      <Put x={420} y={710} at={say('one price', -0.1)} style={lift}><CoinStack count={2} w={250} step={38} /></Put>
      <Thread from={[560, 560]} to={[770, 450]} bend={0.1} width={12} arrow at={say('model reads', 0)} />
      <Put x={1500} y={550} at={say('a higher one', -0.1)} style={lift}><CoinStack count={11} w={250} step={38} /></Put>
      <Thread from={[1140, 450]} to={[1340, 520]} bend={0.1} width={12} arrow at={say('it writes', -0.3)} />
      <Strip x={1500} y={880} size={68} tone="red" tilt={1} at={say('it writes', -0.1)}>written</Strip>
    </>
  );
};

const Reasoning: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={330} at={say('model reasons', -0.4)}><Thought w={600} h={330}><ThoughtText size={64}>reasoning</ThoughtText></Thought></Put>
      <Put x={330} y={770} at={0} style={lift}><ModelHead size={300} /></Put>
      <Thread from={[840, 380]} to={[1230, 430]} bend={0.15} width={14} arrow at={say('counts as written', -0.1)} />
      <Put x={1450} y={520} at={say('counts as written', 0)} style={lift}><CoinStack count={11} w={270} step={38} /></Put>
      <Strip x={1450} y={870} size={64} tone="red" tilt={-1} at={say('the higher price', -0.1)}>the higher price</Strip>
    </>
  );
};

const PART: Record<string, string> = { ins: P.slate, tools: P.brown, msg: P.blue, res: P.leaf };
const FirstRequest: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={620} y={560} at={0} style={lift}><OpenCase w={760} h={680}><Bars up w={640} h={140} size={60} items={[{ text: 'instructions', colour: PART.ins, at: say('the instructions', -0.1) }, { text: 'tools', colour: PART.tools, at: say('the tools', -0.1) }, { text: 'message', colour: PART.msg, at: say("customer's message", -0.1) }]} /></OpenCase></Put>
      <Put x={1480} y={450} at={6} style={lift}><ModelHead size={330} /></Put>
      <Thread from={[1050, 480]} to={[1270, 470]} bend={0.1} width={14} arrow at={say('The first request', 0)} />
      <Strip x={1480} y={790} size={64} tone="cream" tilt={-1} at={say('The first request', -0.1)}>request 1</Strip>
    </>
  );
};

const SecondRequest: FC = () => {
  const say = useSay();
  const base = [{ text: '', colour: PART.ins }, { text: '', colour: PART.tools }, { text: '', colour: PART.msg }];
  return (
    <>
      <Put x={330} y={712} at={0}><Bars up w={330} h={52} items={base} /></Put>
      <Strip x={330} y={880} size={58} tone="cream" at={0}>request 1</Strip>
      <Put x={930} y={652} at={say('The second one', 0)}><Bars up w={330} h={52} items={[...base, { text: '', colour: P.red, at: say('plus the first', 0) }, { text: '', colour: PART.res, at: say('and its result', 0) }]} /></Put>
      <Strip x={930} y={880} size={58} tone="cream" at={say('The second one', 0)}>request 2</Strip>
      <Put x={1530} y={472} at={say('the tenth holds', -0.1)}><Bars up w={330} h={52} gap={8} items={[...base, ...Array.from({ length: 8 }, (_, i) => ({ text: '', colour: i % 2 ? PART.res : P.red, at: say('everything from', i * 0.1) }))]} /></Put>
      <Strip x={1530} y={880} size={58} tone="red" at={say('the tenth holds', -0.1)}>request 10</Strip>
    </>
  );
};

const EveryStep: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={620} y={480} at={0} style={lift}><LoopArrow size={620} spin={1.6} /></Put>
      <Put x={620} y={480} at={0}><Bars up w={230} h={60} items={[{ text: '', colour: PART.ins }, { text: '', colour: PART.tools }, { text: '', colour: PART.msg }]} /></Put>
      {[0, 1, 2].map((i) => <Put key={i} x={1230 + i * 240} y={450} at={say('every time you', i * 0.3 - 0.1)} style={lift}><Coin size={200} /></Put>)}
      <Strip x={1470} y={700} size={66} tone="red" tilt={-1} at={say('pay for reading', 0)}>paid every time</Strip>
      <Strip x={620} y={890} size={56} tone="cream" tilt={1} at={say('whole conversation', -0.1)}>the whole conversation</Strip>
    </>
  );
};

const Example: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={170} size={56} tone="cream" tilt={-1} at={0}>example numbers</Strip>
      <Bar x={200} y={480} w={760} h={220} colour={P.slate} label="3,000 tokens" at={say('three thousand', -0.4)} />
      {[0, 1, 2, 3].map((i) => <Bar key={i} x={975 + i * 195} y={480} w={180} h={220} colour={P.red} label="+500" at={say('another five', i * 0.25 - 0.3)} dur={7} />)}
      <Strip x={580} y={720} size={56} tone="cream" tilt={1} at={say('start with', 0)}>at the start</Strip>
      <Strip x={1360} y={720} size={56} tone="red" tilt={-1} at={say('each step adds', 0)}>with each step</Strip>
    </>
  );
};

const OneAndThree: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={300} y={350} size={60} tone="ink" tilt={-1} at={0}>1 step</Strip>
      <Bar x={520} y={350} w={340} h={170} colour={P.blue} label="3,000" at={say('reads three', -0.2)} />
      <Strip x={300} y={640} size={60} tone="ink" tilt={1} at={say('three steps', -0.1)}>3 steps</Strip>
      <Bar x={520} y={640} w={1190} h={170} colour={P.red} label="10,500" at={say('already read', -0.1)} dur={20} />
    </>
  );
};

const TenThirty: FC = () => {
  const say = useSay();
  return (
    <>
      {([['1 step', 230, 14, P.steel, '3,000', 0], ['3 steps', 390, 48, P.steel, '10,500', 3]] as const).map(([t, y, w, c, n, at]) => <div key={t}><Strip x={280} y={y} size={46} tone="cream" at={at}>{t}</Strip><Bar x={450} y={y} w={w} h={90} colour={c} at={at} /><Note x={450 + w + 110} y={y + 4} size={50} bare at={at}>{n}</Note></div>)}
      <Strip x={280} y={550} size={46} tone="cream" at={say('With ten steps', 0)}>10 steps</Strip>
      <Bar x={450} y={550} w={222} h={90} colour={P.blue} at={say('fifty-two', -0.2)} />
      <Note x={810} y={554} size={54} bare at={say('fifty-two', 0)}>52,500</Note>
      <Strip x={280} y={710} size={46} tone="red" at={say('With thirty', 0)}>30 steps</Strip>
      <Bar x={450} y={710} w={1300} h={90} colour={P.red} at={say('three hundred', -0.2)} dur={26} />
      <Strip x={1500} y={860} size={76} tone="red" tilt={-1} at={say('three hundred', 0.6)}>307,500</Strip>
    </>
  );
};

const Times: FC = () => <span style={{ fontFamily: FACE.sans, fontWeight: 800, fontSize: '.62em' }}>×</span>;
const Tenfold: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={180} size={58} tone="cream" tilt={-1} at={0}>from 3 steps to 30</Strip>
      <Put x={540} y={560} at={say('grows tenfold', -0.2)} tilt={-2}><ScoreCard w={600} size={250} value={<>10<Times /></>} label="steps" colour={P.blue} /></Put>
      <Put x={1380} y={560} at={say('about twenty-six', -0.2)} tilt={2}><ScoreCard w={600} size={250} value={<>26<Times /></>} label="cost, about" colour={P.red} tone={P.redInk} /></Put>
    </>
  );
};

const Reuse: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={500} at={0}><Bars w={680} h={120} size={56} items={[{ text: 'instructions', colour: P.leaf }, { text: 'tools', colour: P.leaf }, { text: 'conversation', colour: P.leaf }, { text: 'new', colour: P.red }]} /></Put>
      <Strip x={560} y={850} size={58} tone="green" tilt={-1} at={say('that repeats', -0.1)}>this part repeats</Strip>
      <Put x={1430} y={360} at={say('much lower', -0.2)} style={lift}><CoinStack count={2} w={280} step={40} /></Put>
      <Strip x={1430} y={540} size={62} tone="red" tilt={1} at={say('lower price', -0.1)}>lower price</Strip>
      <Strip x={1430} y={760} size={54} tone="ink" tilt={-1} at={say('The next lesson', 0)}>next lesson</Strip>
    </>
  );
};

const OneRequest: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={440} at={0} style={lift}><Question size={280} /></Put>
      {[0, 1, 2].map((i) => <Put key={i} x={1290} y={300 + i * 190} at={i ? say('several of them', i * 0.2 - 0.2) : say('one request', -0.3)}><Entry w={620} h={150} size={62} colour={i ? P.steel : P.blue}>{`request ${i + 1}`}</Entry></Put>)}
      <Put x={1590} y={350} at={say('one request', 0)} style={lift}><Magnifier size={270} colour={P.cream} /></Put>
      <Strip x={1290} y={880} size={58} tone="cream" tilt={-1} at={say('several of them', 0.2)}>all one order</Strip>
    </>
  );
};

const Finished: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={270} at={say('everything you', -0.3)} style={lift}><Wallet size={350} /></Put>
      <Strip x={1040} y={280} size={46} tone="cream" tilt={-1} at={say('everything you', -0.1)}>everything spent</Strip>
      <Thread from={[240, 495]} to={[1330, 495]} bend={0} tone="cream" width={14} at={say('and divide it', -0.1)} />
      {[330, 560, 790].map((x, i) => <Put key={x} x={x} y={720} at={say('by the orders', i * 0.15 - 0.1)} style={lift}><OrderPad w={200} /></Put>)}
      <Strip x={1130} y={720} size={54} tone="green" tilt={1} at={say('were completed', -0.1)}>completed</Strip>
      <Put x={1580} y={470} at={0} tilt={2}><ScoreCard w={390} size={170} value="1" label="finished task" colour={P.red} tone={P.redInk} /></Put>
    </>
  );
};

const LowestPrice: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={330} at={0} style={lift}><ModelHead size={330} colour={P.leaf} /></Put>
      <Put x={480} y={690} at={say('lowest price', -0.1)} style={lift}><CoinStack count={2} w={210} step={34} /></Put>
      <Strip x={480} y={850} size={54} tone="ink" tilt={-1} at={say('lowest price', 0)}>low price per token</Strip>
      <Put x={1440} y={330} at={3} style={lift}><ModelHead size={330} /></Put>
      <Put x={1440} y={710} at={say('lowest price', 0.2)} style={lift}><CoinStack count={5} w={210} step={34} /></Put>
      <Strip x={960} y={330} size={64} tone="red" tilt={2} at={say('is the cheapest', -0.1)}>cheapest?</Strip>
      <Strip x={960} y={560} size={50} tone="ink" tilt={-1} at={say('finishes the same', 0)}>same tasks</Strip>
      <Strip x={960} y={690} size={50} tone="ink" tilt={1} at={say('as many tokens', 0)}>same tokens</Strip>
    </>
  );
};

const CheapCosts: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={540} at={0} style={lift}><Balance size={1180} colour={P.steel} tilt={-9} left={<div style={{ display: 'flex', alignItems: 'flex-end', gap: 14 }}><CoinStack count={6} w={120} step={22} /><CoinStack count={7} w={120} step={22} /></div>} right={<CoinStack count={5} w={130} step={22} />} /></Put>
      <Strip x={350} y={130} size={46} tone="cream" tilt={-1} at={say('twice as many', -0.1)}>twice the steps</Strip>
      <Strip x={350} y={240} size={46} tone="cream" tilt={1} at={say('start again', -0.1)}>starts again</Strip>
      <Strip x={440} y={940} size={58} tone="red" tilt={-1} at={say('can cost more', -0.1)}>the cheap one</Strip>
      <Strip x={1500} y={760} size={58} tone="cream" tilt={1} at={say('an expensive one', -0.1)}>expensive one</Strip>
    </>
  );
};

const MeasureBoth: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={450} at={0} tilt={-2} style={lift}><Receipt w={330} size={44} lines={[P.slate, P.blue, P.leaf, P.blue, P.blue].map((colour, i) => ({ colour, indent: i ? 1 : 0 }))} /></Put>
      <Strip x={330} y={790} size={54} tone="cream" tilt={-1} at={say('hold the tokens', -0.1)}>tokens</Strip>
      <Put x={810} y={450} at={say('your evals', -0.1)} tilt={7} style={lift}><TestTube size={500} /></Put>
      <Strip x={810} y={790} size={54} tone="cream" tilt={1} at={say('tasks succeeded', -0.2)}>successes</Strip>
      <Thread from={[930, 450]} to={[1130, 450]} bend={0} width={14} arrow at={say('tasks succeeded', 0)} />
      <Put x={1450} y={450} at={say('tasks succeeded', 0.1)} tilt={2}><Memo w={600} size={58} colour={P.red} lines={[{ text: 'cost per' }, { text: 'finished task', mark: true }]} /></Put>
    </>
  );
};

const Dated: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={680} y={510} at={0} tilt={-1}><RowCard head="Prices" w={800} colour={P.red} rows={[{ k: 'model A' }, { k: 'model B' }, { k: 'checked on', v: '22 December 2026', mark: true, at: say('the date you', -0.2) }]} /></Put>
      <Strip x={1480} y={330} size={62} tone="cream" tilt={1} at={say('in one place', -0.1)}>one place</Strip>
      <Put x={1480} y={620} at={say('the date you', -0.1)} tilt={2}><DaySheet day="December" w={300} colour={P.red}><Slip22 /></DaySheet></Put>
    </>
  );
};
const Slip22: FC = () => <div style={{ fontFamily: FACE.serif, fontWeight: 900, fontSize: 170, lineHeight: 1, color: P.ink }}>22</div>;

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={440} at={0} style={lift}><Wallet size={600} /></Put>
      <Strip x={480} y={820} size={46} tone="ink" tilt={-1} at={say('Every step reads', 0)}>every step reads it all</Strip>
      <Strip x={1430} y={820} size={46} tone="red" tilt={1} at={say('a finished task', -0.1)}>watch finished tasks</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1530} y={620} at={6} tilt={3} style={lift}><Wallet size={460} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: TheBill, push: true },
  { Scene: ByToken },
  { Scene: Reasoning, ground: 'night' },
  { Scene: FirstRequest, ground: 'wood' },
  { Scene: SecondRequest, ground: 'blueprint' },
  { Scene: EveryStep, ground: 'dark' },
  { Scene: Example, ground: 'blueprint' },
  { Scene: OneAndThree },
  { Scene: TenThirty, ground: 'night' },
  { Scene: Tenfold, ground: 'wood' },
  { Scene: Reuse },
  { Scene: OneRequest, ground: 'blueprint' },
  { Scene: Finished, ground: 'dark' },
  { Scene: LowestPrice },
  { Scene: CheapCosts, ground: 'wood' },
  { Scene: MeasureBoth, ground: 'night' },
  { Scene: Dated, ground: 'blueprint' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 19.1',
  title: "Why is your agent's ==bill so high?==",
  Art: () => <Motif />,
};
