// AI Agents 13.4, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red puzzle is the motif: a request whose parts have to fit. Big head = the orchestrator, small heads = workers. Green wrap = the vegan main.
import type { FC, ReactNode } from 'react';
import {
  Bar, Barrier, Bubble, CafeSet, Cake, Calculator, CodeLaptop, EndCard, Entry, Guest, Half, lift, LoopArrow, Mark, Memo, Missing, ModelHead, P, PlanBoard,
  Put, PuzzlePiece, Sandwich, SpecialsBoard, Strip, Thread, useSay, Wrap,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const DARK = '#94202a';
/** Four pieces round (x, y); each one arrives on `ats[i]`, and the last can lie `loose` beside its place. */
const Puzzle: FC<{ x: number; y: number; size: number; ats?: number[]; labels?: ReactNode[]; loose?: boolean }> = ({ x, y, size, ats, labels = [], loose }) => (
  <>
    {([[0, 1, 1, 0], [0, 0, -1, -1], [-1, -1, 0, 0], [1, 0, 0, 1]] as const).map((sides, i) => {
      const [dx, dy] = [(i % 2 ? 0.5 : -0.5) * size, (i > 1 ? 0.5 : -0.5) * size];
      const off = loose && i === 3 ? size * 0.3 : 0;
      return <Put key={i} x={x + dx + off} y={y + dy + off} at={ats?.[i] ?? -1} tilt={off ? 12 : 0} style={lift}><PuzzlePiece size={size} sides={[...sides]} colour={i === 0 || i === 3 ? P.red : DARK}>{labels[i]}</PuzzlePiece></Put>;
    })}
  </>
);
const Quote: FC<{ w?: number; size?: number; lines: { text: string; at?: number; mark?: boolean }[] }> = ({ w = 460, size = 48, lines }) => <Memo w={w} size={size} colour={P.red} lines={lines} />;

const Motif: FC = () => <Puzzle x={1470} y={540} size={235} loose />;

const Forty: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1650} y={790} at={0} style={lift}><Guest size={420} /></Put>
      <Put x={1420} y={360} at={say('for lunch for')} tilt={-1}><Bubble size={62} side="right">Lunch for 40,<br />10 of them vegan?</Bubble></Put>
      <Put x={420} y={700} at={say('ten of them', -0.2)} tilt={-3} style={lift}><Wrap size={200} /></Put>
      <Put x={880} y={740} at={say('two kinds', -0.2)} tilt={2} style={lift}><Sandwich size={360} /></Put>
      <Strip x={650} y={930} size={56} tone="red" tilt={-1} at={say('two kinds', 0.3)}>two kinds of mains</Strip>
    </>
  );
};

const Birthday: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={480} at={0} tilt={-2} style={lift}><Memo w={620} size={60} lines={[{ text: 'A birthday' }, { text: 'lunch for 25,', at: say('twenty-five', -0.3) }, { text: '6 vegan,', at: say('six vegans') }, { text: '2 children,', at: say('two children') }, { text: 'a cake if you can', at: say('a cake if') }]} /></Put>
      <Put x={990} y={480} at={say('six vegans')} tilt={-3} style={lift}><Wrap size={200} /></Put>
      <Put x={1240} y={560} at={say('two children')} style={lift}><Guest size={230} colour={P.marker} /></Put>
      <Put x={1410} y={560} at={say('two children', 0.2)} style={lift}><Guest size={230} colour={P.leaf} /></Put>
      <Put x={1670} y={490} at={say('a cake if')} style={lift}><Cake size={270} /></Put>
      <Strip x={1330} y={840} size={60} tone="cream" tilt={-1} at={say('if you can')}>a different order</Strip>
    </>
  );
};

const NewParts: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={440} at={0} style={lift}><PuzzlePiece size={300} sides={[0, 1, 0, 0]} colour={DARK}>mains</PuzzlePiece></Put>
      <Put x={810} y={440} at={say('for the children', -0.4)} tilt={2} style={lift}><PuzzlePiece size={300} sides={[0, 1, 0, -1]}><span style={{ fontSize: 42, marginLeft: 66 }}>children</span></PuzzlePiece></Put>
      <Put x={1200} y={440} at={say('about the cake', -0.4)} tilt={-2}><PuzzlePiece size={300} sides={[0, 0, 0, -1]} ghost><span style={{ color: P.redInk, marginLeft: 66 }}>cake?</span></PuzzlePiece></Put>
      <Put x={1620} y={440} at={say("which isn't even")} style={lift}><SpecialsBoard size={310} /></Put>
      <Strip x={1420} y={770} size={50} tone="red" tilt={-1} at={say('on the menu', -0.2)}>no cake on the menu</Strip>
      <Strip x={610} y={770} size={62} tone="ink" tilt={1} at={say('for the children')}>new parts</Strip>
    </>
  );
};

const InAdvance: FC = () => {
  const say = useSay();
  const at = say('But a model', 0.3);
  return (
    <>
      <Put x={600} y={450} at={0} outAt={at}><Missing w={760} h={480} size={90} colour={P.manila}>the parts?</Missing></Put>
      <Strip x={600} y={830} size={56} tone="cream" tilt={-1} at={say('brings its own', -0.3)}>different every time</Strip>
      <Put x={600} y={450} at={at} tilt={-1.5} style={lift}><PlanBoard w={720} size={62} lines={['the vegans', 'the children', 'the cake'].map((text, i) => ({ text, at: say('can write that', i * 0.3) }))} /></Put>
      <Put x={1430} y={470} at={say('But a model', -0.1)} style={lift}><ModelHead size={420} /></Put>
      <Thread from={[1190, 470]} to={[1010, 470]} bend={0} tone="cream" width={16} arrow at={say('can write that', -0.2)} />
    </>
  );
};

const OnlyPlans: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={450} at={say('reads the request', -0.2)} tilt={-2} style={lift}><Memo w={420} size={50} lines={[{ text: 'A birthday' }, { text: 'lunch for 25' }]} /></Put>
      <Thread from={[560, 450]} to={[680, 450]} bend={0} tone="cream" width={15} arrow at={say('reads the request', 0.2)} />
      <Put x={920} y={450} at={0} style={lift}><ModelHead size={400} /></Put>
      <Strip x={880} y={790} size={52} tone="cream" tilt={-1} at={say('the orchestrator', -0.1)}>the orchestrator</Strip>
      <Thread from={[1150, 450]} to={[1270, 450]} bend={0} tone="cream" width={15} arrow at={say('a list of tasks', -0.5)} />
      <Put x={1540} y={440} at={say('a list of tasks', -0.3)} tilt={2} style={lift}><PlanBoard w={480} size={54} lines={[{ text: 'task 1' }, { text: 'task 2' }, { text: 'task 3' }]} /></Put>
      <Strip x={1560} y={790} size={50} tone="red" tilt={1} at={say('a list of tasks', 0.2)}>only a plan</Strip>
    </>
  );
};

const CheckPlan: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={440} at={0} style={lift}><CodeLaptop size={500} /></Put>
      <Strip x={400} y={770} size={56} tone="cream" tilt={-1} at={say('checks that list')}>checks first</Strip>
      {([['3 tasks', say('checks that list', 0.4), true], ['no tasks', say('with no tasks'), false], ['20 tasks', say('or one with twenty', 0.1), false]] as const).map(([t, at, ok], i) => (
        <div key={t}>
          <Put x={1190} y={240 + i * 240} at={at} tilt={i % 2 ? 1 : -1} style={lift}><Entry w={560} h={160} size={84} colour={ok ? P.green : P.slate}>{t}</Entry></Put>
          <Mark x={1620} y={240 + i * 240} ok={ok} size={170} at={at + 8} />
        </div>
      ))}
    </>
  );
};

const Workers: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2].map((i) => (
        <div key={i}>
          <Put x={430} y={240 + i * 240} at={i === 0 ? 0 : say('each task goes', i * 0.25 - 0.3)} tilt={i % 2 ? 1 : -1} style={lift}><Entry w={460} h={150} size={80}>{`task ${i + 1}`}</Entry></Put>
          <Thread from={[700, 240 + i * 240]} to={[930, 240 + i * 240]} bend={0} width={15} arrow at={say('to a worker', i * 0.25)} />
          <Put x={1090} y={235 + i * 240} at={say('to a worker', i * 0.25 + 0.2)} style={lift}><ModelHead size={180} /></Put>
        </div>
      ))}
      <Strip x={1510} y={360} size={78} tone="red" tilt={-1} at={say('another model call')}>workers</Strip>
      <Strip x={1510} y={600} size={56} tone="ink" tilt={1} at={say('A smaller model')}>smaller model</Strip>
    </>
  );
};

const OnlyItsTask: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={560} at={0} style={lift}><ModelHead size={330} /></Put>
      <Put x={400} y={290} at={say('its own task', -0.2)} tilt={-1.5} style={lift}><Memo w={520} size={52} colour={P.blue} lines={[{ text: '2 lunches' }, { text: 'for children' }]} /></Put>
      <Put x={420} y={700} at={say('and the menu', -0.1)} style={lift}><SpecialsBoard size={290} /></Put>
      <Thread from={[680, 330]} to={[790, 440]} bend={0.1} width={14} arrow at={say('its own task')} />
      <Thread from={[590, 690]} to={[770, 620]} bend={0} width={14} arrow at={say('and the menu', 0.1)} />
      <Put x={1590} y={410} at={say('It never sees')} tilt={2} style={lift}><Memo w={390} size={46} lines={[{ text: 'A birthday' }, { text: 'lunch for 25' }]} /></Put>
      <Put x={1240} y={420} at={say("the customer's request", -0.2)} style={lift}><Barrier size={180} /></Put>
      <Strip x={1420} y={780} size={50} tone="red" tilt={-1} at={say('has to be complete')}>so write it all down</Strip>
    </>
  );
};

const Combine: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2].map((i) => (
        <div key={i}>
          <Put x={360} y={230 + i * 220} at={i === 0 ? 0 : say('all the results', i * 0.25 - 0.4)} tilt={i % 2 ? 1 : -1} style={lift}><Entry w={420} h={140} size={68} colour={P.green}>{`result ${i + 1}`}</Entry></Put>
          <Thread from={[600, 230 + i * 220]} to={[760, 380 + i * 70]} bend={0} tone="cream" width={13} arrow at={say('all the results', i * 0.15)} />
        </div>
      ))}
      <Put x={970} y={450} at={say('a last call', -0.2)} style={lift}><ModelHead size={370} /></Put>
      <Thread from={[1180, 450]} to={[1310, 450]} bend={0} tone="cream" width={15} arrow at={say('writes one quote', -0.2)} />
      <Put x={1560} y={450} at={say('writes one quote')} tilt={2} style={lift}><Quote w={430} size={54} lines={[{ text: 'Your quote' }, { text: 'for Friday' }]} /></Put>
      <Strip x={1500} y={760} size={62} tone="red" tilt={-1} at={say('for the customer')}>one quote</Strip>
    </>
  );
};

const StillWorkflow: FC = () => {
  const say = useSay();
  return (
    <>
      {['plan', 'work', 'combine'].map((t, i) => (
        <div key={t}>
          <Put x={390 + i * 570} y={300} at={i === 0 ? 0 : say('the three stages', i * 0.35 - 0.3)} style={lift}><Entry w={410} h={170} size={74} colour={P.blue}>{t}</Entry></Put>
          {i > 0 && <Thread from={[50 + i * 570, 300]} to={[165 + i * 570, 300]} bend={0} tone="cream" width={15} arrow at={say('the three stages', i * 0.35 - 0.2)} />}
        </div>
      ))}
      <Strip x={960} y={500} size={58} tone="cream" tilt={-1} at={say('in a fixed order')}>a fixed order: workflow</Strip>
      <Put x={450} y={780} at={say('An agent would')} style={lift}><LoopArrow size={290} spin={1.6} /></Put>
      <Strip x={1210} y={780} size={56} tone="red" tilt={1} at={say('what to do after')}>decides as it goes: agent</Strip>
    </>
  );
};

const Overlap: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={530} y={470} at={say('When we tried', 0.1)} tilt={-1.5} style={lift}><Memo w={800} size={62} lines={[{ text: '1  Lunch for 25:' }, { text: '6 vegan,' }, { text: '2 children,' }, { text: 'and a cake' }]} /></Put>
      {([['2  the vegans', 'the vegans'], ['3  the children', 'the children'], ['4  the cake', 'and the cake']] as const).map(([t, p], i) => (
        <div key={t}>
          <Put x={1440} y={250 + i * 220} at={say('we got four', i * 0.2)} tilt={i % 2 ? 1 : -1} style={lift}><Entry w={620} h={150} size={72} colour={P.blue}>{t}</Entry></Put>
          <Thread from={[1110, 250 + i * 220]} to={[800, 420 + i * 84]} bend={0} width={11} arrow at={say(p)} />
        </div>
      ))}
      <Strip x={560} y={820} size={66} tone="red" tilt={-1} at={say('they overlapped')}>they overlap</Strip>
    </>
  );
};

const TwoAnswers: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={430} y={330} at={0} style={lift}><ModelHead size={270} /></Put>
      <Put x={1490} y={330} at={0} style={lift}><ModelHead size={270} /></Put>
      <Strip x={960} y={320} size={50} tone="cream" tilt={-1} at={say("the children's lunch")}>the same 2 children</Strip>
      <Thread from={[430, 490]} to={[430, 590]} bend={0} tone="cream" width={14} arrow at={say('One of them')} />
      <Put x={430} y={720} at={say('cheese sandwiches', -0.2)} tilt={-2} style={lift}><Sandwich size={360} /></Put>
      <Thread from={[1490, 490]} to={[1490, 570]} bend={0} tone="cream" width={14} arrow at={say('and the other one')} />
      <Put x={1490} y={740} at={say('vegan wraps', -0.2)} tilt={3} style={lift}><Wrap size={200} /></Put>
      <Strip x={960} y={740} size={66} tone="red" tilt={1} at={say('vegan wraps', 0.2)}>which one?</Strip>
    </>
  );
};

const CakeNoCake: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={400} at={say('with the cake', -0.6)} style={lift}><Cake size={340} /></Put>
      <Strip x={380} y={690} size={58} tone="cream" tilt={-1} at={say('One worker listed')}>1 cake</Strip>
      <Put x={920} y={410} at={say('another said')}><Missing w={340} h={340} size={64} colour={P.manila}>no cake</Missing></Put>
      <Strip x={890} y={690} size={50} tone="cream" tilt={1} at={say("there wasn't any")}>not on the menu</Strip>
      <Put x={1500} y={420} at={say('the final quote', -0.1)} tilt={2} style={lift}><Quote w={540} size={56} lines={[{ text: 'Your quote:' }, { text: 'a cake', at: say('put both in'), mark: true }, { text: '(not available)', at: say('put both in', 0.3), mark: true }]} /></Put>
      <Strip x={1500} y={760} size={54} tone="red" tilt={-1} at={say('without noticing')}>it didn't notice</Strip>
    </>
  );
};

const CantSee: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Strip x={480} y={170} size={52} tone="cream" tilt={-1} at={0}>you might think</Strip>
        <Put x={280} y={640} at={0} style={lift}><ModelHead size={230} /></Put>
        <Put x={690} y={640} at={0} style={lift}><ModelHead size={230} /></Put>
        <Put x={420} y={380} at={say('sort that out', -0.2)} tilt={-1}><Bubble size={48}>Wraps or sandwiches?</Bubble></Put>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1210} y={490} at={say('But they')} style={lift}><ModelHead size={230} /></Put>
        <Put x={1680} y={490} at={say('But they')} style={lift}><ModelHead size={230} /></Put>
        <Put x={1445} y={470} at={say("can't see each")} style={lift}><div style={{ width: 90, height: 560, background: `repeating-linear-gradient(${P.brown} 0 44px, #4b3222 44px 50px)` }} /></Put>
        <Strip x={1445} y={860} size={50} tone="red" tilt={-1} at={say('how well the job')}>divide the job well</Strip>
      </Half>
    </>
  );
};

const InCode: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={450} at={0} tilt={-1.5} style={lift}><Quote w={580} size={60} lines={[{ text: 'Your quote' }, { text: '6 vegan wraps' }, { text: '17 chicken' }, { text: '2 cheese' }]} /></Put>
      <Put x={1080} y={450} at={say('Your code can')} style={lift}><Calculator size={360} text="25" /></Put>
      {([['guests', 'the number of guests'], ['menu', 'and the menu'], ['totals', 'the totals']] as const).map(([t, p], i) => (
        <div key={t}>
          <Strip x={1470} y={260 + i * 190} size={60} tone={i === 2 ? 'red' : 'ink'} tilt={i % 2 ? 1 : -1} at={say(p)}>{t}</Strip>
          <Mark x={1720} y={255 + i * 190} ok size={120} at={say(p, 0.3)} />
        </div>
      ))}
    </>
  );
};

const Costs: FC = () => {
  const say = useSay();
  return (
    <>
      {([['plan', P.red, 'two calls more'], ['work', P.blue, ''], ['work', P.blue, ''], ['combine', P.red, 'two calls more']] as const).map(([t, c, p], i) => <Bar key={i} x={150} y={230 + i * 165} w={760} h={130} label={t} colour={c} at={p ? say(p, i * 0.1) : 0} />)}
      <Strip x={530} y={910} size={56} tone="red" tilt={-1} at={say('than the work')}>2 calls extra</Strip>
      <Put x={1430} y={440} at={say('If the parts')} tilt={2} style={lift}><PlanBoard w={600} size={62} colour={P.green} lines={['allergy', 'staff', 'hygiene'].map((text) => ({ text, tickAt: say('the same every') }))} /></Put>
      <Strip x={1430} y={840} size={56} tone="cream" tilt={1} at={say('have your list', -0.2)}>you have your list</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Puzzle x={560} y={510} size={290} ats={[0, say('One call splits'), say('workers do'), say('and a last call')]} />
      {([['split', 'One call splits'], ['work', 'workers do'], ['combine', 'and a last call']] as const).map(([t, p], i) => <Strip key={t} x={1380} y={310 + i * 200} size={92} tone={i === 2 ? 'red' : 'ink'} tilt={i % 2 ? 1 : -1} at={say(p)}>{t}</Strip>)}
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Puzzle x={1600} y={690} size={150} ats={[6, 6, 6, 6]} />
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Forty, push: true },
  { Scene: Birthday, ground: 'wood' },
  { Scene: NewParts },
  { Scene: InAdvance, ground: 'dark' },
  { Scene: OnlyPlans, ground: 'night' },
  { Scene: CheckPlan, ground: 'blueprint' },
  { Scene: Workers },
  { Scene: OnlyItsTask, ground: 'map' },
  { Scene: Combine, ground: 'wood' },
  { Scene: StillWorkflow, ground: 'blueprint' },
  { Scene: Overlap },
  { Scene: TwoAnswers, ground: 'night' },
  { Scene: CakeNoCake, ground: 'dark' },
  { Scene: CantSee },
  { Scene: InCode, ground: 'map' },
  { Scene: Costs, ground: 'wood' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 13.4',
  title: 'What if every request ==has different parts?==',
  Art: () => <Motif />,
};
