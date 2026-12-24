// AI Agents 1.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
// The model is a blue machine head, your code a laptop, the shop a till; the red order ticket is the motif.
import type { FC, ReactNode } from 'react';
import {
  Bubble, CafeSet, Clipboard, CodeLaptop, Cup, EndCard, Envelope, Figure, FileSheet, Half, ModelHead, Note, P, Phone, Put,
  Question, Scone, Slip, Stamp, StepCard, Strike, Strip, Tag, Thread, Ticket, Till, Wrench, useScene,
  type PaperSceneDef, type Point, type ThumbnailDef,
} from '@paper';

const lift = { filter: 'drop-shadow(0 9px 12px rgba(30,20,12,.42))' };
const Order: FC<{ size: number }> = ({ size }) => <Ticket size={size} label="order" sub="2 lattes" />;

/** A red cross, for what the model cannot do. */
const Cross: FC<{ x: number; y: number; at: number; size?: number }> = ({ x, y, at, size = 120 }) => (
  <Put x={x} y={y} at={at} enter="stamp">
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={P.red} strokeWidth={4} strokeLinecap="round"><path d="M4 4l16 16M20 4L4 20" /></svg>
  </Put>
);

/** The chat on the phone's screen (110 × 178 at 10,26). */
const Chat: FC<{ reply?: boolean }> = ({ reply }) => (
  <g transform="translate(10 26)">
    <rect width="110" height="178" fill="#f7f6f1" />
    <rect x="30" y="16" width="70" height="40" rx="10" fill={P.red} />
    <path d="M40 30h50M40 42h32" stroke={P.cream} strokeWidth="5" />
    {reply && <><rect x="10" y="72" width="76" height="52" rx="10" fill={P.blue} /><path d="M20 87h56M20 98h48M20 109h30" stroke={P.cream} strokeWidth="5" /></>}
  </g>
);

const Motif: FC = () => <Put x={1490} y={540} tilt={5} style={lift}><Order size={400} /></Put>;

const ChatOrder: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1500} y={650} at={cue(0, 1.8)} tilt={3} style={lift}><Phone size={270}><Chat /></Phone></Put>
      <Put x={1390} y={220} at={cue(1, 0.5)} tilt={-1.5}><Bubble w={700} size={54} side="right">Two lattes and a scone, please.</Bubble></Put>
    </>
  );
};

const FourThings: FC = () => {
  const { cue } = useScene();
  const x = [290, 735, 1180, 1625];
  const at = [cue(0, 0.9), cue(0, 2.3), cue(1, 0), cue(1, 1.5)];
  return (
    <>
      {[1, 2, 3].map((i) => <Thread key={i} from={[x[i - 1], 440]} to={[x[i], 440]} bend={0.12} at={at[i] - 6} />)}
      <Put x={x[0]} y={470} at={at[0]} tilt={-3} style={lift}><Clipboard size={230} colour={P.slate} /></Put>
      <Note x={x[0]} y={730} size={44} at={at[0] + 5}>the menu</Note>
      <Put x={x[1]} y={480} at={at[1]} style={lift}><Scone size={320} /></Put>
      <Note x={x[1]} y={730} size={44} at={at[1] + 5}>any left?</Note>
      <Put x={x[2]} y={470} at={at[2]} tilt={4} style={lift}><Order size={240} /></Put>
      <Note x={x[2]} y={730} size={44} at={at[2] + 5}>the order</Note>
      <Put x={x[3]} y={470} at={at[3]} tilt={-4} style={lift}><Tag size={310} text="€ ?" /></Put>
      <Note x={x[3]} y={730} size={44} at={at[3] + 5}>the cost</Note>
    </>
  );
};

const ModelAlone: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Put x={480} y={620} at={0} style={lift}><ModelHead size={420} /></Put>
      <Note x={480} y={915} size={42} at={5}>a language model</Note>
      <Put x={560} y={240} at={cue(1, 0.1)} tilt={-2}><Bubble size={52}>a written reply</Bubble></Put>
      <Put x={1080} y={520} at={cue(1, 1.6)} tilt={-3} style={lift}><Clipboard size={270} colour={P.slate} /></Put>
      <Note x={1080} y={790} size={42} at={cue(1, 1.9)}>stock list</Note>
      <Cross x={1080} y={530} at={cue(2, 0.3)} size={190} />
      <Put x={1550} y={540} at={cue(2, 1.1)} tilt={2} style={lift}><Till size={350} /></Put>
      <Note x={1550} y={790} size={42} at={cue(2, 1.4)}>the till</Note>
      <Cross x={1550} y={540} at={cue(2, 2.3)} size={190} />
    </>
  );
};

const Guess: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Put x={520} y={330} at={0} tilt={-2}><Bubble size={60}>Any scones left?</Bubble></Put>
      <Put x={1310} y={610} at={8} style={lift}><ModelHead size={440} /></Put>
      <Put x={1660} y={330} at={cue(1, 0.3)} tilt={10}><Question size={170} /></Put>
      <Strip x={520} y={600} size={62} tone="red" tilt={-1.5} at={cue(1, 0.5)}>a guess</Strip>
      <Strip x={520} y={770} size={52} tone="cream" tilt={1} at={cue(1, 1.4)}>or “I don’t know”</Strip>
    </>
  );
};

const Turn: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Thread from={[690, 590]} to={[1210, 590]} bend={0} width={10} at={cue(1, 0.3)} />
      <Put x={500} y={600} at={0} style={lift}><ModelHead size={390} /></Put>
      <Put x={600} y={210} at={cue(0, 1.2)} tilt={-1.5}><Bubble size={52}>Check the stock first.</Bubble></Put>
      <Put x={1430} y={600} at={cue(1, 0.1)} style={lift}><CodeLaptop size={520} /></Put>
      <Note x={1430} y={850} size={42} at={cue(1, 0.7)}>a program that does it</Note>
      <Strip x={700} y={945} size={72} tone="red" tilt={-1.5} at={cue(1, 2.9)}>an AI agent</Strip>
    </>
  );
};

const Tool: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Put x={470} y={520} at={0} style={lift}><CodeLaptop size={620} /></Put>
      <Note x={470} y={810} size={44} at={5}>your code</Note>
      <Thread from={[800, 480]} to={[1190, 480]} bend={0.1} tone="cream" width={8} at={cue(0, 1.2)} />
      <Put x={1300} y={470} at={cue(0, 1.5)} tilt={24} style={lift}><Wrench size={170} /></Put>
      <Slip x={1300} y={795} size={62} at={cue(1, 0.6)}>a function in your code</Slip>
      <Note x={1300} y={925} size={42} at={cue(1, 2.1)}>the model may ask you to run it</Note>
    </>
  );
};

const ThreeTools: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Slip x={960} y={160} size={64} at={0}>the café’s tools</Slip>
      <Put x={380} y={560} at={cue(0, 1.5)} tilt={-2}><StepCard name="get_menu" mono w={470} h={500} size={52}><Clipboard size={210} colour={P.slate} /></StepCard></Put>
      <Put x={960} y={580} at={cue(1, 0)} tilt={1.5}><StepCard name="check_stock" mono w={470} h={500} size={52} colour={P.marker}><Scone size={310} /></StepCard></Put>
      <Put x={1540} y={560} at={cue(1, 2.5)} tilt={-1.5}><StepCard name="place_order" mono w={470} h={500} size={52} colour={P.red}><Order size={220} /></StepCard></Put>
    </>
  );
};

const OnlyAsks: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={390} y={480} at={0} style={lift}><ModelHead size={330} /></Put>
        <Put x={700} y={480} at={6} tilt={20} style={lift}><Wrench size={120} /></Put>
        <Strip x={490} y={800} size={48} tone="cream" tilt={-1} at={10}>the model runs it</Strip>
        <Strike x={490} y={800} w={640} at={cue(0, 3.4)} />
      </Half>
      <Half side="right" kind="paper" at={cue(0, 3.3)}>
        <Put x={1430} y={250} at={cue(0, 3.5)} tilt={2}><Bubble size={48}>Please run check_stock</Bubble></Put>
        <Put x={1430} y={560} at={cue(1, 0)} style={lift}><CodeLaptop size={450} /></Put>
        <Strip x={1430} y={800} size={48} tone="red" tilt={1} at={cue(1, 0.5)}>your code runs it</Strip>
        <Note x={1430} y={920} size={42} at={cue(1, 2)}>and checks the request first</Note>
      </Half>
    </>
  );
};

const [M, L]: Point[] = [[560, 640], [1360, 640]];
const Loop: FC<{ at: number; back: number }> = ({ at, back }) => (
  <>
    <Thread from={[M[0] + 150, 470]} to={[L[0] - 150, 470]} bend={0.28} width={10} arrow at={at} />
    <Thread from={[L[0] - 150, 830]} to={[M[0] + 150, 830]} bend={0.28} width={10} arrow at={back} />
  </>
);
const TheLoop: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Slip x={620} y={185} size={64} tilt={-2} at={cue(1, 0.6)}>first the stock</Slip>
      <Slip x={1300} y={185} size={64} tilt={1.5} at={cue(1, 2.2)}>then the order</Slip>
      <Loop at={cue(2, 0.2)} back={cue(2, 0.7)} />
      <Put x={M[0]} y={M[1]} at={0} style={lift}><ModelHead size={300} /></Put>
      <Put x={L[0]} y={L[1]} at={5} style={lift}><CodeLaptop size={390} /></Put>
      <Strip x={960} y={650} size={62} tone="red" tilt={-2} at={cue(2, 1)}>the loop</Strip>
    </>
  );
};

const Send: FC = () => {
  const { cue } = useScene();
  const [a, b]: Point[] = [[650, 540], [1310, 540]];
  return (
    <>
      <Thread from={a} to={b} bend={0.12} tone="cream" width={8} arrow at={cue(0, 1.5)} />
      <Put x={370} y={510} at={0} style={lift}><CodeLaptop size={500} /></Put>
      <Note x={370} y={760} size={44} at={5}>your code</Note>
      <Put x={1520} y={500} at={4} style={lift}><ModelHead size={350} /></Put>
      <Note x={1520} y={760} size={44} at={9}>the model</Note>
      <Put x={800} y={245} at={cue(1, 0.3)} tilt={-4} style={lift}><Envelope size={230} /></Put>
      <Note x={800} y={395} size={40} at={cue(1, 0.6)}>the message</Note>
      <Put x={1140} y={225} at={cue(1, 1.7)} tilt={12} style={lift}><Wrench size={92} /></Put>
      <Note x={1140} y={395} size={40} at={cue(1, 1.9)}>the tool list</Note>
    </>
  );
};

const Lookups: FC = () => {
  const { cue } = useScene();
  const x = [320, 960, 1600];
  return (
    <>
      <Thread from={[x[0] + 170, 470]} to={[x[1] - 210, 470]} bend={0.1} tone="cream" width={8} arrow at={cue(0, 2.1)} />
      <Thread from={[x[1] + 210, 470]} to={[x[2] - 190, 470]} bend={0.1} tone="cream" width={8} arrow at={cue(1, 0.2)} />
      <Thread from={[x[2] - 190, 610]} to={[x[1] + 210, 610]} bend={0.1} width={8} arrow at={cue(1, 1.2)} />
      <Thread from={[x[1] - 210, 610]} to={[x[0] + 170, 610]} bend={0.1} width={8} arrow at={cue(1, 1.7)} />
      <Put x={x[0]} y={540} at={0} style={lift}><ModelHead size={290} /></Put>
      <Put x={x[1]} y={540} at={4} style={lift}><CodeLaptop size={390} /></Put>
      <Put x={x[2]} y={540} at={8} style={lift}><Till size={330} /></Put>
      <Note x={x[0]} y={790} size={42} at={3}>the model</Note>
      <Note x={x[1]} y={790} size={42} at={7}>your code</Note>
      <Note x={x[2]} y={790} size={42} at={11}>the shop</Note>
      <Slip x={x[0] - 20} y={250} size={50} tilt={-2} at={cue(0, 3.6)}>lattes?</Slip>
      <Slip x={x[0] + 270} y={250} size={50} tilt={2} at={cue(0, 4.2)}>scones?</Slip>
      <Strip x={1280} y={920} size={50} tone="red" tilt={-1} at={cue(1, 1.5)}>results come back</Strip>
    </>
  );
};

const CameBack: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Put x={270} y={330} at={0} style={lift}><Cup size={250} /></Put>
      <Figure x={590} y={330} to={40} at={cue(0, 0.5)} dur={16} size={260} tone="ink" />
      <Put x={270} y={740} at={cue(0, 1.5)} style={lift}><Scone size={290} gone /></Put>
      <Figure x={590} y={740} to={0} at={cue(0, 1.8)} dur={2} size={260} />
      <Thread from={[790, 535]} to={[1120, 580]} bend={0.1} width={8} arrow at={cue(1, 0.2)} />
      <Put x={1390} y={660} at={cue(1, 0.3)} style={lift}><ModelHead size={400} /></Put>
      <Put x={1360} y={270} at={cue(1, 3)} tilt={-1.5}><Bubble size={56}>Order two lattes.</Bubble></Put>
    </>
  );
};

const GoesThrough: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Thread from={[590, 520]} to={[800, 520]} bend={0.1} width={8} arrow at={cue(1, 0)} />
      <Thread from={[1150, 520]} to={[1380, 520]} bend={0.1} width={8} arrow at={cue(2, 0.2)} />
      <Put x={370} y={510} at={0} style={lift}><Till size={410} text="7.00" /></Put>
      <Slip x={370} y={800} size={54} tilt={-1.5} at={cue(0, 1.3)}>order 1 · €7.00</Slip>
      <Put x={970} y={530} at={cue(1, 0.1)} style={lift}><ModelHead size={310} /></Put>
      <Note x={970} y={800} size={42} at={cue(1, 0.8)}>nothing more to ask for</Note>
      <Put x={1550} y={500} at={cue(2, 0.4)} tilt={2} style={lift}><Phone size={300}><Chat reply /></Phone></Put>
      <Strip x={1550} y={895} at={cue(2, 2.4)} tone="red" tilt={-1.5} size={56}>the loop ends</Strip>
    </>
  );
};

const NotWritten: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Put x={420} y={460} at={0} tilt={-2} style={lift}><FileSheet w={400} name="your code"><g /></FileSheet></Put>
      <Strip x={420} y={830} size={50} tone="cream" tilt={-1} at={cue(0, 1.2)}>no fixed steps in it</Strip>
      <Thread from={[1130, 330]} to={[1420, 420]} bend={0.15} width={8} arrow at={cue(1, 1.5)} />
      <Put x={960} y={320} at={cue(1, 0.2)} style={lift}><Scone size={310} /></Put>
      <Note x={960} y={480} size={42} at={cue(1, 0.5)}>if there were scones</Note>
      <Put x={1580} y={440} at={cue(1, 1.8)} tilt={4} style={lift}><Ticket size={270} label="order" sub="+ scone" /></Put>
      <Put x={960} y={780} at={cue(2, 0)} style={lift}><ModelHead size={230} /></Put>
      <Strip x={1470} y={830} size={48} tone="red" tilt={1} at={cue(2, 0.5)}>result, then choice</Strip>
    </>
  );
};

const Chatbot: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Put x={520} y={520} at={0} tilt={-3} style={lift}><Phone size={400}><Chat reply /></Phone></Put>
      <Slip x={1290} y={260} size={64} at={cue(0, 0.9)}>its training + your message</Slip>
      <Put x={1290} y={550} at={cue(1, 0.3)} tilt={20}><Wrench size={150} ghost /></Put>
      <Note x={1290} y={790} size={46} at={cue(1, 0.7)}>no tools</Note>
      <Stamp x={1290} y={925} at={cue(1, 1.4)} size={72} tilt={-4}>not an agent</Stamp>
    </>
  );
};

const Workflow: FC = () => {
  const { cue } = useScene();
  const steps: [string, ReactNode][] = [['check stock', <Scone size={230} />], ['order', <Order size={160} />], ['reply', <Phone size={125}><Chat reply /></Phone>]];
  return (
    <>
      <Thread from={[180, 470]} to={[1740, 470]} bend={0} tone="cream" width={12} at={0} />
      {steps.map(([name, art], i) => <Put key={name} x={390 + i * 570} y={470} at={cue(0, 0.4 + i * 0.5)}><StepCard name={name} w={390} h={420} size={46} colour={P.green}>{art}</StepCard></Put>)}
      <Strip x={960} y={850} size={70} tone="green" tilt={-1} at={cue(0, 3.5)}>a workflow</Strip>
    </>
  );
};

const TwoRoutes: FC = () => {
  const { cue } = useScene();
  const end: Point = [1600, 540];
  return (
    <>
      <Thread from={[430, 500]} to={[840, 280]} bend={0.1} at={cue(1, 0.1)} />
      <Thread from={[840, 280]} to={[1440, 480]} bend={0.14} arrow at={cue(1, 0.6)} />
      <Thread from={[430, 580]} to={[720, 800]} bend={-0.1} tone="blue" at={cue(1, 1.1)} />
      <Thread from={[720, 800]} to={[1160, 800]} bend={-0.08} tone="blue" at={cue(1, 1.4)} />
      <Thread from={[1160, 800]} to={[1440, 610]} bend={-0.1} tone="blue" arrow at={cue(1, 1.7)} />
      <Put x={310} y={540} at={0} style={lift}><ModelHead size={280} /></Put>
      <Slip x={840} y={280} size={54} tilt={-2} at={cue(1, 0.4)}>stock</Slip>
      <Slip x={720} y={800} size={54} tilt={1} at={cue(1, 1.2)}>menu</Slip>
      <Slip x={1160} y={800} size={54} tilt={-1} at={cue(1, 1.5)}>stock</Slip>
      <Put x={end[0]} y={end[1]} at={cue(0, 1.2)} tilt={4} style={lift}><Order size={270} /></Put>
      <Strip x={1560} y={850} size={46} tone="red" tilt={-1} at={cue(1, 2.3)}>same result</Strip>
    </>
  );
};

const Answer: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Loop at={cue(2, 0.1)} back={cue(2, 0.6)} />
      <Put x={M[0] - 130} y={M[1]} at={0} style={lift}><ModelHead size={350} /></Put>
      <Put x={L[0] + 130} y={L[1]} at={5} style={lift}><CodeLaptop size={450} /></Put>
      <Put x={960} y={640} at={-1} tilt={4} style={lift}><Order size={240} /></Put>
      <Strip x={M[0] - 130} y={930} size={48} tone="red" tilt={-1} at={cue(1, 0.6)}>picks each step</Strip>
      <Strip x={L[0] + 130} y={930} size={48} tilt={1} at={cue(1, 1.9)}>carries it out</Strip>
      <Slip x={960} y={150} size={58} at={cue(2, 1.5)}>until there’s a final answer</Slip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1590} y={740} at={6} tilt={5} style={lift}><Order size={250} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: ChatOrder, push: true },
  { Scene: FourThings, ground: 'wood', still: 6.6 },
  { Scene: ModelAlone, still: 9.1 },
  { Scene: Guess, ground: 'dark' },
  { Scene: Turn, ground: 'night' },
  { Scene: Tool, ground: 'blueprint' },
  { Scene: ThreeTools, ground: 'wood' },
  { Scene: OnlyAsks },
  { Scene: TheLoop },
  { Scene: Send, ground: 'blueprint' },
  { Scene: Lookups, ground: 'wood' },
  { Scene: CameBack },
  { Scene: GoesThrough, ground: 'wood', still: 9 },
  { Scene: NotWritten, ground: 'night' },
  { Scene: Chatbot },
  { Scene: Workflow, ground: 'wood' },
  { Scene: TwoRoutes, ground: 'map' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 1.1',
  title: 'How does an AI agent ==get things done?==',
  Art: () => <Put x={1490} y={540} tilt={5} style={lift}><Order size={400} /></Put>,
};
