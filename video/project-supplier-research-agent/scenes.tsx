// AI Agents 21.3, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red outbox is the motif: approved orders wait there for the staff to send. Earlier motifs come back: binoculars = research, shield = untrusted pages, rubber stamp = a person's yes, receipt = the trace, pushpin = a checked quote.
import type { FC } from 'react';
import { interpolate } from 'remotion';
import {
  Barrier, Binoculars, Bubble, Bust, CafeSet, CardBox, Carton, ClaimCard, CoinStack, EndCard, Globe, Hook, lift, LunchBox, Mark, Memo, Missing, ModelHead, NoteFolder, OrderPad, Outbox, P, Pushpin, Put, Receipt, RowCard, RubberStamp, Safeguard, Shield, Staff, Strike, Strip, Thread, TrafficLight, WebPage, useSay, useScene,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={570} tilt={-1} style={lift}><Outbox size={590} /></Put>;
const Owner: FC<{ size?: number }> = ({ size = 430 }) => <Bust size={size} colour={P.brown} face="#e0b592" hair="#5b3a24" />;
const Pin: FC<{ x: number; y: number; at: number; size?: number }> = ({ x, y, at, size = 90 }) => <Put x={x + size * 0.18} y={y - size * 0.7} at={at} tilt={14} style={lift}><Pushpin size={size} /></Put>;
const OrderSlip: FC<{ w?: number }> = ({ w = 440 }) => <Memo w={w} size={w / 8.6} colour={P.blue} lines={[{ text: 'OatCo order' }, { text: '24 cartons' }]} />;

const Request: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={420} y={770} at={0} style={lift}><Owner /></Put>
      <Put x={1370} y={540} at={say('Which suppliers sell', -0.3)} tilt={1.5}><Memo w={800} size={62} colour={P.red} lines={[{ text: 'Who sells oat milk?', at: say('Which suppliers sell', 0) }, { text: 'price', at: say('at what price', 0) }, { text: 'minimum order', at: say('minimum order', -0.1) }, { text: 'delivery', at: say('delivery', -0.1) }]} /></Put>
    </>
  );
};

const TrialOrder: FC = () => {
  const say = useSay();
  return (
    <>
      {Array.from({ length: 24 }, (_, i) => <Put key={i} x={215 + (i % 8) * 125} y={250 + Math.floor(i / 8) * 215} at={say('twenty-four cartons', i * 0.03 - 0.4)} style={lift}><Carton size={108} label="oat" colour={P.steel} /></Put>)}
      <Put x={1510} y={440} at={0} tilt={2}><Memo w={520} size={66} colour={P.blue} lines={[{ text: 'Trial order' }, { text: '24 cartons', at: say('twenty-four cartons', 0) }, { text: 'OatCo', at: say('called', 0), mark: true }]} /></Put>
      <Strip x={650} y={900} size={62} tone="red" tilt={-1} at={say('twenty-four cartons', 0.4)}>24 cartons</Strip>
    </>
  );
};

const WhyHard: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={410} at={0} style={lift}><Globe size={380} /></Put>
      <Strip x={400} y={800} size={50} tone="cream" tilt={-1} at={say('controls those web', -0.1)}>not our pages</Strip>
      <Put x={960} y={420} at={say('controls those web', 0)} tilt={-1}><WebPage name="milk blog" w={440} size={50} rules={4} /></Put>
      <Put x={1090} y={520} at={say('contains an attack', -0.2)} tilt={8} style={lift}><Hook size={290} /></Put>
      <Strip x={960} y={800} size={50} tone="red" tilt={1} at={say('contains an attack', 0)}>an attack</Strip>
      <Put x={1530} y={430} at={say('the last step', -0.1)} style={lift}><CoinStack count={7} w={280} step={44} /></Put>
      <Strip x={1530} y={800} size={50} tone="red" tilt={-1} at={say('costs money', -0.1)}>real money</Strip>
    </>
  );
};

const Together: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={390} y={310} at={0} style={lift}><Binoculars size={320} /></Put>
      <Strip x={390} y={530} size={48} tone="cream" tilt={-1} at={say('from search', 0)}>search</Strip>
      <Put x={960} y={300} at={say('untrusted pages', -0.2)} style={lift}><Shield size={270} /></Put>
      <Strip x={960} y={530} size={48} tone="cream" tilt={1} at={say('untrusted pages', 0)}>untrusted pages</Strip>
      <Put x={1530} y={300} at={say('approval', -0.2)} style={lift}><RubberStamp size={270} /></Put>
      <Strip x={1530} y={530} size={48} tone="cream" tilt={-1} at={say('approval', 0)}>approval</Strip>
      <Put x={670} y={760} at={say('traces', -0.2)} tilt={-2} style={lift}><Receipt w={210} size={30} lines={[{ colour: P.blue }, { colour: P.leaf }, { colour: P.leaf }]} /></Put>
      <Strip x={670} y={960} size={48} tone="cream" tilt={1} at={say('traces', 0)}>traces</Strip>
      <Put x={1250} y={755} at={say('checked quotes', -0.2)} tilt={14} style={lift}><Pushpin size={190} /></Put>
      <Strip x={1250} y={960} size={48} tone="cream" tilt={-1} at={say('checked quotes', 0)}>checked quotes</Strip>
    </>
  );
};

const AskFirst: FC = () => {
  const say = useSay();
  const { frame } = useScene();
  const yes = say('says yes', -0.1);
  return (
    <>
      <Put x={300} y={470} at={0} style={lift}><ModelHead size={330} /></Put>
      <Put x={715} y={430} at={say('a tool for ordering', -0.2)} tilt={-1} moveAt={yes + 8} to={[1570, 800]}><OrderSlip w={400} /></Put>
      <Put x={1150} y={560} at={say('stops at a gate', -0.3)} style={lift}><Barrier size={430} lift={frame > 9_000 ? 1 : interpolate(frame, [yes, yes + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} /></Put>
      <Put x={1600} y={420} at={say('a member of staff', -0.2)} style={lift}><Staff size={330} /></Put>
      <Put x={1480} y={160} at={yes} tilt={-1}><Bubble size={64}>Yes.</Bubble></Put>
      <Strip x={740} y={850} size={58} tone="red" tilt={-1} at={say('stops at a gate', 0)}>ask first</Strip>
    </>
  );
};

const IntoOutbox: FC = () => {
  const say = useSay();
  const drop = say('lands in an outbox', -0.3);
  return (
    <>
      <Put x={640} y={600} at={0} style={lift}><Outbox size={700} sheets={0} part="back" /></Put>
      <Put x={640} y={210} at={0} tilt={-2} moveAt={drop} to={[640, 555]}><OrderSlip w={420} /></Put>
      <Put x={640} y={600} at={0}><Outbox size={700} sheets={0} part="front" /></Put>
      <Strip x={1420} y={250} size={56} tone="ink" tilt={1} at={say('nothing goes out', -0.1)}>nothing sent yet</Strip>
      <Thread from={[1030, 620]} to={[1200, 620]} bend={0} width={13} arrow at={say('the staff send it', -0.2)} />
      <Put x={1430} y={600} at={say('the staff send it', -0.2)} style={lift}><Staff size={400} /></Put>
      <Strip x={1430} y={890} size={56} tone="red" tilt={-1} at={say('the staff send it', 0)}>the staff send it</Strip>
    </>
  );
};

const WhatItRead: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={500} at={0} tilt={-1.5} style={lift}><Receipt w={600} size={56} lines={[{ text: 'search', colour: P.blue, at: say('your code records', -0.1) }, { text: 'read: OatCo', colour: P.leaf, at: say('your code records', 0.2) }, { text: 'read: Greenfields', colour: P.leaf, at: say('every step', 0) }, { text: 'search', colour: P.blue, at: say('every step', 0.3) }]} /></Put>
      <Put x={1380} y={450} at={say('which pages it', -0.2)} tilt={2} style={lift}><NoteFolder size={600} label="pages read" /></Put>
      <Strip x={1380} y={860} size={58} tone="cream" tilt={-1} at={say('really read', -0.1)}>only what it read</Strip>
    </>
  );
};

const Twice: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={400} at={0} tilt={-2}><Memo w={620} size={60} colour={P.stone} lines={[{ text: 'Its report:' }, { text: 'written freely' }, { text: 'maybe wrong', at: say('may contain mistakes', -0.1) }]} /></Put>
      <Strip x={420} y={730} size={58} tone="cream" tilt={-1} at={0}>first version</Strip>
      <Thread from={[765, 400]} to={[900, 400]} bend={0} width={13} arrow at={say('a second request', -0.2)} />
      <Put x={1350} y={420} at={say('a second request', -0.1)} tilt={1}><ClaimCard w={840} size={62} statement="Delivers every Tuesday" source="oatco.example" sourceAt={say('from the pages alone', 0)} quote={['"in the city every', 'Tuesday"']} quoteAt={say('with quotes', -0.1)} /></Put>
      <Pin x={1700} y={440} at={say('with quotes', 0.2)} size={120} />
      <Strip x={1350} y={860} size={58} tone="red" tilt={-1} at={say('from the pages alone', 0)}>second version</Strip>
    </>
  );
};

const TakesOut: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={640} y={430} at={0} tilt={-1}><RowCard head="Statements" w={720} colour={P.blue} rows={[{ k: 'quote on the page', v: 'OatCo: €1.90 a carton' }, { k: 'no such quote', v: 'a made-up statement' }, { k: 'quote on the page', v: 'OatCo: every Tuesday' }]} /></Put>
      <Strike x={600} y={528} w={600} at={say('takes out every', 0)} tilt={-1} />
      <Mark x={1180} y={480} at={say("isn't on the page", -0.1)} size={190} />
      <Put x={1580} y={440} at={say('It also warns', 0)} style={lift}><TrafficLight size={480} lit="red" post={false} /></Put>
      <Strip x={960} y={900} size={58} tone="red" tilt={-1} at={say('fewer than three', -0.1)}>fewer than 3 sources!</Strip>
    </>
  );
};

const TwoRead: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={420} at={0} tilt={-2}><WebPage name="OatCo" w={500} size={56} rules={4} colour={P.blue} /></Put>
      <Put x={960} y={420} at={7} tilt={1}><WebPage name="Greenfields" w={500} size={56} rules={4} colour={P.leaf} /></Put>
      <Mark x={400} y={730} ok at={say('read two supplier', 0.2)} size={170} />
      <Mark x={960} y={730} ok at={say('read two supplier', 0.4)} size={170} />
      <Put x={1540} y={330} at={say('a third supplier', -0.1)} tilt={-1}><Memo w={500} size={54} colour={P.stone} lines={[{ text: 'Plant Pantry…' }]} /></Put>
      <Strip x={1540} y={560} size={54} tone="red" tilt={1} at={say('in the preview', -0.1)}>only a preview</Strip>
    </>
  );
};

const FailsTest: FC = () => {
  const say = useSay();
  return (
    <>
      {[['OatCo', P.blue], ['Greenfields', P.leaf]].map(([n, c], i) => <Put key={n} x={370 + i * 430} y={400} at={i * 5} tilt={i ? 1 : -1}><WebPage name={n} w={370} size={50} rules={4} colour={c} /></Put>)}
      <Put x={1230} y={400} at={say('at least three', -0.2)}><Missing w={370} h={290} size={60} colour={P.cream}>page 3?</Missing></Put>
      <Put x={1620} y={400} at={0} style={lift}><TrafficLight size={480} lit="off" then="red" at={say('fails our', 0)} post={false} /></Put>
      <Strip x={800} y={780} size={64} tone="red" tilt={-1} at={say('the check said so', -0.1)}>fewer than 3 different sources</Strip>
    </>
  );
};

const AMistake: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={400} at={0} tilt={-1.5}><Memo w={740} size={66} colour={P.stone} lines={[{ text: 'Its own report' }, { text: 'Greenfields:' }, { text: 'minimum missing', at: say('as missing', -0.4) }]} /></Put>
      <Mark x={500} y={740} at={say('as missing', 0.1)} size={200} />
      <Put x={1360} y={420} at={say('the page says', -0.2)} tilt={1}><WebPage name="Greenfields" w={800} size={72} colour={P.leaf} lines={[{ text: 'Twice a week' }, { text: 'Within 30 km' }, { text: 'No minimum order', markAt: say("there isn't one", -0.1) }]} /></Put>
      <Strip x={1360} y={790} size={60} tone="red" tilt={-1} at={say("there isn't one", 0)}>it was on the page</Strip>
    </>
  );
};

const HasItRight: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={780} y={480} at={0} tilt={-1}><ClaimCard w={1060} size={78} statement="Greenfields: no minimum" source="greenfields.example" quote={['"No minimum order"']} quoteAt={say('statements whose quotes', 0)} /></Put>
      <Pin x={1220} y={640} at={say('statements whose quotes', 0.3)} size={130} />
      <Mark x={1570} y={430} ok at={say('that right', 0)} size={310} />
      <Strip x={1590} y={760} size={46} tone="cream" tilt={1} at={say('are on the pages', -0.1)}>quotes checked</Strip>
    </>
  );
};

const WaitedForYes: FC = () => {
  const say = useSay();
  const drop = say('sits in the outbox', -0.4);
  return (
    <>
      <Put x={1330} y={590} at={0} style={lift}><Outbox size={720} sheets={0} part="back" /></Put>
      <Put x={560} y={420} at={0} tilt={-1} moveAt={drop} to={[1330, 520]}><OrderSlip w={470} /></Put>
      <Put x={1330} y={590} at={0}><Outbox size={720} sheets={0} part="front" /></Put>
      <Put x={400} y={600} at={say('waited for a yes', -0.1)} style={lift}><RubberStamp size={370} mark="YES" /></Put>
      <Strip x={1330} y={960} size={54} tone="cream" tilt={-1} at={say('the right quantity', -0.1)}>24 cartons, as asked</Strip>
    </>
  );
};

const NotSafe: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={200} size={86} tone="cream" tilt={0} at={0}>the agent is safe</Strip>
      <Strike x={960} y={200} w={1080} at={say('But each of them', 0)} />
      {(['wrap', 'limits', 'quotes', 'trace'] as const).map((n, i) => <Put key={n} x={330 + i * 270} y={570} at={i * 5} tilt={i % 2 ? 2 : -2} style={lift}><Safeguard size={210} name={n} text={46} /></Put>)}
      <Put x={1580} y={560} at={say('the order still waits', -0.2)} style={lift}><Staff size={370} /></Put>
      <Strip x={735} y={890} size={58} tone="red" tilt={-1} at={say('lowers a risk', -0.1)}>each lowers a risk</Strip>
      <Strip x={1560} y={890} size={44} tone="cream" tilt={1} at={say('waits for a person', 0)}>a person decides</Strip>
    </>
  );
};

const OnPurpose: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={540} at={0} style={lift}><Staff size={330} /></Put>
      <Put x={400} y={230} at={say('say no', -0.2)} tilt={-1}><Bubble size={74}>No.</Bubble></Put>
      <Put x={940} y={440} at={say('take a price away', -0.4)} tilt={1}><WebPage name="OatCo" w={480} size={56} colour={P.blue} lines={[{ text: 'Oat milk' }, { text: 'price: ______', mark: true }, { text: 'Tuesdays' }]} /></Put>
      <Strip x={940} y={760} size={54} tone="cream" tilt={-1} at={say('take a price away', 0)}>no price</Strip>
      <Put x={1530} y={470} at={say('Every failure', -0.1)} style={lift}><CardBox size={440} label="cases" /></Put>
      <Strip x={1510} y={820} size={50} tone="red" tilt={1} at={say('a new test case', -0.1)}>a new test case</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={420} at={0} style={lift}><Outbox size={620} /></Put>
      <Strip x={380} y={830} size={48} tone="ink" tilt={-1} at={say('propose the order', -0.1)}>agent proposes</Strip>
      <Strip x={900} y={830} size={48} tone="ink" tilt={1} at={say('code checks', -0.1)}>code checks</Strip>
      <Strip x={1460} y={830} size={48} tone="red" tilt={-1} at={say('a person decides', -0.1)}>a person decides</Strip>
    </>
  );
};

const ThreeAgents: FC = () => {
  const say = useSay();
  const go = say('three agents', -0.3);
  return (
    <>
      <Put x={400} y={420} at={0} tilt={-2} style={lift}><OrderPad w={330} lines={[{ text: '2 lattes' }]} /></Put>
      <Strip x={400} y={780} size={42} tone="cream" tilt={-1} at={go + 4}>order assistant</Strip>
      <Put x={960} y={430} at={go + 9} style={lift}><LunchBox size={430} /></Put>
      <Strip x={960} y={780} size={42} tone="cream" tilt={1} at={go + 13}>catering agent</Strip>
      <Put x={1520} y={430} at={go + 18} style={lift}><Outbox size={450} /></Put>
      <Strip x={1520} y={780} size={42} tone="cream" tilt={-1} at={go + 22}>supplier research</Strip>
      <Strip x={960} y={160} size={60} tone="red" tilt={-1} at={0}>the end of the course</Strip>
      <Strip x={960} y={930} size={54} tone="red" tilt={0} at={say('none of them', 0)}>any provider</Strip>
    </>
  );
};

const Complete: FC = () => {
  const say = useSay();
  return (
    <>
      <EndCard at={0} />
      <Put x={1510} y={715} at={6} style={lift}><Outbox size={420} /></Put>
      <Strip x={1510} y={935} size={50} tone="red" tilt={-1} at={say('ten real cases', -0.1)}>10 real cases</Strip>
    </>
  );
};

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Request, push: true },
  { Scene: TrialOrder },
  { Scene: WhyHard, ground: 'dark' },
  { Scene: Together, ground: 'wood' },
  { Scene: AskFirst, ground: 'blueprint' },
  { Scene: IntoOutbox },
  { Scene: WhatItRead, ground: 'night' },
  { Scene: Twice, ground: 'wood' },
  { Scene: TakesOut },
  { Scene: TwoRead, ground: 'map' },
  { Scene: FailsTest, ground: 'dark' },
  { Scene: AMistake },
  { Scene: HasItRight, ground: 'night' },
  { Scene: WaitedForYes, ground: 'wood' },
  { Scene: NotSafe, ground: 'dark' },
  { Scene: OnPurpose, ground: 'blueprint' },
  { Scene: Answer },
  { Scene: ThreeAgents, ground: 'wood' },
  { Scene: Complete, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 21.3',
  title: 'Can an agent ==research suppliers and place orders?==',
  Art: () => <Motif />,
};
