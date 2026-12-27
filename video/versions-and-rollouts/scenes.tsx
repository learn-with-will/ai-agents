// AI Agents 20.6, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red birdcage is the motif: its yellow canary is the new version. Blue = the current version, yellow = the new one.
import type { FC } from 'react';
import {
  Bar, Birdcage, BrowserWindow, Bubble, Bust, CafeSet, Clock, Croissant, DaySheet, Dots, EndCard, Entry, FACE, Figure, Guest, Lever, LoopArrow, LoyaltyCard, Mark, Memo, ModelHead, Muffin, NoteFolder, P, PlanBoard, PuzzlePiece, Put, Receipt, Ring, Stairs, StepCard, Strip, TestTube, Thread, VersionTag, lift, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1510} y={570} style={lift}><Birdcage size={490} /></Put>;

const OneSentence: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1400} y={470} at={0} tilt={-1.5}><Memo w={760} size={58} colour={P.blue} lines={[{ text: 'You take café orders.' }, { text: 'Be short and kind.' }, { text: 'Offer a pastry', at: say('offer a pastry', -0.1), mark: true }, { text: 'with every coffee.', at: say('with every coffee', -0.1), mark: true }]} /></Put>
      <Strip x={1400} y={840} size={56} tone="red" tilt={1} at={say('one new sentence', -0.1)}>one new sentence</Strip>
    </>
  );
};

const JustTea: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={370} y={690} at={0} style={lift}><Guest size={420} /></Put>
      <Put x={560} y={280} at={say('just a tea', -0.2)} tilt={-1}><Bubble size={68}>Just a tea.</Bubble></Put>
      {Array.from({ length: 6 }, (_, i) => <Put key={i} x={1130 + (i % 3) * 250} y={i < 3 ? 380 : 620} at={say('pastries on', i * 0.18 - 0.2)} tilt={i * 5 - 12} style={lift}>{i % 2 ? <Croissant size={230} /> : <Muffin size={190} />}</Put>)}
      <Strip x={1380} y={870} size={56} tone="red" tilt={1} at={say("can't see that", -0.1)}>you can't see it</Strip>
    </>
  );
};

const ThreeThings: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={480} at={say('which version', -0.4)} tilt={-1.5}><StepCard name="know it" w={450} h={480} size={60} colour={P.blue}><VersionTag size={300} text="v7" /></StepCard></Put>
      <Put x={960} y={480} at={say('test a change', -0.2)} tilt={1}><StepCard name="test it" w={450} h={480} size={60} colour={P.leaf}><TestTube size={280} /></StepCard></Put>
      <Put x={1520} y={480} at={say('able to go back', -0.2)} tilt={-1}><StepCard name="undo it" w={450} h={480} size={60} colour={P.red}><LoopArrow size={240} spin={-1.6} /></StepCard></Put>
    </>
  );
};

const Word: FC<{ children: string; dark?: boolean }> = ({ children, dark }) => <span style={{ fontFamily: FACE.sans, fontWeight: 800, fontSize: 42, color: dark ? P.ink : P.cream, whiteSpace: 'nowrap' }}>{children}</span>;
const PIECES = [['model', 'its model', P.blue, [0, 1, 1, 0]], ['instructions', 'its instructions', P.red, [0, 0, 1, -1]], ['tools', 'its tools', P.leaf, [-1, 1, 0, 0]], ['your code', 'your code', P.brown, [-1, 0, 0, -1]]] as const;

const FourParts: FC = () => {
  const say = useSay();
  return (
    <>
      {PIECES.map(([t, p, c, s], i) => <Put key={t} x={790 + (i % 2) * 340} y={350 + Math.floor(i / 2) * 340} at={say(p, -0.2)} style={lift}><PuzzlePiece size={340} colour={c} sides={[...s]}><div style={{ paddingLeft: i % 2 ? 74 : 0, zoom: 0.84 }}><Word>{t}</Word></div></PuzzlePiece></Put>)}
      <Strip x={350} y={520} size={46} tone="cream" tilt={-2} at={0}>its behavior</Strip>
      <Strip x={1590} y={520} size={56} tone="red" tilt={2} at={say('your code', 0.4)}>= a version</Strip>
    </>
  );
};

const NewName: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={450} at={0} tilt={-2} style={lift}><VersionTag size={330} text="v7" /></Put>
      <Thread from={[520, 450]} to={[650, 450]} bend={0} width={13} arrow at={say('a new version', -0.3)} />
      <Put x={850} y={450} at={say('a new version', -0.2)} tilt={2} style={lift}><VersionTag size={360} text="v8" colour={P.marker} /></Put>
      <Strip x={600} y={740} size={56} tone="red" tilt={-1} at={say('Give it a name', -0.1)}>give it a name</Strip>
      <Put x={1270} y={430} at={say('with every trace', -0.2)} tilt={-2} style={lift}><Receipt w={330} head="Trace" size={40} lines={[{ text: 'v8', colour: P.brown }, { colour: P.blue }, { colour: P.leaf }]} /></Put>
      <Put x={1640} y={460} at={say('every saved session', -0.2)} tilt={2} style={lift}><NoteFolder size={320} label="v8" colour={P.steel} /></Put>
      <Strip x={1460} y={800} size={50} tone="cream" tilt={1} at={say('record that name', -0.1)}>recorded everywhere</Strip>
    </>
  );
};

const Retired: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1400} y={460} at={0} style={lift}><ModelHead size={420} colour={P.stone} /></Put>
      <Strip x={1400} y={850} size={62} tone="red" tilt={1} at={say('retire old ones', -0.1)}>retired</Strip>
      <Put x={400} y={460} at={0} tilt={-1}><Entry w={440} h={150} size={66} colour={P.blue}>request</Entry></Put>
      <Thread from={[650, 460]} to={[1080, 460]} bend={0} width={13} tone="cream" arrow at={say('requests to them', -0.2)} />
      <Mark x={870} y={460} at={say('fail', 0)} size={210} />
    </>
  );
};

const Reminder: FC = () => {
  const say = useSay();
  return (
    <>
      {['January', 'April', 'July'].map((m, i) => <Put key={m} x={300 + i * 320} y={430} at={i * 5} tilt={i - 1} style={lift}><DaySheet day={m} w={280} h={370} /></Put>)}
      {[0, 1, 2].map((i) => <Ring key={i} x={300 + i * 320} y={480} r={110} ry={110} at={say('three months', i * 0.2 - 0.3)} />)}
      <Strip x={620} y={760} size={56} tone="red" tilt={-1} at={say('three months', -0.1)}>every three months</Strip>
      <Put x={1480} y={430} at={say("your provider's page", -0.3)} tilt={1.5} style={lift}><BrowserWindow size={560}><text x="28" y="66" fontFamily="Inter" fontWeight="800" fontSize="34" fill={P.ink}>Old models</text>{[104, 140, 176].map((y, i) => <rect key={y} x="28" y={y} width={[330, 280, 310][i]} height="14" fill={i === 1 ? P.red : P.stone} />)}</BrowserWindow></Put>
      <Strip x={1440} y={760} size={46} tone="ink" tilt={1} at={say("your provider's page", 0)}>your provider's page</Strip>
    </>
  );
};

const TestFirst: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={430} at={0} tilt={-4} style={lift}><TestTube size={520} colour={P.blue} /></Put>
      <Put x={620} y={430} at={say('Run your evals', -0.2)} tilt={4} style={lift}><TestTube size={520} colour={P.marker} /></Put>
      <Put x={310} y={830} at={0} style={lift}><VersionTag size={210} text="v7" /></Put>
      <Put x={640} y={830} at={say('Run your evals', 0)} style={lift}><VersionTag size={210} text="v8" colour={P.marker} /></Put>
      <Put x={1330} y={520} at={say('compare the', -0.3)} tilt={1.5} style={lift}><PlanBoard w={760} size={60} lines={[{ text: 'successes', at: say('successes', -0.1) }, { text: 'failed cases', at: say('failed cases', -0.1) }, { text: 'steps', at: say('the steps', 0) }, { text: 'cost', at: say('the cost', 0) }]} /></Put>
    </>
  );
};

const NotBetter: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={470} at={0} style={lift}><ModelHead size={390} colour={P.marker} /></Put>
      <Put x={1200} y={350} at={say('solve harder tasks', -0.2)} tilt={-1}><Entry w={640} h={180} size={76} colour={P.leaf}>harder tasks</Entry></Put>
      <Mark x={1650} y={350} ok at={say('solve harder tasks', 0.1)} size={170} />
      <Put x={1200} y={650} at={say('ignore a rule', -0.2)} tilt={1}><Entry w={640} h={180} size={76} colour={P.slate}>an old rule</Entry></Put>
      <Mark x={1650} y={650} at={say('ignore a rule', 0.1)} size={170} />
      <Strip x={420} y={850} size={58} tone="cream" tilt={-1} at={0}>a new model</Strip>
    </>
  );
};

const CanaryRelease: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={500} at={0} style={lift}><Birdcage size={430} /></Put>
      {Array.from({ length: 15 }, (_, i) => <Put key={i} x={860 + (i % 5) * 215} y={230 + Math.floor(i / 5) * 230} at={i * 1} style={lift}><Bust size={150} colour={i === 1 || i === 8 ? P.marker : P.steel} /></Put>)}
      <Strip x={1290} y={900} size={60} tone="red" tilt={-1} at={say('a canary release', -0.1)}>canary release</Strip>
    </>
  );
};

const OneInTen: FC = () => {
  const say = useSay();
  const go = say('one customer in ten', 0);
  return (
    <>
      {Array.from({ length: 10 }, (_, i) => <Put key={i} x={330 + (i % 5) * 315} y={i < 5 ? 280 : 610} at={i * 2} style={lift}><Bust size={210} colour={P.blue} /></Put>)}
      <Put x={330 + 2 * 315} y={280} at={go} style={lift}><Bust size={210} colour={P.marker} /></Put>
      <Put x={960} y={112} at={go + 6} tilt={0} style={lift}><VersionTag size={150} text="v8" colour={P.marker} /></Put>
      <Strip x={560} y={880} size={58} tone="red" tilt={-1} at={go}>one in ten: new</Strip>
      <Strip x={1330} y={880} size={58} tone="ink" tilt={1} at={say('the other customers', -0.1)}>the others: current</Strip>
    </>
  );
};

const SameCustomer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={430} at={0} tilt={-2} style={lift}><LoyaltyCard w={600} number="cust-0042" /></Put>
      <Thread from={[770, 430]} to={[960, 430]} bend={0} width={13} arrow at={say('decides which one', -0.2)} />
      <Put x={1150} y={430} at={say('decides which one', -0.1)} tilt={2} style={lift}><VersionTag size={300} text="v8" colour={P.marker} /></Put>
      {[0, 1, 2].map((i) => <Put key={i} x={1580} y={270 + i * 160} at={say('the same version', i * 0.2 - 0.2)}><Entry w={330} h={124} size={50} colour={P.brown}>{`visit: v8`}</Entry></Put>)}
      <Strip x={960} y={820} size={60} tone="red" tilt={-1} at={say('nothing changes', -0.1)}>no switch in the middle</Strip>
    </>
  );
};

const OurTest: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={190} size={58} tone="ink" tilt={-1} at={0}>1,000 made-up customers</Strip>
      <Bar x={200} y={790} w={1347} h={150} colour={P.blue} label="v7: 886" at={say('made-up customers', -0.2)} dur={20} />
      <Bar x={1547} y={790} w={173} h={150} colour={P.marker} label="v8" at={say('and a hundred', 0)} />
      <Figure x={960} y={470} to={114} at={say('and a hundred', 0)} size={330} />
    </>
  );
};

const WaitABit: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1].map((r) => (
        <div key={r}>
          <Put x={300} y={300 + r * 240} at={r * 5} style={lift}><VersionTag size={230} text={r ? 'v8' : 'v7'} colour={r ? P.marker : P.blue} /></Put>
          <Put x={810} y={300 + r * 240} at={3 + r * 5}><Dots size={100} marks={r ? [1, 1, 0, 1, 1] : [1, 0, 1, 1, 0]} /></Put>
        </div>
      ))}
      <Strip x={660} y={800} size={60} tone="cream" tilt={-1} at={say('can be chance', -0.1)}>could be chance</Strip>
      <Put x={1500} y={420} at={say('so wait until', -0.1)} style={lift}><Clock size={400} /></Put>
      <Strip x={1500} y={800} size={60} tone="red" tilt={1} at={say('so wait until', 0)}>wait for more</Strip>
    </>
  );
};

const UpOrBack: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={440} at={0} style={lift}><Stairs size={640} /></Put>
      <Strip x={520} y={820} size={58} tone="cream" tilt={-1} at={say('raise its share', -0.1)}>raise it in steps</Strip>
      <Put x={1430} y={440} at={say("If it doesn't", -0.1)} style={lift}><Lever size={420} at={say('share to zero', 0)} /></Put>
      <Strip x={1430} y={820} size={58} tone="red" tilt={1} at={say('share to zero', 0)}>or back to 0</Strip>
    </>
  );
};

const OpenOnes: FC = () => {
  const say = useSay();
  return (
    <>
      <Thread from={[250, 430]} to={[1580, 430]} bend={0} width={11} tone="ink" at={0} dur={20} />
      {[0, 1, 2, 3].map((i) => <Put key={i} x={400 + i * 370} y={430} at={i < 2 ? i * 5 : say('should end with', (i - 2) * 0.25 - 0.2)} tilt={i % 2 ? 2 : -2} style={lift}><VersionTag size={280} text="v7" /></Put>)}
      <Strip x={400} y={250} size={54} tone="ink" tilt={-1} at={say('that started with', -0.1)}>started</Strip>
      <Strip x={1510} y={250} size={54} tone="ink" tilt={1} at={say('should end with', 0.4)}>ended</Strip>
      <Strip x={960} y={760} size={60} tone="red" tilt={-1} at={say("don't delete that", -0.1)}>keep v7 until then</Strip>
    </>
  );
};

const OneAtATime: FC = () => {
  const say = useSay();
  const piece = (t: string, c: string, dark?: boolean) => <PuzzlePiece size={320} colour={c} sides={[0, 0, 0, 0]}><Word dark={dark}>{t}</Word></PuzzlePiece>;
  return (
    <>
      <Put x={360} y={420} at={0} style={lift}>{piece('instructions', P.marker, true)}</Put>
      <Mark x={360} y={690} ok at={say('one thing at', 0)} size={160} />
      <Strip x={360} y={870} size={52} tone="cream" tilt={-1} at={say('one thing at', -0.1)}>one change</Strip>
      <Put x={1040} y={420} at={say('the model and', -0.2)} style={lift}>{piece('model', P.marker, true)}</Put>
      <Put x={1420} y={420} at={say('the instructions', -0.2)} style={lift}>{piece('instructions', P.marker, true)}</Put>
      <Mark x={1230} y={690} at={say('together', -0.1)} size={160} />
      <Strip x={1230} y={870} size={52} tone="red" tilt={1} at={say('together', 0)}>two at once</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={500} at={0} style={lift}><Birdcage size={510} /></Put>
      <Strip x={390} y={400} size={58} tone="ink" tilt={-1} at={say('Name the version', 0)}>name it</Strip>
      <Strip x={390} y={680} size={58} tone="ink" tilt={1} at={say('test it', 0)}>test it</Strip>
      <Strip x={1520} y={400} size={48} tone="ink" tilt={1} at={say('a few customers', -0.1)}>a few customers</Strip>
      <Strip x={1530} y={680} size={58} tone="red" tilt={-1} at={say('the way back', -0.1)}>a way back</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1520} y={600} at={6} style={lift}><Birdcage size={400} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: OneSentence, push: true },
  { Scene: JustTea },
  { Scene: ThreeThings, ground: 'night' },
  { Scene: FourParts, ground: 'wood' },
  { Scene: NewName, ground: 'blueprint' },
  { Scene: Retired, ground: 'dark' },
  { Scene: Reminder },
  { Scene: TestFirst, ground: 'night' },
  { Scene: NotBetter, ground: 'wood' },
  { Scene: CanaryRelease, ground: 'sky' },
  { Scene: OneInTen },
  { Scene: SameCustomer, ground: 'blueprint' },
  { Scene: OurTest, ground: 'map' },
  { Scene: WaitABit, ground: 'night' },
  { Scene: UpOrBack, ground: 'wood' },
  { Scene: OpenOnes },
  { Scene: OneAtATime, ground: 'dark' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 20.6',
  title: 'How do you change ==an agent safely?==',
  Art: () => <Motif />,
};
