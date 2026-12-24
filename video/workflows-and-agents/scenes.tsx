// AI Agents 1.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
// The model is a blue machine head, your code a laptop; the red signpost (who points the way) is the motif.
import type { FC, ReactNode } from 'react';
import {
  Bubble, CafeSet, Checklist, Clipping, Clipboard, CodeLaptop, Coin, Cup, EndCard, Envelope, Half, Magnifier, ModelHead, Note, NodeTree,
  P, Phone, Put, Question, Scone, Signpost, Slip, SpecialsBoard, StepCard, Stopwatch, Strike, Strip, Thread, Ticket, useScene,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const lift = { filter: 'drop-shadow(0 9px 12px rgba(30,20,12,.42))' };
const Order: FC<{ size: number }> = ({ size }) => <Ticket size={size} label="order" />;
const Menu: FC<{ size: number }> = ({ size }) => <Clipboard size={size} colour={P.slate} />;

const Motif: FC = () => <Put x={1490} y={560} tilt={2} style={lift}><Signpost size={520} /></Put>;

const ThreeJobs: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1330} y={300} at={cue(1, 0.1)} tilt={-2} style={lift}><SpecialsBoard size={300} /></Put>
      <Put x={1640} y={510} at={cue(1, 1.8)} tilt={5} style={lift}><Envelope size={300} /></Put>
      <Put x={1320} y={770} at={cue(1, 3.6)} tilt={-3} style={lift}><Phone size={215} /></Put>
      <Strip x={1640} y={680} size={40} tone="cream" tilt={1} at={cue(1, 2.1)}>messages</Strip>
      <Strip x={1630} y={880} size={40} tone="cream" tilt={-1} at={cue(1, 3.9)}>chat orders</Strip>
    </>
  );
};

const AllThree: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Put x={360} y={330} at={0} tilt={-2} style={lift}><SpecialsBoard size={290} /></Put>
      <Put x={360} y={760} at={6} tilt={3} style={lift}><Envelope size={330} /></Put>
      <Thread from={[580, 340]} to={[790, 480]} bend={0.1} width={8} at={cue(0, 2.6)} />
      <Thread from={[580, 740]} to={[790, 610]} bend={-0.1} width={8} at={cue(0, 2.8)} />
      <Put x={960} y={540} at={cue(0, 0.5)} style={lift}><ModelHead size={300} /></Put>
      <Put x={1265} y={230} at={cue(0, 3.5)} style={lift}><Stopwatch size={150} /></Put>
      <Strip x={1620} y={240} size={50} tone="red" tilt={-1} at={cue(0, 3.6)}>slower</Strip>
      <Put x={1265} y={520} at={cue(1, 0.1)} style={lift}><Coin size={150} /></Put>
      <Strip x={1630} y={520} size={50} tone="red" tilt={1} at={cue(1, 0.2)}>costs more</Strip>
      <Put x={1265} y={800} at={cue(1, 1.2)} style={lift}><Magnifier size={150} colour={P.cream} /></Put>
      <Strip x={1590} y={800} size={44} tone="red" tilt={-1} at={cue(1, 1.4)}>harder to test</Strip>
    </>
  );
};

const ThreeWays: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Slip x={420} y={300} size={74} tilt={-2} at={0}>single call</Slip>
      <Slip x={420} y={530} size={74} tilt={1.5} at={cue(0, 0.8)}>workflow</Slip>
      <Slip x={420} y={760} size={74} tilt={-1} at={cue(0, 1.5)}>agent</Slip>
      <Put x={1310} y={490} at={cue(1, 0.6)} style={lift}><Signpost size={520} left="?" right="?" /></Put>
      <Strip x={1310} y={925} size={58} tone="red" tilt={-1.5} at={cue(1, 2)}>who decides the next step?</Strip>
    </>
  );
};

const SingleCall: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Thread from={[560, 470]} to={[810, 470]} bend={0.12} width={8} arrow at={cue(1, 1.5)} />
      <Thread from={[1130, 470]} to={[1390, 470]} bend={0.12} width={8} arrow at={cue(2, 0)} />
      <Put x={340} y={500} at={0} style={lift}><CodeLaptop size={440} /></Put>
      <Note x={340} y={770} size={42} at={cue(1, 1.5)}>the day’s items</Note>
      <Put x={970} y={500} at={5} style={lift}><ModelHead size={310} /></Put>
      <Put x={1560} y={480} at={cue(2, 0.2)} tilt={2} style={lift}><SpecialsBoard size={330} /></Put>
      <Note x={1560} y={770} size={42} at={cue(2, 0.5)}>three friendly lines</Note>
      <Strip x={970} y={920} size={56} tone="green" tilt={-1} at={cue(2, 2)}>no next step to decide</Strip>
    </>
  );
};

const AWorkflow: FC = () => {
  const { cue } = useScene();
  const x = [800, 1190, 1580];
  return (
    <>
      <Thread from={[520, 480]} to={[1790, 480]} bend={0} tone="cream" width={12} at={cue(0, 0.5)} dur={40} />
      <Put x={310} y={490} at={0} style={lift}><CodeLaptop size={410} /></Put>
      <Strip x={480} y={800} size={42} tone="cream" tilt={-1} at={cue(0, 3.2)}>your code sets the path</Strip>
      {x.map((n, i) => <Put key={n} x={n} y={480} at={cue(0, 1.3 + i * 0.45)}><StepCard name={`call ${'ABC'[i]}`} w={310} h={370} size={44} colour={P.green}><div /></StepCard></Put>)}
      {x.map((n, i) => <Put key={n} x={n} y={440} at={cue(1, 0.2 + i * 0.3)}><ModelHead size={165} /></Put>)}
      <Note x={1320} y={800} size={42} at={cue(1, 1)}>the model works inside each step</Note>
    </>
  );
};

const AnAgent: FC = () => {
  const { cue } = useScene();
  const y = [250, 540, 830];
  return (
    <>
      {y.map((n) => <Thread key={n} from={[830, 540]} to={[1210, n]} bend={0} tone="ink" dashed width={6} at={cue(0, 0.8)} />)}
      <Thread from={[830, 540]} to={[1210, 540]} bend={0} width={11} at={cue(1, 0.6)} />
      <Thread from={[830, 540]} to={[1210, 830]} bend={0} width={11} at={cue(1, 1.6)} />
      <Put x={670} y={540} at={0} style={lift}><ModelHead size={320} /></Put>
      <Slip x={1360} y={y[0]} size={60} tilt={-1.5} at={cue(0, 0.9)}>menu</Slip>
      <Slip x={1360} y={y[1]} size={60} tilt={1.5} at={cue(0, 1.1)}>stock</Slip>
      <Slip x={1360} y={y[2]} size={60} tilt={-1} at={cue(0, 1.3)}>order</Slip>
      <Strip x={620} y={215} size={48} tone="red" tilt={-1.5} at={cue(1, 0.8)}>picks while it runs</Strip>
      <Put x={280} y={800} at={cue(2, 0.1)} style={lift}><CodeLaptop size={290} /></Put>
      <Note x={720} y={890} size={40} at={cue(2, 0.8)}>runs tools, sets limits</Note>
    </>
  );
};

const Messages: FC = () => {
  const { cue } = useScene();
  const y = [230, 510, 790];
  const names = ['order', 'complaint', 'question'];
  return (
    <>
      {y.map((n, i) => <Thread key={n} from={[620, n]} to={[1200, 510]} bend={0} tone="cream" width={7} at={cue(2, 0.4 + i * 0.2)} />)}
      {y.map((n, i) => (
        <div key={n}>
          <Put x={450} y={n} at={i ? cue(1, 0.1 + i * 0.6) : 0} tilt={[-2, 2, -1][i]} style={lift}><Envelope size={310} /></Put>
          <Strip x={450} y={n + 75} size={42} tone={i ? 'ink' : 'red'} at={cue(1, 0.6 + i * 0.6)}>{names[i]}</Strip>
        </div>
      ))}
      <Put x={1390} y={500} at={cue(2, 0.2)} style={lift}><ModelHead size={360} /></Put>
      <Strip x={1390} y={840} size={58} tone="red" tilt={-1} at={cue(2, 2.7)}>which kind is it?</Strip>
    </>
  );
};

const TREE = (at: number[]) => [
  { label: 'label', x: 960, y: 420, at: at[0], colour: P.slate },
  { label: 'order', x: 420, y: 690, parent: 0, at: at[1], colour: P.red },
  { label: 'complaint', x: 960, y: 690, parent: 0, at: at[2] },
  { label: 'question', x: 1500, y: 690, parent: 0, at: at[3], colour: P.green },
];
const Branches: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <NodeTree size={58} nodes={TREE([0, cue(0, 2.8), cue(0, 3.1), cue(0, 3.4)])} />
      <Put x={960} y={210} at={0} style={lift}><CodeLaptop size={300} /></Put>
      <Note x={420} y={830} size={40} at={cue(0, 3.3)}>own prompt and tools</Note>
      <Note x={960} y={830} size={40} at={cue(0, 3.6)}>own prompt</Note>
      <Note x={1500} y={830} size={40} at={cue(0, 3.9)}>from the FAQ</Note>
      <Strip x={960} y={945} size={48} tone="cream" tilt={-1} at={cue(1, 0.5)}>written in advance</Strip>
    </>
  );
};

const Routing: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Slip x={480} y={400} size={120} tilt={-2} at={0}>routing</Slip>
      <Note x={480} y={590} size={44} at={cue(1, 0)}>a fixed path</Note>
      <Checklist x={1300} y={480} w={760} size={62} at={cue(1, 0.3)} items={[
        { text: 'order branch', ok: true, at: cue(1, 1) },
        { text: 'complaint branch', at: cue(2, 0.3) },
        { text: 'question branch', ok: true, at: cue(1, 1.5) },
      ]} />
      <Thread from={[1660, 745]} to={[1615, 482]} bend={0.12} width={9} arrow at={cue(2, 1.9)} />
      <Strip x={1560} y={800} size={52} tone="red" tilt={1} at={cue(2, 1.6)}>look here</Strip>
    </>
  );
};

const Steps: FC<{ x: number[]; at: number[]; steps: [string, ReactNode][]; y?: number }> = ({ x, at, steps, y = 660 }) => (
  <>
    {x.slice(1).map((n, i) => <Thread key={n} from={[x[i], y]} to={[n, y]} bend={0} width={9} at={at[i + 1] - 5} />)}
    {steps.map(([name, art], i) => <Put key={name} x={x[i]} y={y} at={at[i]} tilt={i % 2 ? 1.2 : -1.2}><StepCard name={name} w={360} h={400} size={46} colour={P.red}>{art}</StepCard></Put>)}
  </>
);
const TwoSteps: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Put x={960} y={230} at={cue(0, 0.2)} tilt={-1}><Bubble size={62}>Two lattes and a scone, please.</Bubble></Put>
      <Steps x={[640, 1280]} at={[cue(1, 1.5), cue(1, 2.9)]} steps={[['stock', <Scone size={240} />], ['order', <Order size={170} />]]} />
    </>
  );
};
const FourSteps: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Put x={960} y={230} at={cue(0, 0.1)} tilt={1}><Bubble w={900} size={56}>Is anything under €3, and can I have two of it?</Bubble></Put>
      <Steps x={[285, 735, 1185, 1635]} y={690} at={[cue(1, 0.5), cue(1, 1.2), cue(1, 2), cue(1, 2.9)]} steps={[
        ['menu', <Menu size={165} />],
        ['compare', <div style={{ display: 'flex', gap: 20, alignItems: 'end' }}><Cup size={130} /><Scone size={130} /></div>],
        ['stock', <Scone size={240} />],
        ['order', <Order size={170} />],
      ]} />
    </>
  );
};

const LastTime: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Thread from={[880, 470]} to={[1170, 540]} bend={0.15} width={9} arrow at={cue(0, 1.8)} />
      <Put x={530} y={400} at={0} tilt={-2}><Bubble size={68}>Same as last time.</Bubble></Put>
      <Put x={1420} y={560} at={cue(0, 2.2)} tilt={3} style={lift}><Menu size={400} /></Put>
      <Strip x={1420} y={900} size={50} tone="red" tilt={-1.5} at={cue(0, 3.4)}>customer’s history</Strip>
    </>
  );
};

const MissACase: FC = () => {
  const { cue } = useScene();
  const leaves = [170, 420, 670, 920, 1170, 1420];
  const from = cue(2, 0);
  return (
    <>
      <NodeTree size={42} nodes={[
        { label: 'case?', x: 795, y: 170, at: 0, colour: P.slate },
        ...leaves.map((x, i) => ({ label: `case ${'ABCDEF'[i]}`, x, y: 400, parent: 0, at: cue(0, 0.3 + i * 0.25), dimAt: from })),
      ]} />
      {[1600, 1710, 1650].map((x, i) => <Put key={x} x={x} y={[380, 210, 560][i]} at={cue(1, 0.7 + i * 0.6)} outAt={from} tilt={[8, -10, 14][i]}><Question size={100} /></Put>)}
      <Put x={530} y={750} at={from} style={lift}><ModelHead size={300} /></Put>
      {([['menu', <Menu size={95} />], ['stock', <Scone size={150} />], ['order', <Order size={105} />]] as [string, ReactNode][]).map(([n, art], i) => <Put key={n} x={960 + i * 300} y={750} at={cue(2, 1 + i * 0.5)} tilt={[-2, 1, -1][i]}><StepCard name={n} w={250} h={270} size={40} colour={P.red}>{art}</StepCard></Put>)}
    </>
  );
};

const ThePrice: FC = () => {
  const { cue } = useScene();
  const x = [340, 750, 1160, 1570];
  return (
    <>
      {x.map((n, i) => <Put key={n} x={n} y={280} at={i ? cue(1, 0.1 + i * 0.35) : 0} tilt={i % 2 ? 2 : -2} style={lift}><Envelope size={230} /></Put>)}
      {x.map((n, i) => <Put key={n} x={n + 105} y={350} at={i ? cue(1, 0.25 + i * 0.35) : 6} style={lift}><Coin size={90} /></Put>)}
      <Note x={960} y={485} size={44} at={cue(1, 1.4)}>more steps, more requests</Note>
      {x.slice(1).map((n, i) => <Thread key={n} from={[x[i], 740]} to={[n, 740]} bend={0} width={11} at={cue(1, 3.3 + i * 0.35)} />)}
      {x.map((n, i) => <Strip key={n} x={n} y={740} size={50} tone={i ? 'ink' : 'red'} tilt={i % 2 ? 1 : -1} at={i ? cue(1, 3.4 + i * 0.35) : cue(1, 2.4)}>{i ? 'step' : 'mistake'}</Strip>)}
    </>
  );
};

const NotBest: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={420} at={0} style={lift}><ModelHead size={360} /></Put>
        <Strip x={480} y={760} size={46} tone="cream" tilt={-1} at={cue(0, 1.8)}>most advanced = best</Strip>
        <Strike x={480} y={760} w={760} at={cue(1, 0)} />
      </Half>
      <Half side="right" kind="paper">
        <Put x={1440} y={420} at={cue(1, 0.2)} style={lift}><Signpost size={390} left="start" right="agent" /></Put>
        <Strip x={1440} y={830} size={50} tone="red" tilt={1} at={cue(1, 2.7)}>don’t start there</Strip>
      </Half>
    </>
  );
};

const TheySay: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Clipping x={530} y={440} w={760} masthead="Anthropic" headline="The simplest solution that works" tilt={-2} at={0} />
      <Put x={530} y={800} at={cue(0, 1.6)} style={lift}><ModelHead size={210} /></Put>
      <Put x={1390} y={260} at={cue(1, 1.4)} style={lift}><CodeLaptop size={300} /></Put>
      <Clipping x={1390} y={630} w={760} masthead="Microsoft" headline="An ordinary function, if one can do the job" tilt={1.5} at={cue(1, 0.1)} />
    </>
  );
};

const Mixing: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <NodeTree size={52} nodes={[
        { label: 'messages', x: 960, y: 200, at: 0, colour: P.slate },
        { label: 'order', x: 420, y: 430, parent: 0, at: 4, colour: P.red },
        { label: 'complaint', x: 960, y: 430, parent: 0, at: 8 },
        { label: 'question', x: 1500, y: 430, parent: 0, at: 12, colour: P.green },
      ]} />
      <Thread from={[420, 480]} to={[420, 600]} bend={0} width={10} arrow at={cue(1, 1.6)} />
      <Put x={420} y={760} at={cue(1, 2)} style={lift}><ModelHead size={270} /></Put>
      <Strip x={760} y={780} size={56} tone="red" tilt={-1.5} at={cue(1, 2.7)}>an agent</Strip>
      <Strip x={1420} y={600} size={46} tone="cream" tilt={1} at={cue(1, 0.3)}>the workflow</Strip>
    </>
  );
};

const Answer: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Put x={960} y={470} at={-1} style={lift}><Signpost size={480} /></Put>
      <Put x={340} y={420} at={cue(1, 0.3)} style={lift}><CodeLaptop size={400} /></Put>
      <Strip x={350} y={680} size={46} tilt={-1} at={cue(1, 1.6)}>you know the steps</Strip>
      <Put x={1570} y={420} at={cue(2, 0.2)} style={lift}><ModelHead size={290} /></Put>
      <Strip x={1560} y={680} size={46} tone="red" tilt={1} at={cue(2, 0.7)}>you don’t</Strip>
      <Note x={1500} y={850} size={44} at={cue(2, 2.4)}>inside limits you set</Note>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={720} at={6} tilt={2} style={lift}><Signpost size={330} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: ThreeJobs, push: true },
  { Scene: AllThree, ground: 'wood' },
  { Scene: ThreeWays, ground: 'night' },
  { Scene: SingleCall },
  { Scene: AWorkflow, ground: 'blueprint' },
  { Scene: AnAgent },
  { Scene: Messages, ground: 'wood' },
  { Scene: Branches, ground: 'blueprint' },
  { Scene: Routing },
  { Scene: TwoSteps, ground: 'wood' },
  { Scene: FourSteps, ground: 'dark', still: 7 },
  { Scene: LastTime },
  { Scene: MissACase, ground: 'night' },
  { Scene: ThePrice, still: 7.3 },
  { Scene: NotBest },
  { Scene: TheySay, ground: 'wood' },
  { Scene: Mixing, ground: 'blueprint' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 1.2',
  title: 'Who picks the next step, ==code or AI?==',
  Art: () => <Put x={1490} y={560} tilt={2} style={lift}><Signpost size={520} /></Put>,
};
