// AI Agents 12.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red clipboard is the motif: the agent's plan. Green wrap = vegan main, yellow glass = lemonade. Blue = tool call, green = result.
import type { FC } from 'react';
import {
  Barrier, Bubble, CafeSet, Checklist, Clock, CodeLaptop, Cup, EndCard, Entry, Eye, FileSheet, Guest, Half, Lemonade, lift, Mark, Memo, Missing, ModelHead, P, PlanBoard,
  Put, RowCard, Sandwich, SpecialsBoard, Staff, StopSign, Strip, Thread, useSay, useScene, Wrap,
  type PaperSceneDef, type PlanLine, type ThumbnailDef,
} from '@paper';

const STEPS = ['vegan wraps', 'lemonade', 'chicken'];
const plan = (done: number): PlanLine[] => STEPS.map((text, i) => ({ text, tickAt: i < done ? -1 : undefined }));

const Motif: FC = () => <Put x={1500} y={560} tilt={3} style={lift}><PlanBoard w={520} size={54} rows={5} lines={[...plan(1), { text: 'answer' }]} /></Put>;

const Lunch: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1560} y={760} at={0} style={lift}><Guest size={440} /></Put>
      <Put x={1430} y={330} at={say('lunch on Friday')} tilt={-1}><Bubble size={62} side="right">Lunch on Friday?</Bubble></Put>
      <Strip x={430} y={560} size={80} tone="ink" tilt={-1} at={say('forty people')}>40 people</Strip>
      <Strip x={430} y={715} size={80} tone="red" tilt={1} at={say('Ten of them')}>10 vegan</Strip>
      <Put x={830} y={760} at={say('a main and', -0.4)} tilt={-3} style={lift}><Wrap size={210} /></Put>
      <Put x={1120} y={760} at={say('a lemonade', -0.4)} tilt={2} style={lift}><Lemonade size={190} /></Put>
    </>
  );
};

const ThreeThings: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={450} at={say('Before it can', 0.2)} style={lift}><SpecialsBoard size={400} /></Put>
      <Strip x={380} y={800} size={48} tone="cream" tilt={-1} at={say('the catering menu')}>read the menu</Strip>
      <Thread from={[600, 470]} to={[690, 470]} bend={0} width={14} arrow at={say("check Friday's")} />
      <Put x={960} y={470} at={say("check Friday's")} tilt={1} style={lift}><RowCard head="Friday" w={480} colour={P.green} rows={[{ k: 'lemonade' }, { k: 'wraps' }, { k: 'chicken' }]} /></Put>
      <Strip x={960} y={800} size={48} tone="cream" tilt={1} at={say('stock of each')}>check the stock</Strip>
      <Thread from={[1220, 470]} to={[1320, 470]} bend={0} width={14} arrow at={say('notice anything')} />
      <Put x={1430} y={470} at={say('notice anything')} style={lift}><Wrap size={170} /></Put>
      <Put x={1640} y={470} at={say('notice anything', 0.3)}><Wrap size={170} ghost /></Put>
      <Strip x={1540} y={800} size={48} tone="red" tilt={-1} at={say('runs short', -0.4)}>what runs short</Strip>
    </>
  );
};

const BrokenPromise: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={600} at={0} style={lift}><ModelHead size={420} /></Put>
      <Put x={700} y={230} at={say('ends up promising')} tilt={-1}><Bubble size={72}>Lunch for 40? Sure!</Bubble></Put>
      <Put x={1390} y={640} at={say("food it can't", -0.2)}><Missing w={540} h={340} size={72} colour={P.manila}>no food</Missing></Put>
      <Mark x={1640} y={480} size={210} at={say("can't make")} />
      <Strip x={420} y={930} size={56} tone="cream" tilt={-1} at={say('just one of')}>one check missed</Strip>
    </>
  );
};

const LostInPile: FC = () => {
  const say = useSay();
  const first = say('results keep');
  const more = say('gets lost', -0.4);
  const cards: [string, number, number, number, number][] = [['the menu', 1330, 300, -3, first], ['60 lemonades', 1450, 480, 2, first + 14], ['6 wraps', 1290, 650, -1, first + 28], ['20 cheese', 620, 420, 3, more], ['50 fruit cups', 760, 560, -4, more + 7], ['30 chicken', 560, 690, 2, more + 14]];
  return (
    <>
      <Put x={640} y={540} at={0} tilt={-2} style={lift}><Memo w={840} size={64} lines={[{ text: 'still check' }, { text: 'the lemonade', mark: true }]} /></Put>
      {cards.map(([t, x, y, r, at]) => <Put key={t} x={x} y={y} at={at} tilt={r} style={lift}><Entry w={560} h={150} size={66} colour={P.green}>{t}</Entry></Put>)}
      <Strip x={1370} y={880} size={60} tone="red" tilt={-1} at={more + 16}>lost in the pile</Strip>
    </>
  );
};

const WriteList: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={560} at={0} style={lift}><ModelHead size={420} /></Put>
      <Put x={1330} y={520} at={say('People write')} tilt={2} style={lift}><PlanBoard w={820} size={62} rows={4} lines={[{ text: 'read the menu', at: say('smaller tasks', -0.6), tickAt: say('works through') }, { text: 'check the stock', at: say('smaller tasks', -0.2), tickAt: say('works through', 0.6) }, { text: 'see what is short', at: say('smaller tasks', 0.2) }, { text: 'answer', at: say('smaller tasks', 0.6) }]} /></Put>
      <Thread from={[660, 540]} to={[880, 540]} bend={0.1} tone="cream" width={14} arrow at={say('an agent can too')} />
    </>
  );
};

const CodeSees: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={300} y={420} at={0} style={lift}><ModelHead size={330} /></Put>
      <Thread from={[490, 420]} to={[1050, 420]} bend={0} tone="cream" width={14} arrow at={say('with a tool')} />
      <Put x={760} y={330} at={say('with a tool', -0.3)} tilt={-1} style={lift}><Entry w={430} h={110} size={54} colour={P.blue}>update plan</Entry></Put>
      <Put x={1390} y={420} at={say('which means')} style={lift}><CodeLaptop size={620} /></Put>
      <Put x={1390} y={370} at={say('can see the plan', -0.2)} tilt={2} style={lift}><PlanBoard w={360} size={38} lines={plan(1)} /></Put>
      {([['see it', 'can see the plan'], ['save it', 'save it'], ['show it', 'show it']] as const).map(([t, p], i) => <Strip key={t} x={480 + i * 480} y={860} size={72} tone={i === 2 ? 'red' : 'cream'} tilt={i % 2 ? 1 : -1} at={say(p)}>{t}</Strip>)}
    </>
  );
};

const WholeList: FC = () => {
  const say = useSay();
  const at = [0, say('sends the whole'), say('ticked off', -0.3)];
  return (
    <>
      {[1, 2, 3].map((n, i) => (
        <div key={n}>
          <Put x={370 + i * 590} y={470} at={at[i]} tilt={[-1.5, 1, -1][i]} dimAt={i < 2 ? say('the latest') : undefined} style={lift}><PlanBoard w={470} size={50} lines={plan(n)} /></Put>
          {i > 0 && <Thread from={[30 + i * 590, 470]} to={[115 + i * 590, 470]} bend={0} width={13} arrow at={at[i]} />}
        </div>
      ))}
      <Strip x={1470} y={860} size={56} tone="red" tilt={-1} at={say('is always', -0.2)}>always complete</Strip>
    </>
  );
};

const FileCopy: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={430} at={0} style={lift}><CodeLaptop size={500} /></Put>
      <Thread from={[640, 430]} to={[760, 430]} bend={0} width={14} arrow at={say('into a file')} />
      <Put x={980} y={430} at={say('into a file')} tilt={1} style={lift}><FileSheet w={400} name="plan file"><div style={{ marginTop: 24, marginLeft: 14 }}><PlanBoard w={325} size={35} lines={plan(2)} /></div></FileSheet></Put>
      <Thread from={[1330, 430]} to={[1210, 430]} bend={0} width={14} arrow at={say('can follow')} />
      <Put x={1560} y={450} at={say('your staff')} style={lift}><Staff size={430} /></Put>
      <Put x={360} y={430} at={say('program stops')} enter="stamp" style={lift}><StopSign size={250} post={false} /></Put>
      <Strip x={980} y={880} size={62} tone="red" tilt={-1} at={say('how far it got')}>this far: 2 of 3</Strip>
    </>
  );
};

const SixWraps: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={590} at={0} style={lift}><ModelHead size={360} /></Put>
      {Array.from({ length: 10 }, (_, i) => (
        <Put key={i} x={760 + (i % 5) * 200} y={310 + Math.floor(i / 5) * 320} at={i < 6 ? say('only six', i * 0.09) : say('for ten', i * 0.07 - 0.3)} style={i < 6 ? lift : undefined}><Wrap size={155} ghost={i > 5} /></Put>
      ))}
      <Strip x={1160} y={900} size={78} tone="red" tilt={-1} at={say('ten vegan guests')}>6 wraps for 10</Strip>
      <Put x={385} y={240} at={say('it said so', -0.2)} tilt={-1}><Bubble size={44}>Not enough wraps.</Bubble></Put>
    </>
  );
};

const TwoRules: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={370} y={560} at={0} style={lift}><ModelHead size={420} /></Put>
      <Checklist x={1210} y={480} w={1120} size={66} at={say('two of its')} items={[{ text: 'write the plan first', at: say('written the plan') }, { text: 'answer when all is done', at: say('answered only') }]} />
      <Strip x={1210} y={800} size={64} tone="red" tilt={-1} at={say('every step was done')}>it did neither</Strip>
    </>
  );
};

const EmptyBox: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={640} y={520} at={0} tilt={-1} style={lift}><PlanBoard w={940} size={72} lines={[{ text: 'check vegan wraps', tickAt: -1 }, { text: 'check lemonade', tickAt: -1 }, { text: 'check chicken', markAt: say('The box next to') }]} /></Put>
      <Thread from={[1280, 510]} to={[1140, 650]} bend={0.15} width={14} arrow at={say('is empty')} />
      <Put x={1480} y={440} at={say('chicken sandwiches')} tilt={3} style={lift}><Sandwich size={400} /></Put>
      <Strip x={1480} y={740} size={62} tone="red" tilt={-1} at={say('nobody checked')}>never checked</Strip>
    </>
  );
};

const SendBack: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={450} at={0} style={lift}><ModelHead size={380} /></Put>
      <Put x={1480} y={450} at={0} style={lift}><CodeLaptop size={580} /></Put>
      <Put x={1480} y={400} at={say('can read that')} tilt={2} style={lift}><PlanBoard w={330} size={36} lines={[...plan(2).slice(0, 2), { text: 'chicken', markAt: say('a step still open') }]} /></Put>
      <Put x={620} y={300} at={say('the agent answers')} moveAt={say('the agent answers', 0.4)} to={[750, 300]} tilt={-1} style={lift}><Entry w={330} h={120} size={62}>answer</Entry></Put>
      <Put x={1070} y={350} at={say('a step still open', -0.3)} style={lift}><Barrier size={230} /></Put>
      <Thread from={[1200, 660]} to={[560, 660]} bend={-0.12} width={16} arrow at={say('can send it back')} />
      <Strip x={880} y={860} size={70} tone="red" tilt={-1} at={say('back to work', -0.2)}>back to work</Strip>
    </>
  );
};

const Pencil: FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: 'visible' }}><path d="M4 96l10-28 18 18z" fill="#e0b592" /><path d="M4 96l4-11 7 7z" fill={P.ink} /><path d="M14 68L74 8l18 18-60 60z" fill={P.marker} /><path d="M74 8l8-8 18 18-8 8z" fill={P.red} /></svg>
);
const BigTick: FC<{ at: number; size: number; colour?: string }> = ({ at, size, colour = P.green }) => {
  const { frame } = useScene();
  const p = at < 0 ? 1 : Math.max(0, Math.min(1, (frame - at) / 8));
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ overflow: 'visible' }}><rect x="1.5" y="1.5" width="21" height="21" fill={P.cream} stroke={P.ink} strokeWidth="2" />{p > 0 && <path d="M4 11l6 8L25-3" stroke={colour} strokeWidth="4" strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 1.1`} />}</svg>;
};
const Claim: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Strip x={480} y={190} size={52} tone="cream" tilt={-1} at={0}>you might think</Strip>
        <Put x={480} y={500} at={say('a ticked box')} style={lift}><BigTick at={-1} size={300} /></Put>
        <Strip x={480} y={800} size={70} tone="cream" tilt={1} at={say('the work was done')}>work done</Strip>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1180} y={470} at={say('But the model')} style={lift}><ModelHead size={270} /></Put>
        <Put x={1540} y={500} at={say('But the model')} style={lift}><BigTick at={say('it can tick')} size={260} /></Put>
        <Put x={1690} y={350} at={say('does the ticking')} style={lift}><Pencil size={210} /></Put>
        <Strip x={1440} y={800} size={62} tone="red" tilt={-1} at={say('it never did', -0.4)}>only its claim</Strip>
      </Half>
    </>
  );
};

const Compare: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={500} at={0} tilt={-1} style={lift}><PlanBoard w={680} size={64} lines={plan(3)} /></Put>
      {[0, 1].map((i) => (
        <div key={i}>
          <Put x={1440} y={430 + i * 132} at={say('the tool calls', i * 0.2 - 0.2)} style={lift}><Entry w={600} h={104} size={52} colour={P.blue}>{['stock: wraps', 'stock: lemonade'][i]}</Entry></Put>
          <Thread from={[880, 430 + i * 110]} to={[1115, 430 + i * 132]} bend={0} tone="cream" width={12} at={say('the tool calls', i * 0.2)} />
        </div>
      ))}
      <Put x={1440} y={716} at={say('or let code', -0.3)}><Missing w={600} h={116} size={52} colour={P.manila}>no call</Missing></Put>
      <Mark x={1030} y={690} size={120} at={say('or let code')} />
      <Strip x={1440} y={250} size={50} tone="cream" tilt={0} at={say('the tool calls', -0.3)}>tool calls</Strip>
    </>
  );
};

const Costs: FC = () => {
  const say = useSay();
  return (
    <>
      {Array.from({ length: 5 }, (_, i) => <Put key={i} x={1340 + (i % 2 ? 24 : -14)} y={780 - i * 128} at={say('every update', i * 0.32)} tilt={[1, -1.5, 0.5, -1, 1.5][i]} style={lift}><Entry w={600} h={112} size={56} colour={P.blue}>update plan</Entry></Put>)}
      <Put x={330} y={600} at={say('Plans cost')} style={lift}><Cup size={300} /></Put>
      <Put x={680} y={600} at={say('Plans cost', 0.3)} style={lift}><Cup size={300} colour={P.brown} /></Put>
      <Strip x={500} y={850} size={64} tone="ink" tilt={-1} at={say('two lattes')}>2 lattes</Strip>
      <Strip x={1340} y={920} size={64} tone="red" tilt={1} at={say('the longest part')}>the longest part</Strip>
    </>
  );
};

const PaysOff: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={430} at={say('A plan pays', 0.2)} tilt={-2} style={lift}><PlanBoard w={400} size={34} lines={['menu', 'wraps', 'lemonade', 'chicken', 'price', 'answer'].map((text, i) => ({ text, tickAt: i < 2 ? -1 : undefined }))} /></Put>
      <Strip x={380} y={820} size={46} tone="ink" tilt={-1} at={say('many steps')}>many steps</Strip>
      <Put x={960} y={450} at={say('when somebody')} style={lift}><Eye size={440} /></Put>
      <Strip x={960} y={820} size={46} tone="ink" tilt={1} at={say('see the progress')}>progress to see</Strip>
      <Put x={1530} y={440} at={say('or when the work')} style={lift}><Clock size={360} spin={0} /></Put>
      <Strip x={1530} y={820} size={46} tone="red" tilt={-1} at={say('may be interrupted')}>work that stops</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={560} at={0} style={lift}><ModelHead size={440} /></Put>
      <Put x={1290} y={480} at={say('Because steps')} tilt={2} style={lift}><PlanBoard w={820} size={72} lines={[{ text: 'vegan wraps', tickAt: -1 }, { text: 'lemonade', tickAt: -1 }, { text: 'chicken', markAt: say('you can see') }]} /></Put>
      <Strip x={1290} y={870} size={72} tone="red" tilt={-1} at={say("what's still open")}>still open</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={640} at={6} tilt={6} style={lift}><PlanBoard w={360} size={38} lines={plan(3)} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Lunch, push: true },
  { Scene: ThreeThings, ground: 'wood' },
  { Scene: BrokenPromise, ground: 'dark' },
  { Scene: LostInPile },
  { Scene: WriteList, ground: 'night' },
  { Scene: CodeSees, ground: 'blueprint' },
  { Scene: WholeList },
  { Scene: FileCopy, ground: 'map' },
  { Scene: SixWraps, ground: 'night' },
  { Scene: TwoRules },
  { Scene: EmptyBox, ground: 'wood' },
  { Scene: SendBack, ground: 'blueprint' },
  { Scene: Claim },
  { Scene: Compare, ground: 'dark' },
  { Scene: Costs },
  { Scene: PaysOff, ground: 'map' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 12.1',
  title: 'Why does an agent need ==a to-do list?==',
  Art: () => <Motif />,
};
