// AI Agents 5.4, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red running shoe is a runner and the motif; the box is somebody else's package; the red loop is the agent loop.
import type { FC, ReactNode } from 'react';
import {
  Clipboard, CodeCard, CodeLaptop, EndCard, Entry, Eye, Gear, Half, lift, Lock, LoopArrow, Magnifier, Mark, ModelHead, Notebook, Note, P, PackageBox,
  Put, Question, RowCard, RunningShoe, Scone, Server, Slip, StepCard, StopSign, Strike, Strip, Thread, Ticket, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1490} y={580} tilt={-9} style={lift}><RunningShoe size={580} /></Put>;

const ByHand: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={480} at={0} style={lift}><LoopArrow size={420} spin={1.3} /></Put>
      <Strip x={960} y={180} size={56} tone="cream" tilt={-1} at={say('You send')}>send</Strip>
      <Strip x={1500} y={370} size={56} tone="cream" tilt={1} at={say('check the reply')}>check the reply</Strip>
      <Strip x={1480} y={620} size={56} tone="cream" tilt={-1} at={say('run the tools')}>run the tools</Strip>
      <Strip x={420} y={500} size={56} tone="cream" tilt={1} at={say('add the results')}>add the results</Strip>
      <Strip x={960} y={850} size={58} tone="red" tilt={-1} at={say('an answer or')}>until an answer or a limit</Strip>
    </>
  );
};

const SameLoop: FC = () => {
  const say = useSay();
  return (
    <>
      {[380, 960, 1540].map((x, i) => (
        <div key={x}>
          <Put x={x} y={620} at={i ? say('in every new', i * 0.3 - 0.3) : 0} style={lift}><CodeLaptop size={420} /></Put>
          <Put x={x} y={290} at={i ? say('nearly the same', i * 0.2 - 0.6) : 5} style={lift}><LoopArrow size={220} spin={1.2} /></Put>
        </div>
      ))}
      <Strip x={960} y={900} size={62} tone="red" tilt={-1} at={say('nearly the same')}>nearly the same loop</Strip>
    </>
  );
};

const ARunner: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={450} at={0} style={lift}><Server size={320} /></Put>
      <Thread from={[545, 440]} to={[690, 440]} bend={0} tone="cream" width={11} arrow at={say('offer a finished')} />
      <Put x={990} y={440} at={say('offer a finished', 0.2)} style={lift}><PackageBox w={540} h={540} name="agent SDK"><LoopArrow size={330} spin={1.6} /></PackageBox></Put>
      <Put x={1560} y={490} at={say('A runner is')} tilt={-7} style={lift}><RunningShoe size={430} /></Put>
      <Strip x={1550} y={760} size={76} tone="red" tilt={-1} at={say('A runner is', 0.2)}>a runner</Strip>
      <Note x={360} y={720} size={48} at={3}>the provider</Note>
    </>
  );
};

const HandOver: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={320} y={500} at={0} style={lift}><CodeLaptop size={400} /></Put>
      <Put x={800} y={300} at={say('the tools and')} tilt={-1.5} style={lift}><StepCard name="tools" w={320} h={340} size={50} colour={P.red}><Wrench size={95} colour={P.red} /></StepCard></Put>
      <Put x={800} y={720} at={say('the instructions')} tilt={1.5} style={lift}><StepCard name="instructions" w={360} h={340} size={50}><Clipboard size={165} colour={P.slate} /></StepCard></Put>
      <Put x={1480} y={500} at={3} style={lift}><PackageBox w={560} h={600} name="their code"><LoopArrow size={360} spin={1.6} /></PackageBox></Put>
      <Thread from={[985, 330]} to={[1175, 410]} bend={0} tone="cream" width={11} arrow at={say('the tools and', 0.4)} />
      <Thread from={[1005, 700]} to={[1175, 610]} bend={0} tone="cream" width={11} arrow at={say('the instructions', 0.4)} />
    </>
  );
};

const TwoParts: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={250} at={0} tilt={20} style={lift}><Wrench size={130} colour={P.red} /></Put>
      <Thread from={[860, 330]} to={[660, 400]} bend={-0.1} width={9} at={say('two parts')} />
      <Thread from={[1060, 330]} to={[1260, 400]} bend={0.1} width={9} at={say('two parts', 0.2)} />
      <Put x={500} y={570} at={say('two parts', 0.1)} tilt={-1.5} style={lift}><RowCard head="Definition" w={480} colour={P.blue} rows={[{ k: 'Name' }, { k: 'What it does' }]} /></Put>
      <CodeCard x={1420} y={570} w={720} size={42} lines={[{ code: 'def check_stock(item):' }, { code: '    ...' }]} at={say('two parts', 0.4)} tilt={1} />
      <Note x={500} y={830} size={50} at={say('for the model')}>for the model</Note>
      <Note x={1420} y={830} size={50} at={say('code that runs')}>what runs</Note>
    </>
  );
};

const JustFunction: FC = () => {
  const say = useSay();
  return (
    <>
      <CodeCard x={490} y={450} w={720} size={42} lines={[{ code: 'def check_stock(item):' }, { code: '    ...' }]} at={0} tilt={-1} />
      <Strip x={490} y={700} size={46} tone="red" tilt={-1} at={say('an ordinary function')}>one ordinary function</Strip>
      <Put x={1050} y={450} at={say('they build')} style={lift}><Gear size={230} /></Put>
      <Thread from={[1185, 450]} to={[1270, 450]} bend={0} tone="cream" width={10} arrow at={say('they build', 0.3)} />
      <Put x={1540} y={450} at={say('the definition from')} tilt={1} style={lift}><RowCard head="Definition" w={480} colour={P.blue} rows={[{ k: 'Name' }, { k: 'What it does' }, { k: 'Schema' }]} /></Put>
      <Note x={1540} y={760} size={48} at={say('the definition from', 0.4)}>built for you</Note>
    </>
  );
};

const Becomes: FC = () => {
  const say = useSay();
  const rows: [string, string, string, number, number][] = [
    ["function's name", 'check_stock', "tool's name", 0, say("becomes the tool's")],
    ['type hints', 'item: str', 'schema', say('Its type hints'), say('become the schema')],
  ];
  return (
    <>
      {rows.map(([a, code, b, at, to], i) => {
        const y = 300 + i * 400;
        return (
          <div key={a}>
            <Put x={500} y={y} at={at}><Entry w={620} h={130} size={60}>{a}</Entry></Put>
            <Note x={500} y={y + 125} size={50} at={at + 8}>{code}</Note>
            <Thread from={[840, y]} to={[1130, y]} bend={0.08} tone="cream" width={11} arrow at={to - 4} />
            <Put x={1450} y={y} at={to + 4}><Entry w={560} h={130} size={60} colour={P.red}>{b}</Entry></Put>
          </div>
        );
      })}
    </>
  );
};

const Docstring: FC = () => {
  const say = useSay();
  return (
    <>
      <CodeCard x={620} y={340} w={960} size={42} lines={[{ code: '"""How many portions of one' }, { code: 'menu item are left today."""' }]} at={0} tilt={-1} />
      <Strip x={620} y={570} size={62} tone="red" tilt={-1} at={say('the description')}>the description</Strip>
      <Put x={1540} y={460} at={5} style={lift}><ModelHead size={330} /></Put>
      <Thread from={[1330, 440]} to={[1125, 380]} bend={0} width={11} arrow at={say('the model reads')} />
      <Put x={1540} y={800} at={say('because the model', -0.2)}><Eye size={240} /></Put>
      <Note x={620} y={800} size={50} at={say('it matters what')}>it matters what you write</Note>
    </>
  );
};

const StockStuff: FC = () => {
  const say = useSay();
  return (
    <>
      <CodeCard x={620} y={450} w={960} size={60} lines={[{ code: '"""Does stock stuff."""' }]} at={say('it does stock', -0.6)} tilt={-1.5} />
      <Put x={1510} y={450} at={0} style={lift}><ModelHead size={340} /></Put>
      <Put x={1510} y={170} at={say("that's all the")}><Question size={95} /></Put>
      <Strip x={960} y={830} size={68} tone="red" tilt={-1} at={say("that's all the")}>all it knows</Strip>
    </>
  );
};

const tools: [string, ReactNode][] = [['menu', <Clipboard key="m" size={105} colour={P.slate} />], ['stock', <Scone key="s" size={180} />], ['order', <Ticket key="o" size={115} label="order" />]];

const ThreePackages: FC = () => {
  const say = useSay();
  return (
    <>
      {[400, 960, 1520].map((x, i) => (
        <div key={x}>
          <Put x={x} y={270} at={i ? say('of three providers', i * 0.25 - 0.3) : 0} style={lift}><Server size={250} colour={[P.slate, P.brown, P.green][i]} /></Put>
          <Thread from={[960 + (i - 1) * 90, 625]} to={[x + (1 - i) * 60, 435]} bend={0} width={11} arrow at={say('All three took', i * 0.2)} />
        </div>
      ))}
      {tools.map(([n, art], i) => <Put key={n} x={690 + i * 270} y={790} at={say('put the café', i * 0.15)} tilt={[-1.5, 0.5, 1.5][i]} style={lift}><StepCard name={n} w={245} h={290} size={46} colour={P.red}>{art}</StepCard></Put>)}
      <Strip x={1585} y={800} size={40} tone="red" tilt={-1} at={say('the same functions')}>same functions</Strip>
    </>
  );
};

const SameAnswer: FC = () => {
  const say = useSay();
  return (
    <>
      {['runner A', 'runner B', 'runner C', 'our loop'].map((n, r) => {
        const y = 200 + r * 215;
        const own = r === 3;
        const t = (p: string) => (own ? say('as our own', -0.2) : say(p, r * 0.12));
        return (
          <div key={n}>
            <Note x={330} y={y} size={56} at={own ? say('as our own', -0.4) : r * 3}>{n}</Note>
            <Strip x={740} y={y} size={56} tone="ink" tilt={-1} at={t('two stock checks')}>check</Strip>
            <Strip x={1050} y={y} size={56} tone="ink" tilt={1} at={t('two stock checks') + 6}>check</Strip>
            <Strip x={1360} y={y} size={56} tone="red" tilt={-1} at={own ? say('as our own', 0.1) : say('and the order', r * 0.12)}>order</Strip>
            <Mark x={1640} y={y} ok size={120} at={own ? say('as our own', 0.2) : say('the same answer', r * 0.12)} />
          </div>
        );
      })}
    </>
  );
};

const SetLimit: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={400} at={0} style={lift}><PackageBox w={500} h={480} name="SDK"><LoopArrow size={290} spin={1.4} /></PackageBox></Put>
        <Strip x={480} y={800} size={56} tone="cream" tilt={-1} at={say('the right limit')}>the right limit?</Strip>
        <Strike x={480} y={800} w={680} at={say("Don't rely")} />
      </Half>
      <Half side="right" kind="paper">
        <Put x={1440} y={450} at={say('Set the step', -0.3)} tilt={-2} style={lift}><StopSign size={350} /></Put>
        <Strip x={1440} y={860} size={60} tone="red" tilt={1} at={say('Set the step', 0.2)}>you set it</Strip>
      </Half>
    </>
  );
};

const Gain: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={530} y={490} at={0} tilt={-7} style={lift}><RunningShoe size={620} /></Put>
      <Slip x={1390} y={270} size={82} tilt={-1.5} at={say('It saves code')}>less code</Slip>
      <Slip x={1390} y={500} size={82} tilt={1} at={say('parallel calls')}>parallel calls</Slip>
      <Slip x={1390} y={730} size={82} tilt={-1} at={say('failed tools')}>failed tools</Slip>
    </>
  );
};

const GiveUp: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={470} y={440} at={0} style={lift}><PackageBox w={520} h={500} name="SDK"><Lock size={210} /></PackageBox></Put>
      <Strip x={470} y={820} size={54} tone="cream" tilt={-1} at={say('learn its terms')}>its own terms</Strip>
      <Put x={1580} y={440} at={4} style={lift}><ModelHead size={320} /></Put>
      <Thread from={[760, 440]} to={[1380, 440]} bend={0} tone="cream" width={11} arrow dashed at={say('see what was', -0.3)} />
      <Put x={1070} y={420} at={say('see what was')} style={lift}><Magnifier size={260} colour={P.marker} /></Put>
      <Strip x={1150} y={820} size={58} tone="red" tilt={1} at={say('sent to the')}>what was sent?</Strip>
    </>
  );
};

const WhichOne: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={390} at={0} tilt={-6} style={lift}><RunningShoe size={500} /></Put>
      <Strip x={480} y={690} size={58} tone="ink" tilt={-1} at={say('plain functions')}>plain functions</Strip>
      <Note x={480} y={840} size={48} at={say('the standard loop')}>the standard loop is enough</Note>
      <Put x={1430} y={390} at={say('Keep your own')} style={lift}><CodeLaptop size={460} /></Put>
      <Put x={1430} y={155} at={say('want to see')}><Eye size={180} /></Put>
      <Strip x={1430} y={690} size={58} tone="red" tilt={1} at={say('every step', -0.3)}>every step</Strip>
      <Note x={1430} y={840} size={48} at={say('and control')}>see it and control it</Note>
    </>
  );
};

const OurOwn: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={430} at={0} style={lift}><LoopArrow size={430} spin={1.3} /></Put>
      <Put x={390} y={430} at={say('add approvals')} tilt={-2} style={lift}><StepCard name="approvals" w={360} h={420} size={56}><Clipboard size={200} colour={P.green} /></StepCard></Put>
      <Put x={1530} y={430} at={say('and tracing')} tilt={2} style={lift}><StepCard name="tracing" w={360} h={420} size={56}><Notebook size={190} label="Log" colour={P.blue} /></StepCard></Put>
      <Thread from={[590, 430]} to={[715, 430]} bend={0} tone="cream" width={11} arrow at={say('add approvals', 0.3)} />
      <Thread from={[1330, 430]} to={[1205, 430]} bend={0} tone="cream" width={11} arrow at={say('and tracing', 0.3)} />
      <Strip x={960} y={840} size={64} tone="red" tilt={-1} at={say('keeps its own')}>our own loop</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={430} at={-1} style={lift}><CodeLaptop size={480} /></Put>
      <Strip x={440} y={760} size={62} tone="red" tilt={-1} at={say('Start with your')}>start here</Strip>
      <Thread from={[720, 430]} to={[1110, 430]} bend={0.12} width={12} arrow at={say('and switch')} />
      <Put x={1440} y={430} at={-1} tilt={-7} style={lift}><RunningShoe size={520} /></Put>
      <Strip x={1440} y={760} size={62} tone="ink" tilt={1} at={say('and switch', 0.3)}>switch later</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={800} at={6} tilt={-7} style={lift}><RunningShoe size={400} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: ByHand, ground: 'wood' },
  { Scene: SameLoop },
  { Scene: ARunner, ground: 'night' },
  { Scene: HandOver, ground: 'blueprint' },
  { Scene: TwoParts },
  { Scene: JustFunction, ground: 'wood' },
  { Scene: Becomes, ground: 'blueprint' },
  { Scene: Docstring, still: 8.4 },
  { Scene: StockStuff, ground: 'dark' },
  { Scene: ThreePackages, ground: 'map' },
  { Scene: SameAnswer, still: 8.1 },
  { Scene: SetLimit },
  { Scene: Gain, ground: 'wood', still: 8.1 },
  { Scene: GiveUp, ground: 'night' },
  { Scene: WhichOne, still: 9 },
  { Scene: OurOwn, ground: 'blueprint' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 5.4',
  title: 'Can someone else run ==your agent loop?==',
  Art: () => <Put x={1490} y={580} tilt={-9} style={lift}><RunningShoe size={580} /></Put>,
};
