// AI Agents 20.3, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red desk lamp is the motif: where it is lit, the agent is at work. Blue head = the model.
import type { FC } from 'react';
import {
  Binder, CafeSet, Calculator, Clock, Cloud, CodeLaptop, CoinStack, DaySheet, DeskLamp, EndCard, Entry, Eye, FileSheet, Gate, Globe, Laptop, LoopArrow, Mark, Missing, ModelHead, NoteFolder, P, PackageBox, PlanBoard, Put, SandBox, Script, Server, StepCard, StopSign, Strip, Thread, Wallet, Wrench, lift, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={580} style={lift}><DeskLamp size={500} /></Put>;

const EveryEvening: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1090} y={400} at={say('every evening', -0.2)} style={lift}><Clock size={290} /></Put>
      <Put x={1560} y={360} at={say('a sales report', -0.2)} tilt={2} style={lift}><DaySheet day="Sales" w={300} h={370} colour={P.red} /></Put>
      <Put x={1320} y={770} at={say('a computer of yours', -0.2)} style={lift}><CodeLaptop size={500} /></Put>
      <Strip x={490} y={800} size={56} tone="red" tilt={-1} at={say('has to be on', -0.1)}>has to be on</Strip>
    </>
  );
};

/** The office computer, switched off. */
const DarkLaptop: FC<{ size: number }> = ({ size }) => <Laptop size={size} colour={P.steel}><rect x="44" y="12" width="192" height="126" fill={P.ink} /></Laptop>;

const ComputerOff: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={500} at={0} style={lift}><DeskLamp size={400} lit={false} /></Put>
      <Put x={960} y={580} at={0} style={lift}><DarkLaptop size={460} /></Put>
      <Strip x={960} y={320} size={60} tone="cream" tilt={-1} at={say('is off', -0.2)}>off</Strip>
      <Put x={1520} y={520} at={say("there's no report", -0.1)}><Missing w={380} h={470} size={60}>no report</Missing></Put>
    </>
  );
};

const Provider: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={350} y={500} at={0} style={lift}><DeskLamp size={450} /></Put>
      <Strip x={385} y={860} size={46} tone="red" tilt={-1} at={say('a provider run', -0.1)}>at the provider</Strip>
      <Put x={850} y={450} at={say('brings the loop', -0.1)} tilt={-1}><StepCard name="loop" w={350} h={420} size={56} colour={P.red}><LoopArrow size={200} spin={1.4} /></StepCard></Put>
      <Put x={1240} y={450} at={say('the tools for', -0.2)} tilt={1}><StepCard name="tools" w={350} h={420} size={56} colour={P.leaf}><Wrench size={115} /></StepCard></Put>
      <Put x={1630} y={450} at={say('a sandbox', -0.2)} tilt={-1}><StepCard name="sandbox" w={350} h={420} size={56} colour={P.marker}><SandBox size={270} /></StepCard></Put>
      <Strip x={1240} y={800} size={56} tone="cream" tilt={1} at={say('the whole agent', -0.1)}>the whole agent</Strip>
    </>
  );
};

const TestPhase: FC = () => {
  const say = useSay();
  return (
    <>
      {[400, 960, 1520].map((x, i) => <Put key={x} x={x} y={430} at={i * 5} tilt={i - 1} style={lift}><PackageBox w={450} h={420} name={`service ${'ABC'[i]}`}><Cloud size={270} /></PackageBox></Put>)}
      {[400, 960, 1520].map((x, i) => <Strip key={x} x={x} y={612} size={48} tone="red" tilt={-3} at={say('still in a test', i * 0.15 - 0.1)}>test phase</Strip>)}
      <Strip x={960} y={820} size={58} tone="cream" tilt={-1} at={say('when we checked', -0.1)}>checked in December 2026</Strip>
    </>
  );
};

const TheAgent: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={500} at={0} style={lift}><ModelHead size={460} /></Put>
      {([['its model', 'its model', P.blue], ['its instructions', 'its instructions', P.red], ['its tools', 'its tools', P.leaf]] as const).map(([t, p, c], i) => (
        <div key={t}><Thread from={[790, 500]} to={[1040, 290 + i * 210]} bend={0} width={9} at={say(p, -0.2)} /><Put x={1330} y={290 + i * 210} at={say(p, -0.1)} tilt={i % 2 ? 1 : -1}><Entry w={560} h={140} size={62} colour={c}>{t}</Entry></Put></div>
      ))}
      <Strip x={520} y={890} size={60} tone="ink" tilt={-1} at={say('the agent itself', -0.1)}>1. the agent</Strip>
    </>
  );
};

const Environment: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={690} y={560} at={0} style={lift}><SandBox size={840} toys={false} /></Put>
      <Put x={690} y={360} at={0} style={lift}><ModelHead size={230} /></Put>
      <Put x={1050} y={330} at={say('its files', -0.2)} tilt={4} style={lift}><FileSheet w={220} name="files" /></Put>
      <Thread from={[1160, 560]} to={[1330, 480]} bend={0} width={12} arrow at={say('network access', -0.2)} />
      <Put x={1550} y={450} at={say('network access', -0.1)} style={lift}><Globe size={330} /></Put>
      <Strip x={1440} y={860} size={60} tone="red" tilt={1} at={say('an environment', -0.1)}>2. environment</Strip>
    </>
  );
};

const SessionEvents: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={530} y={470} at={0} style={lift}><NoteFolder size={600} label="one run" /></Put>
      <Strip x={530} y={880} size={60} tone="cream" tilt={-1} at={say('called a session', -0.1)}>3. session</Strip>
      {['writes a program', 'runs it', 'has a report'].map((t, i) => (
        <div key={t}><Thread from={[870, 480]} to={[1080, 270 + i * 200]} bend={0} width={9} at={say('it reports what', i * 0.35 - 0.2)} /><Put x={1420} y={270 + i * 200} at={say('it reports what', i * 0.35 - 0.1)} tilt={i % 2 ? 1 : -1}><Entry w={640} h={136} size={58} colour={P.blue}>{t}</Entry></Put></div>
      ))}
      <Strip x={1420} y={880} size={60} tone="red" tilt={1} at={say('as events', -0.1)}>4. events</Strip>
    </>
  );
};

const TheReport: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={440} at={0} tilt={-2} style={lift}><FileSheet w={330} name="sales" colour={P.leaf} /></Put>
      <Thread from={[530, 480]} to={[650, 480]} bend={0} width={13} arrow at={say('hand over', -0.1)} />
      <Put x={960} y={560} at={say('hand over', 0)} style={lift}><SandBox size={560} toys={false} /></Put>
      <Put x={960} y={320} at={say('a small program', -0.2)} style={lift}><Script size={210} label="sum" colour={P.slate} /></Put>
      <Strip x={960} y={850} size={56} tone="ink" tilt={-1} at={say('in its sandbox', -0.1)}>adds up the numbers</Strip>
      <Thread from={[1270, 480]} to={[1400, 480]} bend={0} width={13} arrow at={say('runs it in', 0)} />
      <Put x={1590} y={450} at={say('runs it in', 0.2)} tilt={2} style={lift}><DaySheet day="Report" w={330} h={420} colour={P.red} /></Put>
    </>
  );
};

const Schedule: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={430} at={0} style={lift}><Clock size={380} /></Put>
      <Thread from={[590, 430]} to={[740, 430]} bend={0} width={13} arrow at={say('start an agent', -0.2)} />
      <Put x={980} y={470} at={say('start an agent', -0.1)} style={lift}><DeskLamp size={410} /></Put>
      <Strip x={670} y={810} size={56} tone="red" tilt={-1} at={say('at set times', -0.1)}>at set times</Strip>
      <Put x={1540} y={490} at={say('no longer needs', -0.2)} style={lift}><DarkLaptop size={420} /></Put>
      <Strip x={1500} y={810} size={50} tone="cream" tilt={1} at={say('a computer of yours', -0.1)}>yours can be off</Strip>
    </>
  );
};

const Nobody: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={400} at={0} style={lift}><Eye size={420} /></Put>
      <Strip x={440} y={710} size={44} tone="cream" tilt={-1} at={say('anybody is watching', -0.1)}>is anybody watching?</Strip>
      <Put x={1080} y={440} at={say('give it a spending', -0.3)} style={lift}><Wallet size={460} /></Put>
      <Put x={1570} y={500} at={say('a spending limit', 0.1)} style={lift}><StopSign size={300} label="LIMIT" /></Put>
      <Strip x={1190} y={800} size={60} tone="red" tilt={1} at={say('a spending limit', 0)}>a spending limit</Strip>
    </>
  );
};

const Bill: FC = () => {
  const say = useSay();
  return (
    <>
      {([['tokens', 'the tokens', 13, 400], ['the sandbox', 'for the sandbox', 4, 960], ['running time', 'the running time', 5, 1520]] as const).map(([t, p, n, x], i) => (
        <div key={t}>
          <Put x={x} y={800 - (n * 34 + 100) / 2} at={say(p, -0.2)} style={lift}><CoinStack count={n} w={240} step={34} /></Put>
          <Strip x={x} y={870} size={58} tone={i ? 'cream' : 'red'} tilt={i - 1} at={say(p, 0)}>{t}</Strip>
        </div>
      ))}
      <Strip x={1240} y={300} size={54} tone="cream" tilt={1} at={say('Some services', -0.1)}>sometimes also</Strip>
    </>
  );
};

const TheData: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={440} at={0} style={lift}><Server size={420} /></Put>
      <Put x={905} y={500} at={say('The conversation', -0.2)} style={lift}><NoteFolder size={420} label="data" /></Put>
      <Strip x={600} y={860} size={56} tone="ink" tilt={-1} at={say('at the provider', -0.1)}>stored at the provider</Strip>
      <Put x={1490} y={370} at={say('for how long', -0.2)} tilt={2}><Entry w={560} h={150} size={66} colour={P.red}>For how long?</Entry></Put>
      <Put x={1490} y={610} at={say('how you delete', -0.2)} tilt={-2}><Entry w={560} h={150} size={66} colour={P.red}>How to delete?</Entry></Put>
    </>
  );
};

const Network: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={440} at={0} style={lift}><SandBox size={540} toys={false}><Wrench size={95} /></SandBox></Put>
      <Thread from={[700, 460]} to={[1290, 460]} bend={0} width={12} dashed tone="cream" at={say('some sandboxes', -0.1)} outAt={say('unless you change', 0)} />
      <Put x={1530} y={440} at={say('some sandboxes', 0)} style={lift}><Globe size={370} /></Put>
      <Put x={990} y={450} at={say('unless you change', -0.1)} style={lift}><Gate size={390} iron={P.cream} /></Put>
      <Strip x={1260} y={810} size={56} tone="red" tilt={1} at={say('change that', -0.1)}>close the network</Strip>
      <Mark x={400} y={400} at={say('switch off', -0.1)} size={250} />
      <Strip x={430} y={810} size={56} tone="cream" tilt={-1} at={say('switch off', 0)}>spare tools off</Strip>
    </>
  );
};

const NoWay: FC = () => {
  const say = useSay();
  return (
    <>
      {[430, 1490].map((x, i) => <Put key={x} x={x} y={330} at={i ? say('move to another', -0.3) : 0} style={lift}><Cloud size={480} colour={P.steel} /></Put>)}
      <Put x={430} y={350} at={0} style={lift}><ModelHead size={190} /></Put>
      <Thread from={[700, 340]} to={[1210, 340]} bend={0} width={11} dashed at={say("doesn't move", -0.1)} />
      <Mark x={960} y={340} at={say('move to another', 0.1)} size={200} />
      <Put x={680} y={790} at={say('So keep your', -0.1)} style={lift}><Binder size={270} label="Our files" /></Put>
      {([['instructions', P.red], ['tools', P.leaf], ['test cases', P.blue]] as const).map(([t, c], i) => <Put key={t} x={1130} y={680 + i * 112} at={say(['instructions', 'tools and test', 'test cases'][i], -0.2)}><Entry w={480} h={98} size={50} colour={c}>{t}</Entry></Put>)}
    </>
  );
};

const ScriptDo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={420} at={0} tilt={-2} style={lift}><DaySheet day="Report?" w={360} h={440} colour={P.red} /></Put>
      <Strip x={420} y={780} size={60} tone="cream" tilt={-1} at={say('Probably not', -0.1)}>probably not</Strip>
      <Put x={980} y={420} at={say('from a file', -0.3)} tilt={2} style={lift}><FileSheet w={320} name="sales" colour={P.leaf} /></Put>
      <Thread from={[1165, 430]} to={[1300, 430]} bend={0} width={13} arrow at={say('code can add', -0.2)} />
      <Put x={1500} y={430} at={say('code can add', -0.1)} style={lift}><Calculator size={330} text="SUM" /></Put>
      <Strip x={1300} y={780} size={60} tone="red" tilt={1} at={say('add them up', -0.1)}>code adds them up</Strip>
    </>
  );
};

const OnceWords: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={430} at={0} style={lift}><Server size={310} /></Put>
      <Strip x={380} y={760} size={48} tone="cream" tilt={-1} at={say('any server', -0.1)}>on any server</Strip>
      <Thread from={[545, 430]} to={[680, 430]} bend={0} width={13} arrow at={say('can do that', -0.2)} />
      <Put x={800} y={430} at={say('can do that', -0.1)} style={lift}><Script size={210} label="sum" colour={P.slate} /></Put>
      <Thread from={[925, 430]} to={[1050, 430]} bend={0} width={13} arrow at={say('calls a model', -0.2)} />
      <Put x={1200} y={430} at={say('calls a model', -0.1)} style={lift}><ModelHead size={250} /></Put>
      <Strip x={1200} y={760} size={52} tone="red" tilt={1} at={say('once for', -0.1)}>one call</Strip>
      <Thread from={[1345, 430]} to={[1450, 430]} bend={0} width={13} arrow at={say('the wording', -0.3)} />
      <Put x={1620} y={430} at={say('the wording', -0.2)} tilt={2} style={lift}><DaySheet day="Report" w={290} h={370} colour={P.red} /></Put>
    </>
  );
};

const PaysOff: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={680} y={520} at={0} tilt={-1.5} style={lift}><PlanBoard w={840} size={62} lines={[{ text: 'open-ended', at: say('open-ended', -0.2), tickAt: say('open-ended', 0.2) }, { text: 'takes long', at: say('takes long', -0.2), tickAt: say('takes long', 0.2) }, { text: 'files, programs', at: say('a place to work', -0.2), tickAt: say('files and programs', 0) }]} /></Put>
      <Put x={1510} y={520} at={0} style={lift}><DeskLamp size={430} /></Put>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={450} at={0} style={lift}><DeskLamp size={540} /></Put>
      <Strip x={400} y={620} size={50} tone="ink" tilt={-1} at={say('a script on', -0.1)}>simple: a script</Strip>
      <Strip x={1430} y={890} size={54} tone="red" tilt={1} at={say('an agent at', -0.1)}>long: a hosted agent</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1520} y={600} at={6} style={lift}><DeskLamp size={420} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: EveryEvening, push: true },
  { Scene: ComputerOff, ground: 'dark' },
  { Scene: Provider, ground: 'night' },
  { Scene: TestPhase, ground: 'wood' },
  { Scene: TheAgent },
  { Scene: Environment, ground: 'blueprint' },
  { Scene: SessionEvents, ground: 'wood' },
  { Scene: TheReport },
  { Scene: Schedule, ground: 'night' },
  { Scene: Nobody, ground: 'dark' },
  { Scene: Bill, ground: 'wood' },
  { Scene: TheData, ground: 'map' },
  { Scene: Network, ground: 'blueprint' },
  { Scene: NoWay },
  { Scene: ScriptDo, ground: 'night' },
  { Scene: OnceWords, ground: 'wood' },
  { Scene: PaysOff, ground: 'blueprint' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 20.3',
  title: "Who writes the report ==when your computer's off?==",
  Art: () => <Motif />,
};
