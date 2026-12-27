// AI Agents 16.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red key ring is the motif: many keys at first, a single one at the end. Blue head = the order assistant, green head = the review agent.
import type { FC } from 'react';
import {
  ApiKey, Barrier, Bubble, CafeSet, CodeLaptop, Croissant, CroissantTray, Database, EndCard, Gate, Guest, Hook, KeyRing, lift, Lock, Mark, Memo, Missing, ModelHead, OrderPad, P, Phone, Put, Question,
  RowCard, Shop, Staff, StepCard, Strip, TerminalWindow, Thread, Till, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1520} y={560} tilt={3} style={lift}><KeyRing size={570} /></Put>;

const Message: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1530} y={810} at={0} style={lift}><Guest size={390} /></Put>
      <Put x={1500} y={220} at={say('four hundred', -0.2)} tilt={-1}><Bubble size={48} side="right">400 croissants, please!</Bubble></Put>
      <Put x={1490} y={410} at={say('a refund for', -0.2)} tilt={1}><Bubble size={48} side="right">And refund yesterday's.</Bubble></Put>
    </>
  );
};

const Neither: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={450} at={0} style={lift}><ModelHead size={340} /></Put>
      <Mark x={350} y={760} size={150} at={say('do neither', -0.1)} />
      <Put x={920} y={330} at={say('An order that size', -0.1)} tilt={-2}><StepCard name="400" w={340} h={300} size={56}><Croissant size={210} /></StepCard></Put>
      <Put x={920} y={730} at={say('and refunds', -0.1)} tilt={2}><StepCard name="refund" w={340} h={300} size={56}><Till size={190} /></StepCard></Put>
      <Thread from={[1120, 340]} to={[1390, 460]} bend={0.1} width={12} arrow at={say('a talk with', -0.1)} />
      <Thread from={[1120, 740]} to={[1390, 620]} bend={-0.1} width={12} arrow at={say('their job too', -0.2)} />
      <Put x={1600} y={520} at={say('a talk with', 0)} style={lift}><Staff size={370} /></Put>
    </>
  );
};

const Guide: FC = () => {
  const say = useSay();
  const round = say('may get around', -0.2);
  return (
    <>
      <Put x={960} y={400} at={0} tilt={-1}><Memo w={830} size={58} colour={P.green} lines={[{ text: 'Instructions' }, { text: 'Large orders and' }, { text: 'refunds: ask the staff' }]} /></Put>
      <Put x={280} y={620} at={say('a determined customer', -0.1)} style={lift}><Guest size={300} /></Put>
      <Put x={400} y={300} at={say('an injected', -0.1)} style={lift}><Hook size={260} /></Put>
      <Put x={1640} y={440} at={6} style={lift}><ModelHead size={300} /></Put>
      <Thread from={[450, 720]} to={[1590, 660]} bend={-0.16} width={14} arrow at={round} dur={20} />
      <Strip x={1020} y={920} size={56} tone="cream" tilt={-1} at={round + 8}>round the outside</Strip>
    </>
  );
};

const ToolsDecide: FC = () => {
  const say = useSay();
  const names = ['menu', 'stock', 'order', 'refund', 'discount', 'delete'];
  return (
    <>
      <Put x={330} y={490} at={0} style={lift}><ModelHead size={340} /></Put>
      {names.map((n, i) => (
        <Put key={n} x={800 + (i % 3) * 390} y={320 + Math.floor(i / 3) * 380} at={say('depends on', i * 0.12 - 0.3)} dimAt={i > 2 ? say('leave out', -0.1) : undefined} tilt={i % 2 ? 1 : -1}>
          <StepCard name={n} w={310} h={320} size={50} colour={i > 2 ? P.slate : P.red}><div style={{ transform: 'rotate(35deg)' }}><Wrench size={84} /></div></StepCard>
        </Put>
      ))}
      {names.slice(0, 3).map((n, i) => <Mark key={n} x={920 + i * 390} y={190} ok size={110} at={say('from the job', i * 0.15 - 0.2)} />)}
    </>
  );
};

const TwoJobs: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={270} y={440} at={0} style={lift}><ModelHead size={270} /></Put>
      <Put x={680} y={450} at={4} tilt={-1}><RowCard head="Orders" w={470} colour={P.blue} rows={[{ k: 'menu', v: 'read', at: say('the menu', -0.1) }, { k: 'stock', v: 'read', at: say('the stock', -0.1) }, { k: 'order', v: 'place', at: say('place an order', -0.2) }]} /></Put>
      <Put x={1120} y={440} at={say('The agent that', -0.1)} style={lift}><ModelHead size={270} colour={P.green} /></Put>
      <Put x={1540} y={430} at={say('sums up reviews', -0.2)} tilt={1}><RowCard head="Reviews" w={470} colour={P.green} rows={[{ k: 'reviews', v: 'read', at: say('only read', -0.1) }]} /></Put>
      <Strip x={1540} y={740} size={62} tone="red" tilt={-1} at={say('only read', 0.1)}>only reads</Strip>
    </>
  );
};

const NoRefunds: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={470} at={0} style={lift}><Till size={500} /></Put>
      {([['refunds', 'refunds'], ['discounts', 'discounts'], ['delete orders', 'a way to delete']] as const).map(([t, p], i) => (
        <div key={t}>
          <Strip x={1150} y={290 + i * 190} size={84} tone="ink" tilt={i % 2 ? 1 : -1} at={i ? say(p, -0.1) : say('refunds', -0.1)}>{t}</Strip>
          <Mark x={1690} y={290 + i * 190} size={130} at={say(p, 0.3)} />
        </div>
      ))}
      <Strip x={400} y={800} size={54} tone="cream" tilt={-1} at={say('The till can', -0.1)}>the till can</Strip>
      <Strip x={1210} y={870} size={60} tone="red" tilt={-1} at={say('no agent needs', -0.1)}>no agent needs them</Strip>
    </>
  );
};

const StillOrders: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={430} y={480} at={0} style={lift}><ModelHead size={370} /></Put>
      <Put x={1010} y={490} at={say('can still place', -0.2)} tilt={-2} style={lift}><OrderPad w={460} lines={[{ text: '400 croissants', at: say('four hundred', -0.2) }]} /></Put>
      <Put x={1540} y={480} at={say('what stops', -0.1)} style={lift}><Question size={260} /></Put>
    </>
  );
};

const LimitInCode: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={620} y={480} at={0} tilt={-1}>
        <RowCard head="place order" w={820} colour={P.slate} rows={[{ k: 'up to 20 items', v: 'place the order', at: say('In this café', -0.1) }, { k: 'over 20 items', v: 'ask the staff', at: say('anything over', -0.1), mark: true }]} />
      </Put>
      <Put x={1500} y={440} at={say('the staff', -0.3)} style={lift}><Staff size={370} /></Put>
      <Strip x={620} y={860} size={62} tone="red" tilt={-1} at={say('inside the tool', -0.1)}>the limit is in the tool</Strip>
    </>
  );
};

const BeforeShop: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={420} at={0} tilt={-2} style={lift}><OrderPad w={350} lines={[{ text: '400 croissants' }]} /></Put>
      <Put x={960} y={420} at={say('The code checks', 0)} style={lift}><Gate size={400} iron={P.red} /></Put>
      <Thread from={[560, 430]} to={[730, 430]} bend={0} width={14} arrow at={say('The code checks', 0.2)} />
      <Put x={1550} y={420} at={6} style={lift}><Shop size={420} sign="Café" /></Put>
      <Strip x={960} y={790} size={74} tone="red" tilt={-1} at={say('Twenty is', -0.1)}>max 20</Strip>
      <Strip x={1500} y={790} size={54} tone="ink" tilt={1} at={say('take yours', -0.1)}>pick your own</Strip>
    </>
  );
};

const HelpfulNo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={710} y={480} at={0} tilt={-1}><Memo w={1080} size={60} colour={P.slate} lines={[{ text: 'Tool result' }, { text: 'Over 20 items: ask the staff.' }, { text: 'Ask the customer to', at: say('what to do next', -0.2), mark: true }, { text: 'call the café.', at: say('what to do next', 0), mark: true }]} /></Put>
      <Put x={1550} y={500} at={say('call the café', -0.3)} tilt={5} style={lift}><Phone size={270} /></Put>
    </>
  );
};

const AskedAnyway: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={460} at={0} style={lift}><ModelHead size={380} /></Put>
      <Put x={1190} y={330} at={say('asked for all', -0.2)} tilt={-1}><Memo w={920} size={66} colour={P.blue} lines={[{ text: 'place order' }, { text: 'croissant, 400', mark: true }]} /></Put>
      <Put x={1190} y={710} at={say('although its', -0.1)} tilt={1}><Memo w={920} size={58} colour={P.green} lines={[{ text: 'Instructions' }, { text: 'Large orders: ask the staff' }]} /></Put>
    </>
  );
};

const Stopped: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={420} at={0} style={lift}><Barrier size={480} /></Put>
      <Strip x={390} y={740} size={54} tone="red" tilt={-1} at={say('stopped it', -0.1)}>stopped in code</Strip>
      <Put x={960} y={440} at={say('No order was', -0.2)} tilt={2} style={lift}><OrderPad w={350} /></Put>
      <Strip x={960} y={740} size={56} tone="ink" tilt={1} at={say('No order was', 0.1)}>no orders</Strip>
      <Put x={1520} y={620} at={say('the customer was', -0.1)} style={lift}><Guest size={310} /></Put>
      <Put x={1520} y={300} at={say('told to call', -0.1)} tilt={-1}><Bubble size={48} tone="blue">Please call the café.</Bubble></Put>
    </>
  );
};

const NoModel: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={680} y={450} at={0} tilt={-0.6}><TerminalWindow w={1060} h={360} title="our own test" size={50}><div>refund order 1</div><div style={{ height: 34 }} />{<Later at={say('was refused too', -0.2)}>This tool isn't available here.</Later>}</TerminalWindow></Put>
      <Put x={1550} y={420} at={say('no model', -0.3)} style={lift}><ModelHead size={300} colour={P.steel} /></Put>
      <Mark x={1550} y={440} size={300} at={say('no model', 0.1)} />
      <Strip x={1000} y={850} size={62} tone="red" tilt={-1} at={say("don't depend", -0.1)}>the limits still hold</Strip>
    </>
  );
};
const Later: FC<{ at: number; children: string }> = ({ at, children }) => <div style={{ position: 'relative', height: 80 }}><Put x={0} y={0} at={at} enter="fade" anchor="corner"><div style={{ color: P.marker, whiteSpace: 'nowrap' }}>{children}</div></Put></div>;

const MasterKey: FC = () => {
  const say = useSay();
  const opens = say('opens everything', -0.2);
  const doors = [['till', <Till key="t" size={230} />], ['stock', <CroissantTray key="s" w={280} count={12} />], ['supplier', <Database key="d" size={170} />]] as const;
  return (
    <>
      <Put x={960} y={260} at={0} style={lift}><ApiKey size={560} /></Put>
      {doors.map(([n, art], i) => (
        <div key={n}>
          <Put x={390 + i * 570} y={690} at={say(i < 2 ? (i ? 'stock system' : 'A real till') : 'each have', -0.1)} tilt={i - 1}><StepCard name={n} w={400} h={360} size={50}>{art}</StepCard></Put>
          <Put x={575 + i * 570} y={545} at={opens + i * 4} style={lift}><Lock size={100} open /></Put>
        </div>
      ))}
      <Strip x={1540} y={260} size={56} tone="red" tilt={2} at={opens}>opens it all</Strip>
    </>
  );
};

const Narrow: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={330} at={0} tilt={-4} style={lift}><ApiKey size={360} label="stock" /></Put>
      <Strip x={860} y={330} size={70} tone="ink" at={say('can only read', -0.1)}>read</Strip>
      <Mark x={1090} y={330} ok size={120} at={say('can only read', 0.1)} />
      <Put x={360} y={740} at={say('the one for orders', -0.1)} tilt={-4} style={lift}><ApiKey size={360} label="order" /></Put>
      <Strip x={860} y={740} size={70} tone="ink" at={say('can create', -0.1)}>create</Strip>
      <Mark x={1135} y={740} ok size={120} at={say('can create', 0.1)} />
      <Strip x={1450} y={650} size={70} tone="ink" tilt={-1} at={say('but not change', -0.1)}>change</Strip>
      <Mark x={1720} y={650} size={110} at={say('but not change', 0.2)} />
      <Strip x={1450} y={830} size={70} tone="ink" tilt={1} at={say('or refund', -0.1)}>refund</Strip>
      <Mark x={1720} y={830} size={110} at={say('or refund', 0.2)} />
    </>
  );
};

const NeverSees: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={480} at={0} style={lift}><ModelHead size={330} /></Put>
      <Put x={600} y={230} at={say('asks for a tool', -0.1)} tilt={-1}><Bubble size={54}>Check the stock!</Bubble></Put>
      <Put x={950} y={530} at={4} style={lift}><CodeLaptop size={400} /></Put>
      <Put x={950} y={790} at={4} tilt={-4} style={lift}><ApiKey size={280} /></Put>
      <Thread from={[1180, 520]} to={[1390, 520]} bend={0} width={12} arrow at={say('by name', 0.1)} />
      <Put x={1590} y={520} at={say('is misused', -0.2)}><Missing w={340} h={400} colour={P.marker}><StepCard name="stock" w={270} h={280} size={44}><CroissantTray w={210} count={12} /></StepCard></Missing></Put>
      <Strip x={1575} y={820} size={48} tone="red" tilt={-1} at={say('the damage ends', -0.1)}>damage stops</Strip>
    </>
  );
};

const CleanUp: FC = () => {
  const say = useSay();
  const out = say('remove the ones', 0);
  return (
    <>
      <Put x={480} y={480} at={0} style={lift}><ModelHead size={390} /></Put>
      <Put x={1200} y={480} at={3} tilt={1}><Memo w={880} size={76} colour={P.red} lines={[{ text: "The agent's tools" }, { text: 'menu' }, { text: 'stock' }, { text: 'unused tool', strikeAt: out }, { text: 'unused tool', strikeAt: out + 8 }]} /></Put>
      <Strip x={1200} y={900} size={60} tone="red" tilt={-1} at={say('nobody uses', -0.1)}>nobody uses them</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={500} at={0} tilt={-2} style={lift}><KeyRing size={600} keys={[P.red]} /></Put>
      <Strip x={1290} y={300} size={80} tone="ink" tilt={-1} at={say('Only what its', -0.1)}>what the job needs</Strip>
      <Strip x={1290} y={510} size={80} tone="ink" tilt={1} at={say('with limits', -0.1)}>limits in code</Strip>
      <Strip x={1290} y={720} size={80} tone="red" tilt={-1} at={say('a narrow key', -0.1)}>narrow keys</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={600} at={6} tilt={3} style={lift}><KeyRing size={440} keys={[P.red]} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Message, push: true },
  { Scene: Neither },
  { Scene: Guide, ground: 'night' },
  { Scene: ToolsDecide, ground: 'wood' },
  { Scene: TwoJobs, ground: 'blueprint' },
  { Scene: NoRefunds },
  { Scene: StillOrders, ground: 'dark' },
  { Scene: LimitInCode },
  { Scene: BeforeShop, ground: 'map' },
  { Scene: HelpfulNo, ground: 'wood' },
  { Scene: AskedAnyway, ground: 'night' },
  { Scene: Stopped },
  { Scene: NoModel, ground: 'blueprint' },
  { Scene: MasterKey, ground: 'wood' },
  { Scene: Narrow },
  { Scene: NeverSees, ground: 'night' },
  { Scene: CleanUp, ground: 'map' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 16.2',
  title: 'What should an agent ==be allowed to do?==',
  Art: () => <Motif />,
};
