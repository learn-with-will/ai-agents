// AI Agents 8.3, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red scissors are the motif: the tempting cut. Blue = tool call, green = result, slate = message, yellow = reasoning.
import type { FC } from 'react';
import {
  Bars, Bubble, CafeSet, Clock, Coin, Croissant, CroissantTray, Cup, Database, EndCard, Guest, lift, Mark, Memo, Missing, ModelHead, Notebook, P, Put, Question, RowCard,
  Scissors, Slip, Strip, Tablet, Thread, useSay,
  type Packed, type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1510} y={580} tilt={14} style={lift}><Scissors size={400} /></Put>;
const m: Packed = { text: 'message' };
const c: Packed = { text: 'tool call', colour: P.blue };
const r: Packed = { text: 'result', colour: P.leaf };
const a: Packed = { text: 'reply' };

const Evening: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={600} y={690} at={0} style={lift}><Tablet w={760} h={500}><Bubble size={44}>Two lattes, please.</Bubble><div style={{ height: 14 }} /><Bubble size={44} side="right" tone="blue">Coming up!</Bubble></Tablet></Put>
      {['stock check', 'menu', 'stock check', 'menu', 'stock check'].map((t, i) => <Put key={i} x={1480 + (i % 2) * 30} y={830 - i * 130} at={say('By the evening', i * 0.3)} tilt={[-2, 1.5, -1, 2, -1.5][i]} style={lift}><Bars w={520} h={112} size={54} items={[{ text: t, colour: P.leaf }]} /></Put>)}
      <Strip x={1490} y={960} size={56} tone="red" tilt={-1} at={say('from the morning')}>from the morning</Strip>
    </>
  );
};

const SomethingGo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={400} at={0} style={lift}><Clock size={340} spin={5} /></Put>
      <Strip x={380} y={690} size={52} tone="cream" tilt={-1} at={say('makes it slow')}>slow</Strip>
      <Put x={960} y={400} at={say('it costs money')} style={lift}><Coin size={320} /></Put>
      <Strip x={930} y={690} size={52} tone="cream" tilt={1} at={say('it costs money')}>costs money</Strip>
      <Put x={1540} y={400} at={say('make the answers', -0.3)} style={lift}><Bubble size={70}>Err...</Bubble></Put>
      <Strip x={1500} y={690} size={52} tone="cream" tilt={-1} at={say('answers worse')}>worse answers?</Strip>
      <Strip x={960} y={900} size={68} tone="red" tilt={-1} at={say('something has to go')}>something has to go</Strip>
    </>
  );
};

const EasyCut: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={90} anchor="corner" at={0} style={lift}><Bars w={560} h={78} gap={8} size={42} items={[m, c, r, a, m, c, r, m, c, r].map((b, i) => i < 4 ? { ...b, outAt: say('cut off everything', 0.6) } : b)} /></Put>
      <Thread from={[220, 432]} to={[1100, 432]} bend={0} dashed width={12} at={say('cut off everything', -0.3)} />
      <Put x={1230} y={432} at={say('cut off everything', -0.3)} tilt={-90} style={lift}><Scissors size={230} /></Put>
      <Strip x={1360} y={700} size={64} tone="ink" tilt={-1} at={say('the last six')}>keep the last 6</Strip>
      <Strip x={1370} y={880} size={60} tone="red" tilt={1} at={say('go wrong')}>2 problems</Strip>
    </>
  );
};

const HalfPair: FC = () => {
  const say = useSay();
  const cut = say('If you cut', 0.5);
  return (
    <>
      <Put x={620} y={420} at={0} moveAt={cut} to={[500, 400]} style={lift}><RowCard head="tool call" w={500} colour={P.blue} rows={[{ k: 'check stock', v: 'croissant' }]} /></Put>
      <Put x={1130} y={420} at={say('its result')} moveAt={cut} to={[1400, 440]} dimAt={say('half a pair')} style={lift}><RowCard head="result" w={500} colour={P.leaf} rows={[{ k: 'croissants', v: '11 left' }]} /></Put>
      <Put x={945} y={600} at={cut} style={lift}><Scissors size={250} /></Put>
      <Strip x={480} y={760} size={60} tone="cream" tilt={-1} at={say('half a pair')}>half a pair</Strip>
      <Strip x={1470} y={870} size={60} tone="red" tilt={1} at={say('rejects')}>request rejected</Strip>
    </>
  );
};

const Column: FC<{ changedAt?: number; at?: number }> = ({ changedAt, at = -1 }) => (
  <>
    <Put x={260} y={190} anchor="corner" at={at} style={lift}><Bars w={520} h={110} gap={26} size={50} items={[changedAt == null ? m : { ...m, outAt: changedAt }, c, r, m]} /></Put>
    {changedAt != null && <Put x={520} y={245} at={changedAt + 4} tilt={-3} style={lift}><Bars w={520} h={110} size={50} items={[{ text: 'changed', colour: P.red }]} /></Put>}
  </>
);
const Reasoning: FC = () => <RowCard head="reasoning" w={520} colour={P.brown} rows={[{ k: 'came after all of these' }, { k: 'fits only them' }]} />;

const Belongs: FC = () => {
  const say = useSay();
  return (
    <>
      <Column at={0} />
      <Put x={1440} y={460} at={say("the model's reasoning", -0.2)} tilt={1.5} style={lift}><Reasoning /></Put>
      {[245, 381, 517, 653].map((y, i) => <Thread key={y} from={[790, y]} to={[1165, 400 + i * 40]} bend={0} tone="marker" width={9} at={say('belongs to the', i * 0.15)} />)}
      <Strip x={960} y={880} size={62} tone="red" tilt={-1} at={say('that came before')}>tied to what came before</Strip>
    </>
  );
};

const NoMatch: FC = () => {
  const say = useSay();
  const at = say('change something');
  return (
    <>
      <Column changedAt={at} />
      <Put x={1440} y={400} tilt={1.5} style={lift}><Reasoning /></Put>
      {[245, 381, 517, 653].map((y, i) => <Thread key={y} from={[790, y]} to={[1165, 340 + i * 40]} bend={0} tone="marker" width={9} at={-1} outAt={say("doesn't match")} />)}
      <Mark x={975} y={430} size={190} at={say("doesn't match")} />
      <Strip x={1290} y={760} size={62} tone="cream" tilt={-1} at={say('drop it')}>dropped</Strip>
      <Strip x={1500} y={920} size={62} tone="red" tilt={1} at={say('may refuse')}>or refused</Strip>
    </>
  );
};

const OnlyAdd: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={460} at={0} tilt={-2} style={lift}><Notebook size={430} colour={P.slate} label="full" /></Put>
      <Strip x={560} y={860} size={60} tone="ink" tilt={-1} at={say('only add to')}>only add to it</Strip>
      <Thread from={[830, 460]} to={[1080, 460]} bend={0.1} width={13} arrow at={say('start a new', -0.2)} />
      <Put x={1370} y={460} at={say('start a new', -0.1)} tilt={2} style={lift}><Notebook size={430} label="new" /></Put>
      <Strip x={1370} y={860} size={60} tone="red" tilt={1} at={say('start a new')}>start a new one</Strip>
    </>
  );
};

const ShortVersion: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={230} y={130} anchor="corner" at={0} style={lift}><Bars w={430} h={76} gap={8} size={40} items={[m, c, r, a, m, c, r, a, m]} /></Put>
      <Thread from={[700, 460]} to={[920, 460]} bend={0.1} width={13} arrow at={say('a short version')} />
      <Put x={1370} y={420} at={say('a short version')} tilt={1.5} style={lift}><Memo w={860} size={56} colour={P.red} lines={[{ text: 'So far:', mark: true }, { text: 'two lattes, one' }, { text: 'croissant. Total 9.60.' }]} /></Put>
      <Strip x={1310} y={690} size={58} tone="ink" tilt={-1} at={say('plain text')}>plain text</Strip>
      <Strip x={1310} y={830} size={58} tone="red" tilt={1} at={say('every provider')}>works everywhere</Strip>
    </>
  );
};

const WordForWord: FC = () => {
  const say = useSay();
  const go = say('last few exchanges');
  return (
    <>
      <Put x={250} y={130} anchor="corner" at={0} dimAt={say('everything before')} style={lift}><Bars w={500} h={98} gap={10} size={46} items={[m, a, m, a]} /></Put>
      <Put x={250} y={562} anchor="corner" at={3} moveAt={go} to={[1150, 330]} style={lift}><Bars w={500} h={98} gap={10} size={46} items={[{ text: 'last message', colour: P.red }, { text: 'last reply', colour: P.red }]} /></Put>
      <Thread from={[790, 480]} to={[1090, 440]} bend={0.1} tone="cream" width={12} arrow at={go + 10} />
      <Strip x={1400} y={690} size={64} tone="cream" tilt={-1} at={say('quick')}>quick and free</Strip>
      <Strip x={500} y={840} size={64} tone="red" tilt={1} at={say('is forgotten')}>forgotten</Strip>
    </>
  );
};

const OrSummary: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={170} y={150} anchor="corner" at={0} style={lift}><Bars w={360} h={70} gap={7} size={38} items={[m, c, r, a, m, c, r, a]} /></Put>
      <Thread from={[560, 440]} to={[720, 440]} bend={0} tone="cream" width={12} arrow at={say('ask the model')} />
      <Put x={910} y={450} at={say('ask the model', -0.2)} style={lift}><ModelHead size={300} /></Put>
      <Thread from={[1090, 440]} to={[1240, 440]} bend={0} tone="cream" width={12} arrow at={say('a summary')} />
      <Put x={1510} y={430} at={say('a summary')} tilt={2} style={lift}><Memo w={470} size={52} colour={P.red} lines={[{ text: 'summary' }, { text: '2 orders,' }, { text: 'total, wishes' }]} /></Put>
      <Slip x={1420} y={790} size={92} at={say('compaction')}>compaction</Slip>
      <Strip x={680} y={890} size={58} tone="red" tilt={-1} at={say('one more request')}>1 more request</Strip>
    </>
  );
};

const TheTest: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={640} at={0} style={lift}><Guest size={520} /></Put>
      <Put x={1010} y={690} at={say('two lattes')} style={lift}><Cup size={250} colour={P.slate} /></Put>
      <Put x={1290} y={690} at={say('two lattes', 0.25)} style={lift}><Cup size={250} colour={P.slate} /></Put>
      <Put x={1600} y={700} at={say('a croissant')} style={lift}><Croissant size={280} /></Put>
      <Strip x={1300} y={890} size={56} tone="ink" tilt={-1} at={say('a croissant', 0.3)}>ordered earlier</Strip>
      <Put x={1000} y={270} at={say('wanted to know')} tilt={-1}><Bubble size={82}>What did I order?</Bubble></Put>
    </>
  );
};

const Eleven: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={620} at={0} style={lift}><ModelHead size={380} /></Put>
      <Strip x={440} y={920} size={54} tone="cream" tilt={-1} at={5}>last 2 exchanges</Strip>
      <Put x={600} y={250} at={say('It talked about')} tilt={-1}><Bubble size={68}>11 croissants?</Bubble></Put>
      <Put x={1390} y={480} at={say('no trace')} outAt={say('It talked about', 0.2)}><Missing w={760} h={300} size={64}>earlier orders?</Missing></Put>
      <Put x={1390} y={480} at={say('eleven croissants')} style={lift}><CroissantTray w={820} count={11} /></Put>
      <Strip x={1390} y={800} size={62} tone="red" tilt={1} at={say('nobody had')}>nobody ordered these</Strip>
    </>
  );
};

const Knew: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1190} y={500} at={0} tilt={1} style={lift}><RowCard head="summary" w={780} rows={[{ k: 'order 1', v: '2 lattes', at: say('both orders') }, { k: 'order 2', v: '1 croissant', at: say('both orders', 0.4) }, { k: 'total', v: '€9.60', at: say('the total'), mark: true }]} /></Put>
      <Put x={450} y={500} at={3} style={lift}><ModelHead size={400} /></Put>
      <Mark x={1650} y={800} ok size={230} at={say('right')} />
    </>
  );
};

const NotPerfect: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={440} at={0} tilt={-1.5} style={lift}><RowCard head="summary" w={620} rows={[{ k: 'orders', v: '2 lattes, 1 croissant' }, { k: 'also', v: 'a pending order', at: say('a pending order', -0.2), mark: true }]} /></Put>
      <Mark x={790} y={690} size={170} at={say('never existed')} />
      <Strip x={480} y={880} size={58} tone="cream" tilt={-1} at={say('never existed')}>never happened</Strip>
      <Put x={1430} y={430} at={say('read exact')} style={lift}><Database size={380} colour={P.manilaDark} /></Put>
      <Strip x={1430} y={780} size={62} tone="red" tilt={1} at={say('exact numbers')}>exact numbers here</Strip>
    </>
  );
};

const Between: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={450} at={0} style={lift}><Bars w={340} h={140} size={50} items={[{ text: 'message 1' }]} /></Put>
      <Put x={735} y={450} at={5} style={lift}><div style={{ display: 'flex', gap: 10 }}><Bars w={200} h={140} size={50} items={[{ text: 'call', colour: P.blue }]} /><Bars w={200} h={140} size={50} items={[{ text: 'result', colour: P.leaf }]} /></div></Put>
      <Put x={1085} y={450} at={8} style={lift}><Bars w={200} h={140} size={50} items={[a]} /></Put>
      <Put x={1550} y={450} at={12} style={lift}><Bars w={340} h={140} size={50} items={[{ text: 'message 2' }]} /></Put>
      <Thread from={[1282, 250]} to={[1282, 640]} bend={0} tone="cream" dashed width={12} at={say('between two')} />
      <Mark x={1282} y={740} ok size={180} at={say('between two', 0.4)} />
      <Strip x={1400} y={900} size={60} tone="cream" tilt={-1} at={say('customer messages')}>do it here</Strip>
      <Thread from={[735, 250]} to={[735, 640]} bend={0} tone="red" dashed width={12} at={say('In the middle')} />
      <Mark x={735} y={740} size={160} at={say('In the middle', 0.4)} />
      <Strip x={680} y={900} size={60} tone="red" tilt={1} at={say('still need')}>still needed</Strip>
    </>
  );
};

const NewCustomer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={600} at={0} style={lift}><Guest size={480} colour={P.blue} /></Put>
      <Strip x={400} y={910} size={54} tone="cream" tilt={-1} at={say('a new customer')}>new customer</Strip>
      <Put x={960} y={520} at={say('an empty', -0.4)} tilt={2} style={lift}><Notebook size={350} label="empty" /></Put>
      <Strip x={960} y={840} size={54} tone="red" tilt={1} at={say('an empty')}>start empty</Strip>
      <Put x={1540} y={520} at={say("The morning's")} style={lift}><Database size={330} colour={P.manilaDark} /></Put>
      <Strip x={1540} y={840} size={54} tone="cream" tilt={-1} at={say('already stored')}>orders are safe</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={450} at={0} tilt={-2} style={lift}><Notebook size={330} colour={P.slate} label="old" /></Put>
      <Put x={690} y={460} at={3} tilt={14} style={lift}><Scissors size={250} /></Put>
      <Mark x={690} y={460} size={300} at={say('You leave')} />
      <Strip x={440} y={860} size={58} tone="ink" tilt={-1} at={say('as it is', -0.1)}>leave it alone</Strip>
      <Thread from={[930, 460]} to={[1140, 460]} bend={0.1} width={13} arrow at={say('start a new')} />
      <Put x={1430} y={450} at={say('start a new')} tilt={2} style={lift}><Notebook size={380} label="new" /></Put>
      <Strip x={1430} y={810} size={54} tone="red" tilt={-1} at={say('the last exchanges')}>last exchanges</Strip>
      <Strip x={1430} y={920} size={54} tone="red" tilt={1} at={say('or a summary')}>or a summary</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={650} at={6} tilt={14} style={lift}><Scissors size={280} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif, still: 7.5 },
  { Scene: Evening, push: true, still: 10.1 },
  { Scene: SomethingGo, ground: 'wood', still: 8.1 },
  { Scene: EasyCut, still: 8.1 },
  { Scene: HalfPair, ground: 'night', still: 9.2 },
  { Scene: Belongs, ground: 'blueprint', still: 9.4 },
  { Scene: NoMatch, ground: 'blueprint', still: 9.2 },
  { Scene: OnlyAdd, still: 6.8 },
  { Scene: ShortVersion, ground: 'map', still: 9.7 },
  { Scene: WordForWord, ground: 'wood', still: 7.8 },
  { Scene: OrSummary, ground: 'night', still: 9.6 },
  { Scene: TheTest, still: 10.0 },
  { Scene: Eleven, ground: 'dark', still: 10.5 },
  { Scene: Knew, still: 4.3 },
  { Scene: NotPerfect, ground: 'wood', still: 9.1 },
  { Scene: Between, ground: 'blueprint', still: 8.8 },
  { Scene: NewCustomer, ground: 'map', still: 11.1 },
  { Scene: Answer, still: 9.2 },
  { Scene: Next, ground: 'night', still: 5.2 },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 8.3',
  title: 'How do you shorten a conversation ==safely?==',
  Art: () => <Motif />,
};
