// AI Agents 14.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red helpers are the motif. Blue head = the lead agent, red heads = its helpers; keep that for the whole chapter.
import type { FC } from 'react';
import {
  Bars, Binder, Bubble, CafeSet, Carry, Carton, Clipping, Clock, CodeLaptop, CoinStack, Cup, EndCard, Entry, Figure, Guest, Helper, lift, Mark, Memo, ModelHead, Notebook, OpenCase, OrderPad, P,
  PlanBoard, Put, Scatter, Scissors, SpecialsBoard, StepCard, Strip, Tag, Team, Thread, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={590} style={lift}><Team size={570} /></Put>;

const BigOrder: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1560} y={820} at={0} style={lift}><Guest size={400} /></Put>
      {([['menu', 'the menu', 1], ['stock', 'the stock', 1], ['recipes', 'recipes and', 1], ['allergens', 'allergens', 1], ['prices', 'prices, and', 1], ['supplier', 'an order for', 1]] as const).map(([t, p], i) => (
        <Put key={t} x={330 + (i % 3) * 420} y={330 + Math.floor(i / 3) * 370} at={say(p, -0.1)} tilt={[-2, 1.5, -1][i % 3]}>
          <StepCard name={t} w={350} h={310} size={50} colour={i === 5 ? P.red : P.slate}>
            {[<SpecialsBoard key="a" size={165} />, <PlanBoard key="b" w={210} size={30} colour={P.brown} lines={[{ text: 'scone' }, { text: 'latte' }]} />, <Binder key="c" size={165} label="Recipes" />, <Carton key="d" size={120} label="nuts" />, <Tag key="e" size={230} text="price" />, <OrderPad key="f" w={190} />][i]}
          </StepCard>
        </Put>
      ))}
      <Put x={1625} y={440} at={0} tilt={-1}><Bubble size={54} side="left">Lunch, please!</Bubble></Put>
    </>
  );
};

const OneTalk: FC = () => {
  const say = useSay();
  const rows = ['the details', 'stock list', 'recipes', 'stock list', 'prices', 'stock list', 'stock list'];
  return (
    <>
      <Put x={480} y={500} at={0} style={lift}><ModelHead size={420} /></Put>
      <Put x={1280} y={540} at={0} style={lift}>
        <OpenCase w={760} h={800}><Bars up w={660} h={90} size={52} gap={9} items={rows.map((text, i) => ({ text, colour: i ? P.green : P.marker, at: i ? say('but every result', (i - 1) * 0.45) : 4 }))} /></OpenCase>
      </Put>
      <Thread from={[700, 850]} to={[893, 872]} bend={-0.1} width={14} arrow at={say('the details that')} />
      <Strip x={480} y={850} size={58} tone="red" tilt={-1} at={say('get buried', -0.2)}>buried</Strip>
    </>
  );
};

const SplitIt: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2].map((i) => (
        <div key={i}>
          <Put x={400 + i * 560} y={310} at={i * 7} style={lift}><Helper size={290} /></Put>
          <Put x={270 + i * 560} y={680} at={say('its own instructions', i * 0.12)} tilt={-3}><Memo w={210} size={34} colour={P.red} lines={[{ text: 'You are' }, { text: 'the …' }]} /></Put>
          <Put x={420 + i * 560} y={680} at={say('tools and', i * 0.12)} tilt={6} style={lift}><Wrench size={86} /></Put>
          <Put x={560 + i * 560} y={680} at={say('conversation,', i * 0.12)} tilt={2} style={lift}><Notebook size={150} label="Chat" /></Put>
        </div>
      ))}
      <Strip x={960} y={915} size={64} tone="red" tilt={-1} at={say('on the same order', -0.2)}>one job</Strip>
    </>
  );
};

const Manager: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={300} at={say('one agent stays', -0.1)} style={lift}><ModelHead size={330} /></Put>
      <Strip x={1420} y={260} size={64} tone="red" tilt={1} at={say('as the manager', -0.1)}>manager</Strip>
      {[400, 960, 1520].map((x, i) => (
        <div key={x}>
          <Put x={x} y={800} at={i * 5} style={lift}><Helper size={250} /></Put>
          <Thread from={[960 + (i - 1) * 130, 500]} to={[x, 650]} bend={0} width={15} arrow at={say('calls the others', i * 0.3)} />
        </div>
      ))}
    </>
  );
};

const Handoff: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={470} at={0} style={lift} dimAt={say('that one takes over')}><ModelHead size={380} /></Put>
      <Put x={1520} y={470} at={8} style={lift}><Helper size={380} /></Put>
      <Thread from={[640, 480]} to={[1270, 480]} width={14} arrow bend={0.12} at={say('passes the')} />
      <Carry from={[660, 440]} to={[1180, 440]} bend={0.12} dur={34} at={say('passes the', 0.2)} keep><Notebook size={170} label="Chat" /></Carry>
      <Strip x={960} y={840} size={72} tone="red" tilt={-1} at={say('called a handoff', 0.3)}>handoff</Strip>
    </>
  );
};

const FreshStart: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={460} y={500} at={0} style={lift}><Helper size={410} /></Put>
      <Put x={1290} y={550} at={say('an empty conversation', -0.3)} style={lift}>
        <OpenCase w={760} h={760}>
          <Bars up w={660} h={96} size={52} items={[{ text: 'the task', colour: P.marker, at: say('only its task') }, { text: 'read the menu', colour: P.blue, at: say('its own tool calls') }, { text: 'menu', colour: P.green, at: say('its own tool calls', 0.5) }, { text: 'check the stock', colour: P.blue, at: say('its own tool calls', 1) }, { text: 'stock', colour: P.green, at: say('its own tool calls', 1.5) }]} />
        </OpenCase>
      </Put>
      <Strip x={460} y={860} size={56} tone="cream" tilt={-1} at={say('an empty conversation')}>starts empty</Strip>
    </>
  );
};

const ShortReport: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={300} at={0} style={lift}><Helper size={270} /></Put>
      <Put x={330} y={740} at={0} style={lift}><OpenCase w={440} h={440}><Bars up w={360} h={64} size={38} items={[{ text: 'task', colour: P.marker }, ...[0, 1, 2, 3].map((i) => ({ text: i % 2 ? 'result' : 'call', colour: i % 2 ? P.green : P.blue }))]} /></OpenCase></Put>
      <Put x={1580} y={300} at={0} style={lift}><ModelHead size={300} /></Put>
      <Put x={1580} y={740} at={0} style={lift}><OpenCase w={440} h={440}><Bars up w={360} h={64} size={38} items={[{ text: 'request', colour: P.marker }, { text: 'report', colour: P.red, at: say('a short report', 1.2) }]} /></OpenCase></Put>
      <Thread from={[590, 380]} to={[1370, 380]} bend={0.08} width={14} arrow at={say('it sends back')} />
      <Put x={960} y={350} at={say('a short report', -0.1)} tilt={-2}><Memo w={390} size={54} colour={P.red} lines={[{ text: 'a short' }, { text: 'report' }]} /></Put>
      <Strip x={960} y={790} size={58} tone="red" tilt={-1} at={say('stays small', -0.2)}>stays small</Strip>
    </>
  );
};

const OwnTools: FC = () => {
  const say = useSay();
  return (
    <>
      {[480, 1240].map((x, i) => (
        <div key={x}>
          <Put x={x} y={340} at={i * 5} style={lift}><Helper size={340} /></Put>
          <Put x={x + 270} y={250} at={say('at the same time', i * 0.2)} style={lift}><Clock size={170} spin={4} /></Put>
        </div>
      ))}
      <Put x={480} y={740} at={say('different tools', -0.2)} tilt={-3} style={lift}><Binder size={270} /></Put>
      <Put x={1240} y={740} at={say('different tools', 0.1)} tilt={5} style={lift}><Wrench size={140} /></Put>
      <Mark x={300} y={860} ok size={150} at={say('One that only')} />
      <Put x={820} y={760} at={say("can't place")} tilt={3} style={lift}><OrderPad w={250} /></Put>
      <Mark x={820} y={770} size={200} at={say("can't place", 0.35)} />
      <Strip x={820} y={965} size={48} tone="red" tilt={1} at={say('by mistake', -0.2)}>can't order</Strip>
    </>
  );
};

const Ninety: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={420} at={0} style={lift}><Team size={520} /></Put>
      <Strip x={1330} y={230} size={56} tone="cream" tilt={-1} at={say('beat a', -0.3)}>beat one agent by</Strip>
      <Put x={1330} y={480} at={say('ninety point', -0.1)}><div style={{ fontFamily: '"Playfair Display"', fontWeight: 900, fontSize: 290, lineHeight: 1, color: P.marker, whiteSpace: 'nowrap', fontVariantNumeric: 'lining-nums' }}>90.2%</div></Put>
      <Strip x={1330} y={760} size={52} tone="red" tilt={1} at={say('its own research', -0.1)}>Anthropic's own test</Strip>
      <Strip x={480} y={820} size={52} tone="cream" tilt={-1} at={say('a lead agent')}>a lead and helpers</Strip>
    </>
  );
};

const TheirTest: FC = () => {
  const say = useSay();
  return (
    <>
      <Clipping x={510} y={500} w={740} masthead="Research test" headline="Helpers beat one agent" at={0} tilt={-2} />
      <Strip x={1370} y={300} size={62} tone="ink" tilt={1} at={say('many independent')}>independent parts</Strip>
      <Strip x={1370} y={490} size={62} tone="ink" tilt={-1} at={say('the models of')}>2025 models</Strip>
      <Strip x={1370} y={720} size={76} tone="red" tilt={-1.5} at={say('as a promise', -0.3)}>not a promise</Strip>
    </>
  );
};

const Bill: FC = () => {
  const say = useSay();
  return (
    <>
      {([[1, 'a chat', 420, 'agents used', -1], [4, 'an agent', 960, 'four times', 0], [15, 'several agents', 1500, 'fifteen times', 0]] as const).map(([n, t, x, p]) => (
        <div key={t}>
          <Put x={x} y={870 - (n * 38 + 90) / 2} at={n === 1 ? 0 : say(p, -0.1)} style={lift}><CoinStack count={n} w={230} step={38} /></Put>
          <Strip x={x} y={950} size={54} tone={n === 15 ? 'red' : 'cream'} at={n === 1 ? 4 : say(p, 0.1)}>{t}</Strip>
          <Put x={x} y={870 - (n * 38 + 90) - 80} at={n === 1 ? 4 : say(p, 0.2)} enter="fade"><div style={{ fontFamily: '"Playfair Display"', fontWeight: 900, fontSize: 130, lineHeight: 1, color: P.cream, fontVariantNumeric: 'lining-nums' }}>{n}<span style={{ fontFamily: 'Inter', fontWeight: 800, fontSize: 84 }}>×</span></div></Put>
        </div>
      ))}
    </>
  );
};

const MoreWrong: FC = () => {
  const say = useSay();
  return (
    <>
      <Scatter count={34} at={2} over={50} size={[90, 130]} keepOut={[[470, 260, 980, 560], [1740, 0, 180, 140]]} render={(i, s) => <Helper size={s} colour={i % 3 ? P.red : '#6d6a62'} />} />
      <Figure x={960} y={430} to={1600} from={0} at={say('sixteen hundred', -0.2)} size={280} tone="marker" />
      <Strip x={960} y={650} size={50} tone="cream" at={say('runs found', -0.1)}>runs studied</Strip>
      <Strip x={960} y={775} size={62} tone="red" tilt={-1} at={say('often small', -0.3)}>gains often small</Strip>
    </>
  );
};

const StartOne: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={450} at={0} style={lift} dimAt={say("OpenAI's guide", 0.4)}><Team size={600} /></Put>
      <Mark x={500} y={450} size={380} at={say("often they don't", -0.1)} />
      <Put x={1400} y={450} at={say("OpenAI's guide")} style={lift}><ModelHead size={430} /></Put>
      <Mark x={1670} y={250} ok size={190} at={say('a single agent')} />
      <Strip x={1400} y={850} size={70} tone="red" tilt={-1} at={say('agent first', -0.2)}>one agent first</Strip>
    </>
  );
};

const WhenSplit: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={480} at={0} style={lift}><ModelHead size={380} /></Put>
      <Put x={990} y={490} at={say('stops following', -0.3)} tilt={-2}><Memo w={440} size={46} colour={P.slate} lines={[{ text: 'If … then …' }, { text: 'unless …' }, { text: 'but when …' }, { text: 'except …' }, { text: 'and if …' }]} /></Put>
      <Mark x={1150} y={720} size={190} at={say('complicated instructions')} />
      {[0, 1, 2].map((i) => <Put key={i} x={1400 + i * 150} y={480} at={say('or keeps picking', i * 0.12)} tilt={[-6, 0, 6][i]} style={lift}><Wrench size={120} colour={i === 1 ? P.red : P.steel} /></Put>)}
      <Strip x={1545} y={905} size={58} tone="red" tilt={1} at={say('the wrong tool')}>the wrong tool</Strip>
    </>
  );
};

const PartsTest: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={520} at={0} tilt={-1.5} style={lift}><PlanBoard w={680} size={64} lines={[{ text: 'menu' }, { text: 'recipes' }, { text: 'stock' }, { text: 'prices' }].map((l, i) => ({ ...l, at: say('write its parts', i * 0.3 - 0.2) }))} /></Put>
      <Put x={1010} y={420} at={say('split well', -0.2)} tilt={70} style={lift}><Scissors size={170} /></Put>
      <Put x={1470} y={420} at={say('Could a helper')} style={lift}><Helper size={400} /></Put>
      <Strip x={1440} y={810} size={58} tone="red" tilt={-1} at={say('without asking')}>without asking?</Strip>
    </>
  );
};

const TwoJobs: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={270} y={310} at={0} style={lift}><Cup size={230} /></Put>
      {['order', 'stock', 'total'].map((t, i) => (
        <div key={t}>
          <Put x={620 + i * 290} y={310} at={say('every step', i * 0.35 - 0.2)}><Entry w={210} h={120} size={48} colour={P.blue}>{t}</Entry></Put>
          {i > 0 && <Thread from={[620 + (i - 1) * 290 + 108, 310]} to={[620 + i * 290 - 112, 310]} bend={0} width={13} arrow at={say('every step', i * 0.35)} />}
        </div>
      ))}
      <Strip x={1610} y={310} size={48} tone="ink" tilt={1} at={say('depends on the', 0.4)}>one agent</Strip>
      <Put x={270} y={740} at={say('Catering, with')} style={lift}><Team size={280} /></Put>
      {['menu', 'stock', 'notes'].map((t, i) => <Put key={t} x={620 + i * 290} y={[700, 780, 700][i]} at={say('many separate', i * 0.2)} tilt={[-3, 2, 4][i]}><Entry w={220} h={120} size={48} colour={P.green}>{t}</Entry></Put>)}
      <Strip x={1590} y={740} size={48} tone="red" tilt={-1} at={say('may pass', -0.2)}>maybe several</Strip>
    </>
  );
};

const JustCode: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={480} at={0} style={lift}><CodeLaptop size={740} /></Put>
      <Strip x={560} y={840} size={62} tone="cream" tilt={-1} at={6}>nightly sales report</Strip>
      <Put x={1430} y={440} at={say('needs no agent', -0.4)} style={lift}><ModelHead size={340} colour="#6d6a62" /></Put>
      <Mark x={1430} y={450} size={330} at={say('no agent', 0.1)} />
      <Strip x={1430} y={840} size={70} tone="red" tilt={1} at={say('just code', -0.2)}>just code</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={500} at={0} style={lift}><Team size={620} /></Put>
      {['menu', 'stock', 'recipes'].map((t, i) => <Put key={t} x={1130 + i * 270} y={350} at={say('When the job', i * 0.3 + 0.2)} tilt={[-3, 2, -2][i]}><Entry w={245} h={130} size={48} colour={P.green}>{t}</Entry></Put>)}
      <Strip x={1400} y={540} size={64} tone="ink" tilt={-1} at={say("don't depend", -0.1)}>separate parts</Strip>
      <Strip x={1400} y={740} size={64} tone="red" tilt={1} at={say('is struggling', -0.2)}>one agent struggles</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1540} y={730} at={6} style={lift}><Team size={420} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: BigOrder, push: true },
  { Scene: OneTalk, ground: 'wood' },
  { Scene: SplitIt, ground: 'blueprint' },
  { Scene: Manager },
  { Scene: Handoff, ground: 'map' },
  { Scene: FreshStart, ground: 'night' },
  { Scene: ShortReport },
  { Scene: OwnTools, ground: 'wood' },
  { Scene: Ninety, ground: 'night' },
  { Scene: TheirTest },
  { Scene: Bill, ground: 'wood', still: 10.6 },
  { Scene: MoreWrong, ground: 'dark' },
  { Scene: StartOne },
  { Scene: WhenSplit, ground: 'map' },
  { Scene: PartsTest, ground: 'wood' },
  { Scene: TwoJobs, still: 8.7 },
  { Scene: JustCode, ground: 'night' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 14.1',
  title: 'When do several agents ==beat one?==',
  Art: () => <Motif />,
};
