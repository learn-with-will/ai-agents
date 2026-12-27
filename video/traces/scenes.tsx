// AI Agents 18.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red receipt is the motif: a trace, one line a step. Blue = a model request, green = a tool call.
import type { FC } from 'react';
import {
  Bar, Bubble, CafeSet, Cup, EndCard, Entry, Guest, Laptop, Lock, LoopArrow, Mark, Memo, Missing, ModelHead, OrderPad, P, PackageBox, Put, Ranking, Receipt, RowCard, Scone, ScoreCard, ScoreDial, Server, SpecialsBoard, StepCard, Stopwatch, Strip, Thread, Wrench, lift, useSay,
  type PaperSceneDef, type ReceiptLine, type ThumbnailDef,
} from '@paper';

const RUN: ReceiptLine[] = [
  { text: 'the task' },
  { text: 'request 1', colour: P.blue, indent: 1 }, { text: 'get_menu', colour: P.leaf, indent: 1 },
  { text: 'request 2', colour: P.blue, indent: 1 }, { text: 'check latte', colour: P.leaf, indent: 1 },
  { text: 'request 3', colour: P.blue, indent: 1 }, { text: 'check scone', colour: P.leaf, indent: 1 },
  { text: 'answer', colour: P.blue, indent: 1 },
];
const Motif: FC = () => <Put x={1500} y={550} tilt={3} style={lift}><Receipt w={470} size={42} lines={RUN} /></Put>;

const ThreeTeas: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1510} y={740} at={0} style={lift}><Guest size={480} /></Put>
      {[340, 620, 900].map((x, i) => <Put key={x} x={x} y={690} at={say('for teas they', i * 0.25 - 0.1)} style={lift}><Cup size={250} colour={P.cream} /></Put>)}
      <Strip x={620} y={900} size={60} tone="red" tilt={-1} at={say('never ordered', -0.1)}>never ordered</Strip>
      <Put x={1430} y={300} at={say('Sure, three', -0.1)} tilt={-1}><Bubble size={54} tone="blue">Sure, three teas it is.</Bubble></Put>
    </>
  );
};

const Missing3: FC = () => {
  const say = useSay();
  return (
    <>
      {([['which tools?', 380, 'which tools', 0], ['what went in?', 960, 'what did it send', -0.1], ['what came back?', 1540, 'what came back', -0.1]] as const).map(([t, x, p, d]) => (
        <Put key={t} x={x} y={430} at={say(p, d)}><Missing w={500} h={400} size={50}>{t}</Missing></Put>
      ))}
      <Strip x={960} y={820} size={76} tone="red" tilt={-1.5} at={say('conversation is gone', -0.1)}>the conversation is gone</Strip>
    </>
  );
};

const OneTask: FC = () => {
  const say = useSay();
  const at = [say('from start'), say('from start', 0.3), say('from start', 0.5), say('from start', 0.7), say('to finish', -0.1), say('to finish', 0.1), say('to finish', 0.3), say('to finish', 0.5)];
  return (
    <>
      <Put x={560} y={530} at={0} tilt={-2} style={lift}><Receipt w={520} size={44} lines={RUN.map((l, i) => ({ ...l, at: at[i] }))} /></Put>
      <Strip x={1370} y={250} size={76} tone="red" tilt={1} at={say('need a trace', -0.1)}>a trace</Strip>
      <Put x={1370} y={600} at={say('timed steps', -0.4)} style={lift}><Stopwatch size={320} /></Put>
      <Strip x={1370} y={880} size={58} tone="cream" tilt={-1} at={say('timed steps', -0.1)}>timed steps</Strip>
    </>
  );
};

const OneSpan: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={190} size={76} tone="red" tilt={-1} at={say('a span', -0.1)}>a span</Strip>
      <Bar x={360} y={430} w={1200} h={170} colour={P.leaf} label="tool call" at={0} dur={24} />
      <Thread from={[360, 320]} to={[360, 600]} bend={0} tone="cream" width={10} at={say('a start', -0.1)} />
      <Thread from={[1560, 320]} to={[1560, 600]} bend={0} tone="cream" width={10} at={say('an end', -0.1)} />
      <Strip x={360} y={660} size={56} tone="cream" at={say('a start', 0)}>start</Strip>
      <Strip x={1560} y={660} size={56} tone="cream" at={say('an end', 0)}>end</Strip>
      <Put x={960} y={760} at={say('some details', -0.1)} tilt={1}><Memo w={760} size={54} colour={P.leaf} lines={[{ text: 'tool: check_stock' }, { text: 'input: scone', at: say('which tool', 0) }]} /></Put>
    </>
  );
};

const TaskSpan: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={640} y={520} at={0} style={lift}>
        <PackageBox w={900} h={660} name="the task">
          <div style={{ display: 'flex', gap: 40 }}><Missing w={370} h={380} size={54} colour={P.slate}>requests</Missing><Missing w={370} h={380} size={54} colour={P.slate}>tool calls</Missing></div>
        </PackageBox>
      </Put>
      <Strip x={640} y={930} size={52} tone="ink" tilt={-1} at={say('three kinds', -0.1)}>three kinds of span</Strip>
      <Put x={1500} y={600} at={say('for each customer', -0.2)} style={lift}><Guest size={380} /></Put>
      <Put x={1480} y={280} at={say('customer message', 0)} tilt={1}><Bubble size={50}>One message</Bubble></Put>
      <Strip x={1480} y={900} size={52} tone="red" tilt={1} at={say('customer message', 0.3)}>one task</Strip>
    </>
  );
};

const Inside: FC = () => {
  const say = useSay();
  return (
    <>
      <Bar x={200} y={240} w={1520} h={130} colour={P.slate} label="the task" at={0} dur={16} />
      {[230, 620, 1010, 1400].map((x, i) => <Bar key={x} x={x} y={450} w={230} h={130} colour={P.blue} label="ask" at={say('every time the model', i * 0.3 - 0.4)} />)}
      <Strip x={420} y={860} size={56} tone="ink" tilt={-1} at={say('is asked something', -0.1)}>model requests</Strip>
      {[470, 860, 1250].map((x, i) => <Bar key={x} x={x - 20} y={640} w={190} h={130} colour={P.leaf} label="tool" at={say('another one every', i * 0.3)} />)}
      <Strip x={1330} y={860} size={56} tone="green" tilt={1} at={say('tool is called', -0.1)}>tool calls</Strip>
    </>
  );
};

const wrap = { border: `16px solid ${P.red}`, boxSizing: 'border-box', borderRadius: 30, width: 420, height: 440 } as const;
const TwoWrappers: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={470} at={0} style={lift}><LoopArrow size={420} spin={1.2} /></Put>
      <Strip x={960} y={790} size={56} tone="cream" tilt={-1} at={say("the agent's loop", -0.1)}>the loop stays</Strip>
      <Put x={380} y={470} at={4} style={lift}><ModelHead size={260} /></Put>
      <Put x={1540} y={470} at={8} style={lift}><Wrench size={150} colour={P.steel} /></Put>
      <Put x={380} y={470} at={say('around the model', -0.2)} enter="stamp"><div style={wrap} /></Put>
      <Strip x={380} y={790} size={56} tone="red" tilt={1} at={say('around the model', 0)}>wrapper 1</Strip>
      <Put x={1540} y={470} at={say('runs the tools', -0.4)} enter="stamp"><div style={wrap} /></Put>
      <Strip x={1540} y={790} size={56} tone="red" tilt={-1} at={say('runs the tools', -0.2)}>wrapper 2</Strip>
    </>
  );
};

const OpenClose: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={420} at={say('opens a span', -0.5)} tilt={-2}><StepCard name="1. open" w={420} h={430} size={56} colour={P.red}><Stopwatch size={190} stopAt={0} /></StepCard></Put>
      <Put x={960} y={420} at={say('calls the original', -0.1)} tilt={1}><StepCard name="2. call" w={420} h={430} size={56} colour={P.blue}><ModelHead size={210} /></StepCard></Put>
      <Put x={1540} y={420} at={say('closes the span', -0.1)} tilt={-1}><StepCard name="3. close" w={420} h={430} size={56} colour={P.red}><Stopwatch size={190} spin={0} /></StepCard></Put>
      <Thread from={[605, 420]} to={[740, 420]} bend={0} width={14} arrow at={say('calls the original', -0.1)} />
      <Thread from={[1185, 420]} to={[1320, 420]} bend={0} width={14} arrow at={say('closes the span', -0.1)} />
      <Strip x={960} y={830} size={68} tone="cream" tilt={-1} at={say('the loop itself', -0.1)}>same loop as before</Strip>
    </>
  );
};

const Standard: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={440} at={0} tilt={-2} style={lift}><Receipt w={380} size={34} lines={RUN} /></Put>
      <Strip x={470} y={880} size={58} tone="red" tilt={-1} at={say('OpenTelemetry', -0.1)}>OpenTelemetry</Strip>
      {([[250, 0], [540, 0.35], [830, 0.7]] as const).map(([y, d]) => <Thread key={y} from={[640, 440]} to={[1270, y]} bend={0.05} width={9} at={say('many monitoring', d - 0.1)} />)}
      <Put x={1420} y={250} at={say('many monitoring', 0)} style={lift}><Server size={210} /></Put>
      <Put x={1420} y={540} at={say('many monitoring', 0.35)} style={lift}><ScoreDial size={250} hideScore /></Put>
      <Put x={1420} y={830} at={say('many monitoring', 0.7)} style={lift}><Laptop size={290} /></Put>
      <Strip x={980} y={140} size={48} tone="ink" tilt={1} at={say('open standard', -0.1)}>an open standard</Strip>
    </>
  );
};

const OneOrder: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={560} y={560} at={0} tilt={-1}><Bubble size={56}>Two lattes and a scone, please.</Bubble></Put>
      <Put x={360} y={830} at={say('two lattes', -0.1)} style={lift}><Cup size={210} /></Put>
      <Put x={600} y={830} at={say('two lattes', 0.2)} style={lift}><Cup size={210} /></Put>
      <Put x={890} y={840} at={say('a scone', -0.1)} style={lift}><Scone size={250} /></Put>
      <Put x={1310} y={390} at={say('four requests', -0.1)} tilt={-2}><ScoreCard w={380} size={170} value="4" label="requests" colour={P.blue} /></Put>
      <Put x={1580} y={730} at={say('three tool calls', -0.1)} tilt={2}><ScoreCard w={380} size={170} value="3" label="tool calls" colour={P.leaf} /></Put>
    </>
  );
};

const Follow: FC = () => {
  const say = useSay();
  const at = [0, say('read the menu', -0.5), say('read the menu', -0.1), say('then checked', -0.2), say('checked the lattes', 0)];
  return (
    <>
      <Put x={450} y={510} at={0} tilt={-1.5} style={lift}><Receipt w={560} size={48} lines={RUN.slice(0, 5).map((l, i) => ({ ...l, at: at[i], mark: false }))} /></Put>
      <Put x={1080} y={420} at={say('read the menu', 0)} tilt={1} style={lift}><SpecialsBoard size={360} /></Put>
      <Put x={1550} y={330} at={say('checked the lattes', 0)} style={lift}><Cup size={300} /></Put>
      <Strip x={1540} y={620} size={80} tone="red" tilt={-1} at={say('forty left', -0.1)}>40 left</Strip>
    </>
  );
};

const NoScone: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={430} at={0} outAt={say('there were none', 0)} style={lift}><Scone size={430} /></Put>
      <Put x={400} y={430} at={say('there were none', 0)} enter="fade" style={lift}><Scone size={430} gone /></Put>
      <Strip x={400} y={720} size={70} tone="red" tilt={-1} at={say('there were none', 0.1)}>0 left</Strip>
      <Put x={960} y={680} at={say('asked the customer', -0.4)} style={lift}><ModelHead size={300} /></Put>
      <Put x={960} y={350} at={say('asked the customer', 0)} tilt={-1}><Bubble size={52}>No scone. What now?</Bubble></Put>
      <Put x={1560} y={440} at={say('no order was', -0.3)} tilt={2} style={lift}><OrderPad w={400} /></Put>
      <Strip x={1560} y={790} size={60} tone="cream" tilt={1} at={say('no order was', 0)}>no order</Strip>
    </>
  );
};

const Tokens: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={860} y={500} at={0} tilt={-0.6}><Ranking head="Tokens read / written" w={1160} size={72} colour={P.blue} rows={[['request 1', '707 / 190'], ['request 2', '952 / 152'], ['request 3', '1120 / 128'], ['request 4', '1265 / 318']].map(([name, score], i) => ({ name, score, at: say('how many tokens', i * 0.35), mark: false }))} /></Put>
      <Mark x={1620} y={690} ok size={190} at={say('stopped with', -0.1)} />
      <Strip x={1620} y={910} size={52} tone="green" tilt={-1} at={say('an answer', -0.1)}>an answer</Strip>
    </>
  );
};

const HalfStory: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={530} at={0} tilt={-1.5} style={lift}><Receipt w={540} size={45} lines={RUN.map((l, i) => (l.colour === P.leaf ? { ...l, at: say('tool calls', i * 0.12 - 0.2) } : l))} /></Put>
      <Strip x={1360} y={300} size={60} tone="cream" tilt={-1} at={say('record the model', -0.1)}>only the requests?</Strip>
      <Put x={1360} y={560} at={say('tool calls', -0.1)} style={lift}><Wrench size={150} colour={P.leaf} /></Put>
      <Strip x={1360} y={830} size={76} tone="red" tilt={1} at={say('half of the', -0.1)}>half of the story</Strip>
    </>
  );
};

const LooseSteps: FC = () => {
  const say = useSay();
  const go = say('belong together', -0.5);
  return (
    <>
      <Bar x={180} y={250} w={1560} h={140} colour={P.red} label="the task" at={say('span for the task', -0.1)} dur={16} />
      {([[380, 800, -9, P.blue, 'ask', 310], [760, 560, 7, P.leaf, 'tool', 740], [1130, 850, -5, P.blue, 'ask', 1170], [1520, 600, 10, P.leaf, 'tool', 1600]] as const).map(([x, y, r, c, t, to], i) => (
        <Put key={x} x={x} y={y} at={i * 3} tilt={r} outAt={go} style={lift}><Entry w={290} h={130} size={56} colour={c}>{t}</Entry></Put>
      ))}
      {([[330, P.blue, 'ask'], [750, P.leaf, 'tool'], [1170, P.blue, 'ask'], [1590, P.leaf, 'tool']] as const).map(([x, c, t]) => <Put key={x} x={x} y={430} at={go} style={lift}><Entry w={290} h={130} size={56} colour={c}>{t}</Entry></Put>)}
      <Strip x={960} y={760} size={68} tone="ink" tilt={-1} at={go + 8}>now they belong together</Strip>
    </>
  );
};

const Decide: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={480} at={0} tilt={-2}><RowCard head="Tool input" w={760} colour={P.leaf} rows={[{ k: 'item' }, { k: 'name', mark: true, at: say('names and', -0.1) }, { k: 'address', mark: true, at: say('and addresses', 0.2) }]} /></Put>
      <Put x={1410} y={420} at={say('decide on purpose', -0.2)} style={lift}><Lock size={290} colour={P.red} /></Put>
      <Strip x={1410} y={760} size={64} tone="cream" tilt={-1} at={say('what you keep', -0.1)}>what do you keep?</Strip>
    </>
  );
};

const GoodOnes: FC = () => {
  const say = useSay();
  const tones = [P.slate, P.blue, P.leaf, P.blue, P.leaf, P.blue].map((colour, i) => ({ colour, indent: i ? 1 : 0 }));
  return (
    <>
      {[330, 720, 1110].map((x, i) => <div key={x}><Put x={x} y={430} at={i * 6} tilt={i - 1} style={lift}><Receipt w={310} size={40} head="good" colour={P.green} lines={tones} /></Put><Mark x={x} y={810} ok size={150} at={say('good traces', i * 0.2)} /></div>)}
      <Put x={1580} y={430} at={say('recognize a bad', -0.2)} tilt={3} style={lift}><Receipt w={310} size={40} head="bad" lines={[...tones.slice(0, 3), { colour: P.red, indent: 1 }, { colour: P.red, indent: 1 }, { colour: P.red, indent: 1 }]} /></Put>
      <Mark x={1580} y={810} size={140} at={say('a bad one', 0.1)} />
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={530} at={0} style={lift}><Receipt w={540} size={46} lines={RUN.map((l, i) => ({ ...l, mark: false, at: i ? say('you can follow', i * 0.16 - 0.2) : say('that task', -0.2) }))} /></Put>
      <Strip x={335} y={345} size={52} tone="ink" tilt={-1} at={say('first request', -0.1)}>first request</Strip>
      <Thread from={[590, 345]} to={[685, 345]} bend={0} width={9} arrow at={say('first request', 0.1)} />
      <Strip x={1560} y={890} size={54} tone="red" tilt={1} at={say('final answer', -0.1)}>final answer</Strip>
      <Thread from={[1325, 887]} to={[1225, 885]} bend={0} width={9} arrow at={say('final answer', 0.1)} />
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1590} y={560} at={6} tilt={3} style={lift}><Receipt w={380} size={34} lines={RUN} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: ThreeTeas, push: true },
  { Scene: Missing3, ground: 'night' },
  { Scene: OneTask, ground: 'wood' },
  { Scene: OneSpan, ground: 'blueprint' },
  { Scene: TaskSpan },
  { Scene: Inside, ground: 'map' },
  { Scene: TwoWrappers, ground: 'blueprint' },
  { Scene: OpenClose, ground: 'wood' },
  { Scene: Standard, ground: 'map' },
  { Scene: OneOrder, push: true },
  { Scene: Follow },
  { Scene: NoScone, ground: 'wood' },
  { Scene: Tokens, ground: 'blueprint' },
  { Scene: HalfStory, ground: 'dark' },
  { Scene: LooseSteps },
  { Scene: Decide, ground: 'night' },
  { Scene: GoodOnes, ground: 'wood' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 18.1',
  title: 'What did your agent ==really do?==',
  Art: () => <Motif />,
};
