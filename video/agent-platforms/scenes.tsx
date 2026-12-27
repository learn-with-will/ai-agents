// AI Agents 20.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red steering wheel is the motif: whoever holds it runs the agent. Blue head = the model, slate jumper = a customer.
import type { FC } from 'react';
import {
  AppWindow, Barrier, Bubble, CafeSet, Chain, ChatLine, ChatPhone, Clock, CodeLaptop, DaySheet, EndCard, Entry, Guest, LoopArrow, Memo, ModelHead, NoteFolder, P, PackageBox, PlanBoard, Put, SandBox, Server, StepCard, SteeringWheel, Stopwatch, Strike, Strip, Thread, Ticket, Wrench, lift, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={560} style={lift}><SteeringWheel size={520} /></Put>;

const TwoMore: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1140} y={560} at={say('answers questions', -0.2)} tilt={-2}><StepCard name="sales questions" w={430} h={430} size={46} colour={P.blue}><Bubble size={44} tone="blue">How many?</Bubble></StepCard></Put>
      <Put x={1610} y={560} at={say('writes a report', -0.2)} tilt={2}><StepCard name="evening report" w={430} h={430} size={46} colour={P.red}><Clock size={210} /></StepCard></Put>
      <Strip x={1375} y={880} size={52} tone="red" tilt={-1} at={say("nobody's computer", -0.1)}>all computers off</Strip>
      <Strip x={440} y={790} size={52} tone="ink" tilt={-1} at={say('wants two more', -0.1)}>two more agents</Strip>
    </>
  );
};

const ThreeNeeds: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={480} at={say('runs its loop', -0.6)} tilt={-1.5}><StepCard name="the loop" w={450} h={470} size={60} colour={P.red}><LoopArrow size={240} spin={1.4} /></StepCard></Put>
      <Put x={960} y={480} at={say('runs its tools', -0.4)} tilt={1}><StepCard name="the tools" w={450} h={470} size={60} colour={P.leaf}><Wrench size={130} /></StepCard></Put>
      <Put x={1520} y={480} at={say('starts it', -0.3)} tilt={-1}><StepCard name="the start" w={450} h={470} size={60} colour={P.marker}><Stopwatch size={200} /></StepCard></Put>
      <Strip x={960} y={860} size={60} tone="cream" tilt={-1} at={0}>every agent needs</Strip>
    </>
  );
};

const WAYS = ['your own loop', 'a runner', 'a framework', 'a hosted service'];
const FourWays: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={520} at={0} style={lift}><SteeringWheel size={430} /></Put>
      {WAYS.map((w, i) => <Put key={w} x={1250 + i * 60} y={250 + i * 160} at={say('four ways', i * 0.35 - 0.2)}><Entry w={660} h={120} size={56} colour={[P.slate, P.blue, P.leaf, P.brown][i]}>{i + 1}. {w}</Entry></Put>)}
      <Strip x={1340} y={920} size={54} tone="red" tilt={-1} at={say('you hand over', -0.1)}>you hand over more</Strip>
    </>
  );
};

const OwnLoop: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={530} y={470} at={0} style={lift}><CodeLaptop size={640} /></Put>
      <Thread from={[880, 470]} to={[1140, 470]} bend={0} width={13} arrow at={say('the loop yourself', -0.1)} />
      <Put x={1400} y={450} at={say('the loop yourself', 0)} style={lift}><LoopArrow size={440} spin={1.4} /></Put>
      <Strip x={530} y={850} size={60} tone="ink" tilt={-1} at={say('see every step', -0.1)}>you see every step</Strip>
      <Strip x={1400} y={850} size={60} tone="red" tilt={1} at={say('control it too', -0.1)}>you control it</Strip>
    </>
  );
};

const Runner: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={620} y={480} at={0}><AppWindow name="your program" w={900} h={680} colour={P.slate} size={52}><></></AppWindow></Put>
      <Put x={450} y={520} at={say('comes in a package', -0.2)} tilt={-1.5} style={lift}><PackageBox w={420} h={420} name="runner"><LoopArrow size={210} spin={1.4} /></PackageBox></Put>
      <Put x={870} y={510} at={say('the tools are', -0.2)} style={lift}><Wrench size={170} colour={P.leaf} /></Put>
      <Strip x={1480} y={390} size={58} tone="cream" tilt={-1} at={say('inside your program', -0.1)}>package: the loop</Strip>
      <Strip x={1480} y={590} size={58} tone="red" tilt={1} at={say('yours to run', -0.1)}>you: the tools</Strip>
    </>
  );
};

const Framework: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={520} at={0} style={lift}><PackageBox w={560} h={560} name="framework"><LoopArrow size={270} spin={1.4} /></PackageBox></Put>
      {([['several agents', 350, 330, P.blue, -2], ['saved conversations', 1570, 330, P.leaf, 2], ['approval and tracing', 1570, 700, P.slate, -1]] as const).map(([t, x, y, c, r], i) => (
        <Put key={t} x={x} y={y} at={say(['several agents', 'saved conversations', 'approval and tracing'][i], -0.2)} tilt={r}><Entry w={i ? 540 : 440} h={120} size={46} colour={c}>{t}</Entry></Put>
      ))}
      <Strip x={350} y={700} size={56} tone="red" tilt={1} at={say('puts more', -0.1)}>and more</Strip>
    </>
  );
};

const Hosted: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={700} y={500} at={0}><AppWindow name="the provider" w={1080} h={720} colour={P.slate} size={56}><></></AppWindow></Put>
      <Put x={380} y={520} at={0} style={lift}><Server size={250} /></Put>
      <Put x={690} y={430} at={say('the whole agent', -0.2)} style={lift}><ModelHead size={240} /></Put>
      <Put x={690} y={690} at={say('the whole agent', 0.2)} style={lift}><LoopArrow size={170} spin={1.4} /></Put>
      <Put x={1020} y={560} at={say('a sandbox', -0.2)} style={lift}><SandBox size={350} /></Put>
      <Put x={1560} y={600} at={0} style={lift}><Guest size={330} colour={P.stone} /></Put>
      <Strip x={1540} y={300} size={54} tone="red" tilt={2} at={say('for you', -0.1)}>nothing to run</Strip>
    </>
  );
};

const Simplest: FC = () => {
  const say = useSay();
  return (
    <>
      {WAYS.map((w, i) => <Put key={w} x={530 + i * 260} y={800 - i * 175} at={i * 4}><Entry w={580} h={126} size={52} colour={i ? P.steel : P.red}>{w}</Entry></Put>)}
      <Strip x={440} y={935} size={60} tone="ink" tilt={-1} at={say('Start with', -0.1)}>start here</Strip>
      <Put x={1580} y={760} at={say('a few questions', -0.2)} tilt={2}><Bubble size={64}>And then?</Bubble></Put>
    </>
  );
};

const Control: FC = () => {
  const say = useSay();
  return (
    <>
      {[330, 1590].map((x, i) => <Put key={x} x={x} y={430} at={i * 4} tilt={i ? 1.5 : -1.5}><StepCard name={i ? 'order' : 'request'} w={380} h={400} size={56} colour={i ? P.leaf : P.blue}>{i ? <Ticket size={150} label="order" /> : <Bubble size={44}>A big order</Bubble>}</StepCard></Put>)}
      <Put x={960} y={450} at={say('single steps', -0.2)} style={lift}><Barrier size={520} /></Put>
      <Strip x={960} y={250} size={60} tone="red" tilt={-1} at={say('an approval', -0.1)}>approval first</Strip>
      <Strip x={620} y={820} size={56} tone="cream" tilt={-1} at={say('your own loop', -0.1)}>your own loop</Strip>
      <Strip x={1290} y={820} size={56} tone="cream" tilt={1} at={say('or a framework', -0.1)}>or a framework</Strip>
    </>
  );
};

const ChangeProvider: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={470} at={0} style={lift}><CodeLaptop size={420} /></Put>
      <Put x={1520} y={290} at={0} style={lift}><ModelHead size={240} /></Put>
      <Put x={1520} y={740} at={say('change the provider', -0.2)} style={lift}><ModelHead size={240} colour={P.leaf} /></Put>
      <Thread from={[610, 560]} to={[1360, 740]} bend={0} width={10} tone="cream" dashed at={say('change the provider', 0)} />
      <Put x={985} y={345} at={say('ties you to one', -0.4)} tilt={-7} style={lift}><Chain size={205} links={3} /></Put>
      <Strip x={820} y={850} size={58} tone="red" tilt={-1} at={say('ties you to one', 0)}>hosted: tied to one</Strip>
    </>
  );
};

const YourData: FC = () => {
  const say = useSay();
  const go = say('stores the', -0.3);
  return (
    <>
      <Put x={400} y={420} at={0} style={lift}><CodeLaptop size={420} /></Put>
      <Strip x={400} y={720} size={56} tone="ink" tilt={-1} at={0}>at the café</Strip>
      <Put x={1500} y={440} at={say('a hosted service', -0.2)} style={lift}><Server size={370} /></Put>
      <Strip x={1500} y={760} size={56} tone="red" tilt={1} at={say('at the provider', -0.1)}>at the provider</Strip>
      <Thread from={[640, 560]} to={[1040, 560]} bend={0} width={12} arrow at={go} />
      <Put x={860} y={400} at={say('where your data', -0.2)} moveAt={go} to={[1120, 400]} style={lift}><NoteFolder size={290} label="data" /></Put>
    </>
  );
};

const AtCafe: FC = () => {
  const say = useSay();
  return (
    <>
      {([['order assistant', 'its own loop', 'the order assistant', 'its own loop', P.red], ['sales questions', 'a framework', 'the sales questions', 'to a framework', P.leaf], ['files, programs', 'a hosted service', 'long jobs', 'to a hosted', P.brown]] as const).map(([job, choice, a, b, c], i) => (
        <div key={job}>
          <Put x={510} y={270 + i * 250} at={say(a, -0.2)} tilt={i % 2 ? 1 : -1}><Entry w={600} h={150} size={62}>{job}</Entry></Put>
          <Thread from={[840, 270 + i * 250]} to={[1050, 270 + i * 250]} bend={0} width={13} arrow at={say(b, -0.2)} />
          <Put x={1410} y={270 + i * 250} at={say(b, -0.1)} tilt={i % 2 ? -1 : 1}><Entry w={640} h={150} size={62} colour={c}>{choice}</Entry></Put>
        </div>
      ))}
    </>
  );
};

const OnRequest: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1160} y={560} at={0} tilt={-2}><ChatPhone w={440} h={800}><ChatLine mine size={42} at={say('writes and waits', -0.2)}>Two lattes, please.</ChatLine></ChatPhone></Put>
      <Put x={1620} y={750} at={0} style={lift}><Guest size={400} /></Put>
      <Put x={1620} y={350} at={say('and waits', 0.1)} style={lift}><Stopwatch size={250} /></Put>
      <Strip x={500} y={760} size={58} tone="red" tilt={-1} at={say('come quickly', -0.1)}>answer quickly</Strip>
    </>
  );
};

const Background: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={270} y={430} at={0} style={lift}><Stopwatch size={290} /></Put>
      <Strip x={350} y={720} size={44} tone="cream" tilt={-1} at={say('may take minutes', -0.1)}>takes minutes</Strip>
      {['quote', 'quote', 'quote'].map((t, i) => <Put key={i} x={660 + i * 210} y={430} at={say('into a queue', i * 0.2 - 0.3)} tilt={i - 1} style={lift}><Ticket size={185} label={t} colour={i === 2 ? P.red : P.steel} /></Put>)}
      <Strip x={870} y={860} size={52} tone="red" tilt={1} at={say('will follow', -0.2)}>"your quote will follow"</Strip>
      <Thread from={[1200, 430]} to={[1340, 430]} bend={0} width={13} arrow at={say('a separate program', -0.3)} />
      <Put x={1560} y={440} at={say('a separate program', -0.2)} style={lift}><CodeLaptop size={390} /></Put>
      <Strip x={1560} y={720} size={48} tone="cream" tilt={-1} at={say('do the work', -0.1)}>own program</Strip>
    </>
  );
};

const Schedule: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={370} y={450} at={0} style={lift}><Clock size={400} /></Put>
      <Strip x={370} y={790} size={58} tone="cream" tilt={-1} at={say('on a schedule', -0.1)}>22:00</Strip>
      <Thread from={[610, 450]} to={[770, 450]} bend={0} width={13} arrow at={say('a server can', -0.2)} />
      <Put x={960} y={450} at={say('a server can', -0.1)} style={lift}><Server size={310} /></Put>
      <Thread from={[1140, 450]} to={[1300, 450]} bend={0} width={13} arrow at={say('every evening', -0.1)} />
      <Put x={1530} y={450} at={say('every evening', 0)} tilt={2} style={lift}><DaySheet day="Sales" w={350} h={440} colour={P.red} /></Put>
      <Strip x={1240} y={820} size={58} tone="red" tilt={1} at={say('without anybody', -0.1)}>nobody there</Strip>
    </>
  );
};

const Smarter: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={220} size={76} tone="cream" tilt={-1} at={0}>bigger platform = smarter</Strip>
      <Strike x={960} y={220} w={1300} at={say('But the model', -0.1)} tilt={-2} />
      <Put x={420} y={600} at={say('But the model', 0.1)} style={lift}><ModelHead size={320} /></Put>
      <Strip x={420} y={890} size={54} tone="red" tilt={-1} at={say('does the thinking', -0.1)}>thinks</Strip>
      <Put x={960} y={600} at={say('your tools', -0.2)} style={lift}><Wrench size={150} colour={P.leaf} /></Put>
      <Strip x={960} y={890} size={54} tone="cream" tilt={1} at={say('your tools', 0)}>tools</Strip>
      <Put x={1480} y={600} at={say('and instructions', -0.2)} tilt={2}><Memo w={480} size={54} colour={P.red} lines={[{ text: 'You take' }, { text: 'café orders.' }]} /></Put>
      <Strip x={1480} y={890} size={54} tone="cream" tilt={-1} at={say('and instructions', 0)}>instructions</Strip>
    </>
  );
};

const WriteDown: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={800} y={530} at={0} tilt={-1.5} style={lift}><PlanBoard w={1000} size={64} lines={[{ text: 'Who runs the loop?', at: say('runs the loop', -0.3) }, { text: 'Who runs the tools?', at: say('runs the tools', -0.3) }, { text: 'What starts it?', at: say('what starts it', -0.2) }, { text: 'Where is its data?', at: say('where its data', -0.2) }]} /></Put>
      <Put x={1560} y={560} at={2} style={lift}><SteeringWheel size={330} /></Put>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={430} at={0} style={lift}><SteeringWheel size={540} /></Put>
      <Strip x={370} y={700} size={60} tone="ink" tilt={-1} at={say('You do', 0)}>you</Strip>
      <Strip x={960} y={860} size={60} tone="ink" tilt={1} at={say('a package', -0.1)}>a package</Strip>
      <Strip x={1550} y={700} size={60} tone="red" tilt={-1} at={say('a provider', -0.1)}>a provider</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1520} y={600} at={6} style={lift}><SteeringWheel size={430} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: TwoMore, push: true },
  { Scene: ThreeNeeds, ground: 'wood' },
  { Scene: FourWays, ground: 'night' },
  { Scene: OwnLoop },
  { Scene: Runner, ground: 'blueprint' },
  { Scene: Framework, ground: 'wood' },
  { Scene: Hosted, ground: 'sky' },
  { Scene: Simplest },
  { Scene: Control, ground: 'night' },
  { Scene: ChangeProvider, ground: 'wood' },
  { Scene: YourData, ground: 'map' },
  { Scene: AtCafe },
  { Scene: OnRequest, push: true },
  { Scene: Background, ground: 'blueprint' },
  { Scene: Schedule, ground: 'night' },
  { Scene: Smarter, ground: 'dark' },
  { Scene: WriteDown, ground: 'wood' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 20.1',
  title: 'Who runs your agent ==when you go home?==',
  Art: () => <Motif />,
};
