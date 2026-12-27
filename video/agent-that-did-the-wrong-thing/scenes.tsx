// AI Agents 18.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red footprint is the motif: the first wrong step. The other footprints are the steps of the trace. Cream cups = teas.
import type { FC } from 'react';
import {
  Barrier, Bubble, CafeSet, CardBox, CodeLaptop, Cup, Dots, EndCard, Entry, Footprint, Guest, LoopArrow, Magnifier, Mark, Memo, Missing, ModelHead, OrderPad, P, PlanBoard, Put, Question, Ring, RowCard, SearchBox, StepCard, Strip, Tag, TerminalWindow, Thread, Till, ToolLabel, TrafficLight, Tray, Wrench, lift, useSay, useScene,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const WALK: [number, number, number][] = [[1290, 850, 24], [1440, 660, 20], [1420, 400, 14], [1600, 230, 18]];
const Motif: FC = () => (
  <>
    {WALK.map(([x, y, r], i) => <Put key={y} x={x} y={y} tilt={r} style={lift}><Footprint size={i === 2 ? 330 : 230} flip={i % 2 === 1} colour={i === 2 ? P.red : P.slate} /></Put>)}
  </>
);
const Tea: FC<{ size?: number }> = ({ size = 230 }) => <Cup size={size} colour={P.cream} />;

const TwoThenThree: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1480} y={760} at={0} style={lift}><Guest size={440} /></Put>
      <Put x={1390} y={230} at={say('two teas', -0.2)} tilt={-1}><Bubble size={54}>Two teas, please.</Bubble></Put>
      <Put x={1440} y={430} at={say('Actually, make', -0.1)} tilt={1}><Bubble size={54}>Actually, make that three.</Bubble></Put>
      <Put x={560} y={690} at={say('The replies sound', -0.2)} style={lift}><ModelHead size={330} /></Put>
      <Mark x={830} y={600} ok size={150} at={say('sound right', 0)} />
    </>
  );
};

const FiveTeas: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={390} y={470} at={0} style={lift}><Till size={430} /></Put>
      <Strip x={900} y={330} size={56} tone="cream" tilt={-1} at={say('two orders', -0.1)}>order 1</Strip>
      {[1190, 1420].map((x, i) => <Put key={x} x={x} y={320} at={say('one for two', i * 0.2 - 0.1)} style={lift}><Tea size={210} /></Put>)}
      <Strip x={900} y={590} size={56} tone="cream" tilt={1} at={say('two orders', 0.2)}>order 2</Strip>
      {[1190, 1420, 1650].map((x, i) => <Put key={x} x={x} y={580} at={say('one for three', i * 0.2 - 0.1)} style={lift}><Tea size={210} /></Put>)}
      <Strip x={1290} y={850} size={90} tone="red" tilt={-1.5} at={say('five teas', -0.1)}>5 teas</Strip>
    </>
  );
};

const NoError: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={720} y={500} at={0}><TerminalWindow w={1080} h={560} title="log" size={64}><LogLines a={say('nothing crashed', -0.1)} b={say('no error was', -0.1)} /></TerminalWindow></Put>
      <Put x={1560} y={430} at={say("didn't warn", -0.2)} style={lift}><TrafficLight size={560} lit="green" /></Put>
      <Strip x={1500} y={840} size={56} tone="cream" tilt={-1} at={say("didn't warn", 0.2)}>all quiet</Strip>
    </>
  );
};
const LogLines: FC<{ a: number; b: number }> = ({ a, b }) => {
  const { frame } = useScene();
  return <><div style={{ opacity: frame >= a ? 1 : 0 }}>crashes: none</div><div style={{ opacity: frame >= b ? 1 : 0 }}>errors: none</div></>;
};

const GoBack: FC = () => {
  const say = useSay();
  const xs = [1180, 1005, 830, 655];
  return (
    <>
      <Put x={1640} y={330} at={0} style={lift}><Tea size={210} /></Put>
      <Strip x={1590} y={510} size={52} tone="cream" tilt={1} at={3}>wrong result</Strip>
      {xs.map((x, i) => <Put key={x} x={x} y={i % 2 ? 330 : 490} tilt={90} at={say('go back through', i * 0.3)} style={lift}><Footprint size={220} flip={i % 2 === 1} colour={P.steel} /></Put>)}
      <Put x={360} y={430} tilt={90} at={say('the first step', -0.2)} style={lift}><Footprint size={330} /></Put>
      <Thread from={[1500, 740]} to={[380, 740]} bend={0} width={14} arrow at={say('go back through', -0.1)} dur={40} />
      <Strip x={440} y={870} size={64} tone="red" tilt={-1} at={say('that was wrong', -0.1)}>first wrong step</Strip>
    </>
  );
};

const FirstFine: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={560} y={180} size={56} tone="ink" tilt={-1} at={0}>first message</Strip>
      <Put x={560} y={410} at={say('checked the stock', -0.1)}><Entry w={780} h={150} size={60} colour={P.leaf}>checked the stock</Entry></Put>
      <Mark x={1060} y={410} ok size={140} at={say('checked the stock', 0.4)} />
      <Put x={560} y={650} at={say('placed one order', -0.1)}><Entry w={780} h={150} size={60} colour={P.leaf}>placed one order</Entry></Put>
      <Mark x={1060} y={650} ok size={140} at={say('placed one order', 0.4)} />
      <Put x={1510} y={520} at={say('for two teas', -0.3)} tilt={2} style={lift}><OrderPad w={480} lines={[{ text: '2 × tea' }]} /></Put>
    </>
  );
};

const WrongStep: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={500} at={0} tilt={-1.5} style={lift}><OrderPad w={620} lines={[{ text: '2 × tea' }, { text: '3 × tea', at: say('this time for', 0) }]} /></Put>
      <Strip x={1330} y={260} size={56} tone="cream" tilt={-1} at={say('adds a new order', -0.1)}>a new order</Strip>
      <Thread from={[1080, 300]} to={[790, 440]} bend={0.1} width={12} arrow at={say('adds a new order', 0.1)} />
      <Put x={1330} y={570} tilt={14} at={say('this is the first', -0.1)} style={lift}><Footprint size={400} /></Put>
      <Strip x={1330} y={890} size={62} tone="red" tilt={1} at={say('first wrong step', -0.1)}>first wrong step</Strip>
    </>
  );
};

const WhyThat: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1230} y={510} at={0} tilt={1} style={lift}><PlanBoard w={900} size={64} lines={[{ text: 'instructions', at: say('possible causes', -0.2), markAt: say('Did the instructions', 0) }, { text: 'tool description', at: say('possible causes', 0) }, { text: 'tool result', at: say('possible causes', 0.2) }, { text: 'search', at: say('possible causes', 0.4) }, { text: 'model', at: say('possible causes', 0.6) }]} /></Put>
      <Put x={420} y={440} at={3} style={lift}><Question size={290} /></Put>
      <Strip x={420} y={840} size={58} tone="cream" tilt={-1} at={say('in order', -0.1)}>in this order</Strip>
    </>
  );
};

const MoreCauses: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={430} at={0} tilt={-2} style={lift}><ToolLabel w={440} rows={4} lines={[{ text: 'place_order' }]} /></Put>
      <Strip x={400} y={840} size={52} tone="ink" tilt={-1} at={say('description say', -0.1)}>description?</Strip>
      <Put x={960} y={470} at={say('an earlier result', -0.1)} style={lift}><Tray size={480} /></Put>
      <Put x={960} y={350} at={say('an earlier result', 0.1)}><Tag size={300} text="60 left" /></Put>
      <Strip x={960} y={840} size={52} tone="ink" tilt={1} at={say('mislead the', -0.1)}>result?</Strip>
      <Put x={1520} y={440} at={say('did a search', -0.1)}><SearchBox text="tea" w={470} size={72} /></Put>
      <Strip x={1520} y={840} size={52} tone="ink" tilt={-1} at={say('wrong passage', -0.1)}>search?</Strip>
    </>
  );
};

const ModelLast: FC = () => {
  const say = useSay();
  return (
    <>
      {['instructions', 'description', 'result', 'search'].map((t, i) => (
        <div key={t}><Put x={430} y={240 + i * 180} at={i * 4}><Entry w={520} h={130} size={56}>{t}</Entry></Put><Mark x={800} y={240 + i * 180} ok size={120} at={say('that was clear', i * 0.12 - 0.3)} /></div>
      ))}
      <Put x={1390} y={430} at={say('blame the model', -0.2)} style={lift}><ModelHead size={420} /></Put>
      <Strip x={1390} y={800} size={68} tone="red" tilt={-1} at={say('blame the model', 0.1)}>last of all</Strip>
    </>
  );
};

const NeverSaid: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={430} at={0} tilt={-1.5}><RowCard head="Instructions" w={620} colour={P.green} rows={[{ k: 'greet' }, { k: 'check the stock' }]} /></Put>
      <Put x={500} y={810} at={say('about corrections', -0.2)}><Missing w={620} h={150} size={54}>corrections?</Missing></Put>
      <Put x={1360} y={410} at={say('the description never', -0.1)} tilt={1.5} style={lift}><ToolLabel w={520} rows={3} lines={[{ text: 'place_order' }, { text: 'Order an item' }]} /></Put>
      <Put x={1360} y={870} at={say('adds a new order', -0.3)}><Missing w={760} h={150} size={54}>each call adds one?</Missing></Put>
    </>
  );
};

const NoTool: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={430} at={0} tilt={-1}><StepCard name="check stock" w={440} h={430} size={54} colour={P.leaf}><Magnifier size={200} /></StepCard></Put>
      <Put x={960} y={430} at={4} tilt={1}><StepCard name="place order" w={440} h={430} size={54} colour={P.leaf}><OrderPad w={230} /></StepCard></Put>
      <Put x={1540} y={430} at={say('changing an order', -0.2)}><Missing w={440} h={430} size={50}>change order</Missing></Put>
      <Strip x={960} y={830} size={66} tone="red" tilt={-1} at={say('had no way', -0.1)}>no way to do it right</Strip>
    </>
  );
};

const TheFix: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={490} at={0} tilt={-1.5} style={lift}><ToolLabel w={660} rows={4} lines={[{ text: 'place_order' }, { text: 'Each call adds', at: say('each call adds', -0.1), mark: true }, { text: 'a NEW order.', at: say('each call adds', 0.2), mark: true }]} /></Put>
      <Put x={1400} y={420} at={say('a second tool', -0.1)} tilt={8} style={lift}><Wrench size={210} colour={P.red} /></Put>
      <Strip x={1400} y={830} size={66} tone="red" tilt={1} at={say('changes one', -0.1)}>change order</Strip>
    </>
  );
};

const Again: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1480} y={500} at={say('changed its first', -0.6)} tilt={2} style={lift}><Memo w={560} size={80} colour={P.red} lines={[{ text: 'order 1' }, { text: '2 × tea', strikeAt: say('changed its first', 0.1) }, { text: '3 × tea', at: say('changed its first', 0.5), mark: true }]} /></Put>
      <Put x={620} y={560} at={0} tilt={-1}><Bubble size={54}>Actually, make that three.</Bubble></Put>
      {[350, 620, 890].map((x, i) => <Put key={x} x={x} y={800} at={say('for three teas', i * 0.2 - 0.3)} style={lift}><Tea size={230} /></Put>)}
      <Strip x={1480} y={860} size={62} tone="red" tilt={-1} at={say('had one order', -0.1)}>one order</Strip>
    </>
  );
};

const FiveRuns: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={220} size={64} tone="cream" tilt={-1} at={0}>same conversation</Strip>
      <Put x={960} y={450} at={say('five more times', -0.3)} enter="fade"><Dots size={190} gap={0.35} marks={[1, 1, 1, 1, 1]} at={say('five more times', -0.2)} step={7} /></Put>
      {[720, 960, 1200].map((x, i) => <Put key={x} x={x} y={760} at={say('three teas every', i * 0.15 - 0.2)} style={lift}><Tea size={200} /></Put>)}
      <Strip x={960} y={930} size={54} tone="red" tilt={1} at={say('every time', -0.1)}>every time</Strip>
    </>
  );
};

const NeverOrdered: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={650} at={0} style={lift}><ModelHead size={360} /></Put>
      <Strip x={1390} y={160} size={52} tone="cream" tilt={1} at={say('more than one', -0.1)}>a second mistake</Strip>
      <Put x={600} y={300} at={say('sometimes confirmed', -0.1)} tilt={-1}><Bubble size={60}>Two teas are ordered.</Bubble></Put>
      <Put x={1390} y={510} at={say('confirmed an order', 0.4)} tilt={2} style={lift}><OrderPad w={480} /></Put>
      <Strip x={1390} y={900} size={64} tone="red" tilt={-1} at={say('never placed', -0.1)}>never placed</Strip>
    </>
  );
};

const CodeCheck: FC = () => {
  const say = useSay();
  return (
    <>
      <Thread from={[180, 780]} to={[1740, 780]} bend={0} tone="ink" width={12} at={0} dur={20} />
      <Put x={420} y={620} at={say('stop a reply', -0.6)} tilt={-1}><Bubble size={56}>Ordered!</Bubble></Put>
      <Put x={930} y={350} at={3} style={lift}><CodeLaptop size={380} /></Put>
      <Strip x={930} y={560} size={50} tone="ink" tilt={1} at={say('knows whether', -0.1)}>was it placed?</Strip>
      <Put x={930} y={705} at={say('stop a reply', -0.1)} style={lift}><Barrier size={330} /></Put>
      <Put x={1550} y={590} at={6} style={lift}><Guest size={360} /></Put>
      <Strip x={930} y={920} size={60} tone="red" tilt={-1} at={say("there isn't one", -0.1)}>no order, no reply</Strip>
    </>
  );
};

const KeepTest: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={620} at={0} style={lift}><CardBox size={600} label="tests" /></Put>
      <Put x={560} y={200} at={say('as a test', -0.1)} tilt={-2}><Memo w={660} size={60} colour={P.red} lines={[{ text: 'expected: 3 teas', at: say('three teas', -0.1), mark: true }]} /></Put>
      <Put x={1410} y={440} at={say('run the whole', -0.2)} style={lift}><LoopArrow size={420} spin={1.4} /></Put>
      <Strip x={1410} y={810} size={62} tone="cream" tilt={1} at={say('whole suite', -0.1)}>run all of them</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  const xs = [250, 490, 1390, 1630];
  return (
    <>
      {xs.map((x, i) => <Put key={x} x={x} y={i % 2 ? 380 : 530} tilt={90} at={say('Follow the trace', (3 - i) * 0.2)} style={lift}><Footprint size={210} flip={i % 2 === 1} colour={P.slate} /></Put>)}
      <Put x={935} y={450} tilt={90} at={0} style={lift}><Footprint size={360} /></Put>
      <Ring x={935} y={450} r={170} ry={270} at={say('first wrong step', 0)} />
      <Strip x={935} y={740} size={76} tone="red" tilt={-1} at={say('ask why it', -0.1)}>why?</Strip>
      <Strip x={935} y={900} size={54} tone="ink" tilt={1} at={say('before you fix', -0.1)}>then fix it</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1610} y={620} at={6} tilt={16} style={lift}><Footprint size={520} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: TwoThenThree, push: true },
  { Scene: FiveTeas, ground: 'wood' },
  { Scene: NoError, ground: 'dark' },
  { Scene: GoBack, ground: 'night' },
  { Scene: FirstFine },
  { Scene: WrongStep, ground: 'wood' },
  { Scene: WhyThat, ground: 'blueprint' },
  { Scene: MoreCauses },
  { Scene: ModelLast, ground: 'night' },
  { Scene: NeverSaid, ground: 'wood' },
  { Scene: NoTool, ground: 'blueprint' },
  { Scene: TheFix },
  { Scene: Again, push: true },
  { Scene: FiveRuns, ground: 'night' },
  { Scene: NeverOrdered, ground: 'dark' },
  { Scene: CodeCheck, ground: 'map' },
  { Scene: KeepTest, ground: 'wood' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 18.2',
  title: 'Where did your agent ==go wrong?==',
  Art: () => <Motif />,
};
