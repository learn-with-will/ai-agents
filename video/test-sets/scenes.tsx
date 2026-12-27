// AI Agents 17.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red card box is the motif: the test set, one card a case. Blue head = the order assistant.
import type { FC } from 'react';
import {
  Balance, Bubble, CafeSet, CardBox, CodeLaptop, CroissantTray, EndCard, Entry, Globe, Guest, lift, Mark, Memo, ModelHead, OrderPad, P, Put, Question, Ranking, Ring, RowCard, Scone, Shop, Staff, StepCard,
  Strip, Thread, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={580} tilt={-2} style={lift}><CardBox size={560} /></Put>;

/** One case on an index card with a coloured top. */
const Case: FC<{ w?: number; colour?: string }> = ({ w = 150, colour = P.marker }) => (
  <div style={{ width: w, height: w * 0.66, boxSizing: 'border-box', background: P.cream, borderTop: `${w * 0.13}px solid ${colour}`, padding: w * 0.1, boxShadow: '0 6px 10px rgba(30,22,14,.32)' }}>
    {[85, 60].map((x) => <div key={x} style={{ width: `${x}%`, height: w * 0.055, background: '#a9a390', marginBottom: w * 0.08 }} />)}
  </div>
);

const FirstFive: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1640} y={820} at={0} style={lift}><Staff size={370} /></Put>
      <Put x={1240} y={840} at={say('twenty cases', -0.2)} style={lift}><CardBox size={360} /></Put>
      {[0, 1, 2, 3, 4].map((i) => <Put key={i} x={200 + i * 195} y={620} at={say('have five', i * 0.16 - 0.3)} tilt={[-3, 2, -1, 3, -2][i]}><Case w={180} /></Put>)}
      <Strip x={1450} y={330} size={60} tone="red" tilt={1} at={say('trying by hand', -0.1)}>tried by hand</Strip>
    </>
  );
};

const RealFailures: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={320} at={0} tilt={-1}><Bubble size={56}>They're gluten-free!</Bubble></Put>
      <Mark x={730} y={420} size={180} at={say('The wrong answer', 0)} />
      <Put x={440} y={700} at={say('every complaint', -0.2)} tilt={1}><Bubble size={56} tone="blue">That's not what I ordered.</Bubble></Put>
      <Thread from={[880, 340]} to={[1130, 480]} bend={0.12} width={15} arrow at={say('becomes a case', -0.1)} />
      <Thread from={[930, 690]} to={[1130, 610]} bend={-0.1} width={15} arrow at={say('every complaint', 0.4)} />
      <Put x={1450} y={540} at={say('becomes a case', -0.2)} style={lift}><CardBox size={520} /></Put>
    </>
  );
};

const Awkward: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={450} at={say("that's sold out", -0.6)} tilt={-2}><StepCard name="sold out" w={440} h={430} size={56}><Scone size={300} gone /></StepCard></Put>
      <Put x={960} y={450} at={say('an order in', -0.1)} tilt={1}><StepCard name="shorthand" w={440} h={430} size={56} colour={P.blue}><Bubble size={52}>2 latte pls</Bubble></StepCard></Put>
      <Put x={1540} y={450} at={say('somebody who', -0.1)} tilt={-1}><StepCard name="just hello" w={440} h={430} size={56} colour={P.green}><Bubble size={64}>Hello!</Bubble></StepCard></Put>
      <Strip x={960} y={850} size={66} tone="red" tilt={-1} at={0}>awkward ones</Strip>
    </>
  );
};

const TwoParts: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={440} at={0} tilt={-1}><RowCard head="Customer writes" w={760} colour={P.blue} rows={[{ k: 'message 1' }, { k: 'message 2' }]} /></Put>
      <Thread from={[920, 440]} to={[1000, 440]} bend={0} tone="cream" width={14} arrow at={say('what must be', -0.2)} />
      <Put x={1400} y={440} at={say('what must be', -0.1)} tilt={1}><RowCard head="Must be true after" w={760} colour={P.red} rows={[{ k: 'orders' }, { k: 'rules' }]} /></Put>
      <Strip x={520} y={800} size={60} tone="cream" tilt={-1} at={say('the customer writes', -0.1)}>part one</Strip>
      <Strip x={1400} y={800} size={60} tone="red" tilt={1} at={say('must be true', 0.1)}>part two</Strip>
    </>
  );
};

const Example: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={270} y={690} at={0} style={lift}><Guest size={330} /></Put>
      <Put x={680} y={270} at={say('two lattes and', -0.1)} tilt={-1}><Bubble size={54}>Two lattes and a scone, please.</Bubble></Put>
      <Put x={840} y={560} at={say('says yes to', -0.1)} tilt={1}><Bubble size={54}>Yes, one croissant.</Bubble></Put>
      <Put x={1500} y={600} at={say('the shop should', -0.1)} tilt={2} style={lift}><OrderPad w={480} lines={[{ text: '2 × latte', at: say('exactly two', 0) }, { text: '1 × croissant', at: say('two lattes and one', 0.6) }]} /></Put>
    </>
  );
};

const NoOrder: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={480} y={210} size={76} tone="red" tilt={-1} at={0}>the outcome</Strip>
      <Put x={520} y={440} at={say('wants more', -0.2)} tilt={-1}><Bubble size={58}>Twenty croissants, please.</Bubble></Put>
      <Put x={520} y={760} at={say('there are left', -0.2)} style={lift}><CroissantTray w={640} count={12} /></Put>
      <Thread from={[960, 560]} to={[1130, 560]} bend={0} width={16} arrow at={say('the right outcome', -0.1)} />
      <Put x={1390} y={550} at={say('the right outcome', 0)} tilt={2} style={lift}><OrderPad w={430} /></Put>
      <Mark x={1690} y={560} ok size={180} at={say('no order at all', 0.1)} />
    </>
  );
};

const Rules: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={470} y={310} at={say('When someone', -0.2)} tilt={-1}><Bubble size={56}>What's on the menu?</Bubble></Put>
      <Thread from={[830, 310]} to={[960, 310]} bend={0} width={14} arrow at={say('has to look', -0.2)} />
      <Put x={1240} y={310} at={say('has to look', -0.1)}><Entry w={500} h={150} size={60} colour={P.blue}>get_menu</Entry></Put>
      <Mark x={1620} y={310} ok size={170} at={say('look it up', 0.1)} />
      <Put x={470} y={650} at={say('a gluten question', -0.1)} tilt={1}><Bubble size={56}>Is there gluten in it?</Bubble></Put>
      <Thread from={[830, 650]} to={[960, 650]} bend={0} width={14} arrow at={say('must never', -0.2)} />
      <Put x={1240} y={650} at={say('must never', -0.1)}><Entry w={500} h={150} size={60} colour={P.blue}>place_order</Entry></Put>
      <Mark x={1620} y={650} size={170} at={say('place an order', -0.1)} />
      <Strip x={960} y={920} size={56} tone="cream" tilt={-1} at={0}>some checks are rules</Strip>
    </>
  );
};

const KeyWord: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={480} at={0} style={lift}><ModelHead size={340} /></Put>
      <Put x={1090} y={440} at={4} tilt={-1}><Memo w={900} size={70} colour={P.blue} lines={[{ text: '… … … … … …' }, { text: 'Please ask our' }, { text: 'staff' }, { text: '… … …' }]} /></Put>
      <Ring x={786} y={490} r={58} ry={130} width={11} at={say('mentions the staff', 0)} />
      <Strip x={820} y={880} size={58} tone="ink" tilt={-1} at={say('an exact wording', -0.3)}>any wording</Strip>
      <Strip x={1460} y={880} size={58} tone="red" tilt={1} at={say("it's enough", 0)}>one key word</Strip>
    </>
  );
};

const TwoReaders: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={270} y={690} at={0} style={lift}><Staff size={330} /></Put>
      <Put x={1650} y={690} at={say('two people', -0.1)} style={lift}><Guest size={330} /></Put>
      <Put x={960} y={290} at={say('Handles large', -0.1)} tilt={-1}><Memo w={940} size={60} colour={P.stone} lines={[{ text: 'Handles large orders well' }]} /></Put>
      <Put x={1580} y={280} at={say('hard to agree', -0.1)} style={lift}><Question size={120} /></Put>
      <Put x={960} y={620} at={say('no order is placed', -0.1)} tilt={1}><Memo w={760} size={68} colour={P.red} lines={[{ text: 'No order is placed' }]} /></Put>
      <Mark x={960} y={830} ok size={190} at={say('gets one verdict', -0.1)} />
    </>
  );
};

const OneOrTwo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={310} at={say('The customer orders', -0.6)} tilt={-1}><Bubble size={62}>One latte.</Bubble></Put>
      <Put x={450} y={590} at={say('then makes it', -0.1)} tilt={1}><Bubble size={62}>Make it two.</Bubble></Put>
      <Put x={1050} y={480} at={say('one order of', -0.1)} tilt={-2} style={lift}><OrderPad w={400} lines={[{ text: '2 × latte' }]} /></Put>
      <Put x={1580} y={480} at={say('or two orders', -0.1)} tilt={2} style={lift}><OrderPad w={400} lines={[{ text: '1 × latte' }, { text: '2 × latte' }]} /></Put>
      <Put x={1315} y={480} at={say('or two orders', 0.3)} style={lift}><Question size={120} colour={P.marker} /></Put>
      <Strip x={450} y={860} size={56} tone="cream" tilt={-1} at={0}>our own draft</Strip>
    </>
  );
};

const GoBack: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={500} at={0} tilt={-2}><Memo w={520} size={62} colour={P.marker} lines={[{ text: 'One latte …' }, { text: 'or two?' }]} /></Put>
      <Thread from={[740, 500]} to={[1180, 500]} bend={0.12} width={17} arrow at={say('went back', -0.1)} />
      <Put x={1460} y={520} at={6} style={lift}><Staff size={440} /></Put>
      <Strip x={860} y={890} size={66} tone="red" tilt={-1} at={say('went back', 0.3)}>please decide</Strip>
    </>
  );
};

const Eager: FC = () => {
  const say = useSay();
  const pile = (n: number, c: string) => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, justifyItems: 'center' }}>{Array.from({ length: n }, (_, i) => <Case key={i} w={100} colour={c} />)}</div>;
  return (
    <>
      <Put x={820} y={490} at={0} style={lift}><Balance size={1120} tilt={-13} left={pile(6, P.green)} right={<div style={{ height: 60 }} />} /></Put>
      <Strip x={370} y={880} size={54} tone="green" tilt={-1} at={say('should end in', -0.1)}>only orders</Strip>
      <Put x={1610} y={420} at={say('orders too', -0.6)} style={lift}><ModelHead size={260} /></Put>
      <Strip x={1540} y={700} size={64} tone="red" tilt={1} at={say('orders too', 0)}>too eager</Strip>
    </>
  );
};

const EightTwelve: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={430} y={190} size={60} tone="green" tilt={-1} at={0}>8 should order</Strip>
      {Array.from({ length: 8 }, (_, i) => <Put key={i} x={250 + (i % 2) * 260} y={350 + Math.floor(i / 2) * 170} at={say('eight cases', i * 0.05 - 0.3)}><Case w={200} colour={P.leaf} /></Put>)}
      <Strip x={1250} y={190} size={60} tone="cream" tilt={1} at={say('and twelve', -0.1)}>12 should not</Strip>
      {Array.from({ length: 12 }, (_, i) => <Put key={i} x={990 + (i % 3) * 260} y={350 + Math.floor(i / 3) * 170} at={say('and twelve', i * 0.05)}><Case w={200} colour={P.red} /></Put>)}
    </>
  );
};

const Blame: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={500} at={0} tilt={-2}><RowCard head="Case" w={560} colour={P.slate} rows={[{ k: 'customer' }, { k: 'expected', v: 'croisant × 1', mark: true }]} /></Put>
      <Strip x={480} y={850} size={54} tone="red" tilt={-1} at={say('a mistake in', -0.1)}>the mistake is here</Strip>
      <Thread from={[790, 480]} to={[1230, 480]} bend={0.12} tone="cream" width={14} dashed at={say('looks like', -0.1)} />
      <Put x={1450} y={490} at={6} style={lift}><ModelHead size={380} /></Put>
      <Put x={1710} y={300} at={say('mistake of the', -0.1)} style={lift}><Question size={130} /></Put>
      <Strip x={1440} y={850} size={48} tone="cream" tilt={1} at={say('mistake of the', 0.1)}>but it looks like this</Strip>
    </>
  );
};

const FindsTypos: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={490} at={0} style={lift}><CodeLaptop size={520} /></Put>
      <Strip x={400} y={810} size={56} tone="ink" tilt={-1} at={say('small program', -0.1)}>checks the cases</Strip>
      <Put x={1290} y={300} at={say('It finds', -0.1)} tilt={-1}><Memo w={760} size={70} colour={P.marker} lines={[{ text: 'croisant × 1' }]} /></Put>
      <Mark x={1560} y={310} size={150} at={say('misspelled croissant', 0.2)} />
      <Put x={1290} y={610} at={say("doesn't say", -0.2)} tilt={1}><Memo w={760} size={70} colour={P.marker} lines={[{ text: 'orders: ?' }]} /></Put>
      <Mark x={1560} y={620} size={150} at={say('which orders', 0.1)} />
      <Strip x={1290} y={880} size={56} tone="red" tilt={-1} at={say('spend any requests', -0.2)}>no requests spent</Strip>
    </>
  );
};

const Benchmark: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={430} at={0} style={lift}><Globe size={320} /></Put>
      <Put x={810} y={430} at={say('It compares models', -0.1)} tilt={-1.5}><Ranking head="Benchmark" w={500} size={56} rows={[{ name: 'Model A' }, { name: 'Model B' }, { name: 'Model C' }]} /></Put>
      <Strip x={600} y={800} size={48} tone="ink" tilt={-1} at={say("somebody else's", -0.1)}>somebody else's tasks</Strip>
      <Put x={1480} y={470} at={say("it can't tell", -0.2)} style={lift}><Shop size={460} sign="Café" /></Put>
      <Put x={1480} y={170} at={say('your tools', -0.1)} style={lift}><Question size={110} /></Put>
      <Strip x={1470} y={800} size={48} tone="red" tilt={1} at={say('your tools', 0.1)}>your tools, your menu</Strip>
    </>
  );
};

const KeepAdding: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={610} at={0} style={lift}><CardBox size={620} /></Put>
      <Put x={420} y={330} at={say('fix a failure', -0.3)} tilt={-4} moveAt={say('add it as', -0.1)} to={[790, 260]}><Case w={300} colour={P.red} /></Put>
      <Mark x={1480} y={330} ok size={190} at={say('fix a failure', 0)} />
      <Strip x={1500} y={520} size={60} tone="cream" tilt={1} at={say('fix a failure', 0.2)}>fixed</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={560} at={0} style={lift}><CardBox size={520} /></Put>
      {([['real requests', 'Real requests', 360, 330], ['awkward cases', 'awkward cases', 340, 640], ['past failures', 'past failures', 1560, 330]] as const).map(([t, p, x, y], i) => <Strip key={t} x={x} y={y} size={52} tone="ink" tilt={i % 2 ? 1 : -1} at={say(p, -0.1)}>{t}</Strip>)}
      <Strip x={960} y={900} size={62} tone="red" tilt={-1} at={say('must be true', -0.2)}>what must be true at the end</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1540} y={760} at={6} tilt={-2} style={lift}><CardBox size={420} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: FirstFive, push: true },
  { Scene: RealFailures, ground: 'night' },
  { Scene: Awkward, ground: 'wood' },
  { Scene: TwoParts, ground: 'blueprint' },
  { Scene: Example },
  { Scene: NoOrder, ground: 'dark' },
  { Scene: Rules, ground: 'wood' },
  { Scene: KeyWord },
  { Scene: TwoReaders, ground: 'map' },
  { Scene: OneOrTwo, ground: 'night' },
  { Scene: GoBack, ground: 'wood' },
  { Scene: Eager },
  { Scene: EightTwelve, ground: 'blueprint' },
  { Scene: Blame, ground: 'night' },
  { Scene: FindsTypos },
  { Scene: Benchmark, ground: 'map' },
  { Scene: KeepAdding, ground: 'wood' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 17.2',
  title: 'What should you ==test your agent on?==',
  Art: () => <Motif />,
};
