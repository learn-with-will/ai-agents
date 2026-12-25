// AI Agents 11.3, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red plug on the agent's cable is the motif. Red server with pastries = the café's own; grey server = somebody else's. Blue = tool call, green = result.
import type { FC, ReactNode } from 'react';
import {
  ApiKey, AppWindow, Barrier, BrowserWindow, Bubble, CafeSet, CodeLaptop, Croissant, CroissantTray, EndCard, Entry, Eye, Guest, lift, LoopArrow, LoyaltyCard, Mark, Memo,
  Missing, ModelHead, P, Phone, Plug, Put, Question, RowCard, Scone, ServerBox, Staff, StopSign, Strip, Thread, ToolLabel, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => (
  <>
    <Put x={1500} y={370} style={lift}><ModelHead size={430} /></Put>
    <Thread from={[1440, 600]} to={[1290, 830]} bend={-0.5} width={24} at={-1} />
    <Put x={1500} y={830} style={lift}><Plug size={500} /></Put>
  </>
);
const Grey: FC<{ size?: number; children?: ReactNode }> = ({ size = 440, children }) => <ServerBox size={size} colour={P.stone} label="someone's">{children ?? <Question size={size * 0.34} />}</ServerBox>;
const Agent: FC<{ w?: number; h?: number; name?: string }> = ({ w = 420, h = 420, name = 'your agent' }) => <AppWindow name={name} w={w} h={h} size={w * 0.13} colour={P.blue}><ModelHead size={h * 0.55} /></AppWindow>;

const OneFix: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={380} y={650} at={say('inventory server', -0.3)} style={lift}><ServerBox size={370} /></Put>
      <Put x={1240} y={200} at={say('any MCP application')} tilt={-1} style={lift}><AppWindow name="chat app" w={350} h={260} size={42}><Phone size={78} /></AppWindow></Put>
      <Put x={1620} y={330} at={say('any MCP application', 0.3)} tilt={1} style={lift}><AppWindow name="editor" w={350} h={260} size={42}><CodeLaptop size={190} /></AppWindow></Put>
      <Put x={1430} y={750} at={say('If your agent')} style={lift}><Agent w={440} h={420} /></Put>
      <Strip x={640} y={950} size={60} tone="red" tilt={-1} at={say('one fix')}>one fix reaches them all</Strip>
      <Thread from={[600, 560]} to={[1200, 350]} bend={-0.1} width={14} arrow at={say('reaches every')} />
      <Thread from={[600, 620]} to={[1430, 440]} bend={0} width={14} arrow at={say('reaches every', 0.2)} />
      <Thread from={[600, 690]} to={[1185, 750]} bend={0} width={14} arrow at={say('reaches every', 0.4)} />
    </>
  );
};

const Labels: FC<{ which: 'stock' | 'delivery'; w?: number }> = ({ which, w = 360 }) => <ToolLabel w={w} rows={2} colour={which === 'stock' ? P.red : P.slate} lines={[{ text: which === 'stock' ? 'check' : 'record' }, { text: which === 'stock' ? 'stock' : 'delivery' }]} />;
const WhichTools: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={350} y={400} at={0} style={lift}><CodeLaptop size={460} /></Put>
      <Put x={1570} y={400} at={say('starts the server')} style={lift}><ServerBox size={400} /></Put>
      <Put x={860} y={400} at={say('starts the server', 0.2)} moveAt={say('and asks')} to={[1200, 403]} style={lift}><Plug size={380} label="client" /></Put>
      <Thread from={[590, 400]} to={[1000, 400]} bend={0} width={16} at={say('and asks', 0.4)} />
      <Put x={690} y={800} at={say('for checking')} tilt={-2} style={lift}><Labels which="stock" /></Put>
      <Put x={1160} y={800} at={say('for recording')} tilt={2} style={lift}><Labels which="delivery" /></Put>
    </>
  );
};

const OnlyNeeds: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={280} at={0} tilt={-2} style={lift}><Labels which="stock" w={380} /></Put>
      <Put x={360} y={770} at={0} tilt={2} style={lift}><Labels which="delivery" w={380} /></Put>
      <Mark x={690} y={770} size={170} at={say('no reason')} />
      <Put x={960} y={730} at={say('the model never', -0.2)} style={lift}><Barrier size={330} /></Put>
      <Thread from={[600, 300]} to={[1230, 400]} bend={0.08} width={15} arrow at={say('just the stock check')} />
      <Mark x={920} y={210} ok size={150} at={say('just the stock check', 0.4)} />
      <Put x={1500} y={470} at={3} style={lift}><Agent w={480} h={500} /></Put>
      <Strip x={1490} y={860} size={44} tone="red" tilt={-1} at={say('never sees')}>never sees the other</Strip>
    </>
  );
};

const SameThree: FC = () => {
  const say = useSay();
  const rows = (i: number) => [{ k: 'name', v: 'check stock', at: i ? say('with a name') : 6 }, { k: 'description', v: 'how many are left', at: i ? say('a description') : 14 }, { k: 'inputs', v: 'a menu item', at: i ? say('and inputs') : 22 }];
  return (
    <>
      <Put x={500} y={510} at={0} tilt={-1.5} style={lift}><RowCard head="from the server" w={640} rows={rows(0)} /></Put>
      <Thread from={[850, 510]} to={[1060, 510]} bend={0} tone="cream" width={16} arrow at={say('the way you already')} />
      <Put x={1410} y={510} at={say('MCP describes tools')} tilt={1.5} style={lift}><RowCard head="for your model" w={640} colour={P.blue} rows={rows(1)} /></Put>
    </>
  );
};

const FamiliarLoop: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={480} at={0}><LoopArrow size={480} spin={0.35} /></Put>
      <Put x={340} y={480} at={4} style={lift}><ModelHead size={350} /></Put>
      <Put x={960} y={480} at={say('your code passes')} style={lift}><CodeLaptop size={260} /></Put>
      <Put x={1570} y={480} at={say('to the server')} style={lift}><ServerBox size={380} /></Put>
      <Put x={560} y={180} at={say('asks for a tool')} tilt={-1} style={lift}><Entry w={330} h={110} size={56} colour={P.blue}>tool call</Entry></Put>
      <Put x={960} y={870} at={say('the answer goes')} moveAt={say('back to the model')} to={[400, 870]} tilt={1} style={lift}><Entry w={300} h={110} size={56} colour={P.green}>answer</Entry></Put>
    </>
  );
};

const LowerOne: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={700} at={0} style={lift}><Staff size={430} /></Put>
      <Put x={640} y={260} at={say('We asked ours')} tilt={-1}><Bubble size={58} w={820}>Which is running lower, scones or croissants?</Bubble></Put>
      {['scones', 'croissants'].map((t, i) => (
        <div key={t}>
          <Put x={1390} y={480 + i * 220} at={say('both of them', i * 0.4)} tilt={i ? 1 : -1} style={lift}><Entry w={500} h={140} size={72} colour={P.blue}>{t}</Entry></Put>
          <Mark x={1720} y={480 + i * 220} size={130} at={say("weren't on", i * 0.1)} />
        </div>
      ))}
      <Strip x={1390} y={920} size={60} tone="red" tilt={-1} at={say("weren't on")}>not on the menu</Strip>
    </>
  );
};

const Recover: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={470} at={0} tilt={-1.5} style={lift}><Memo w={700} size={56} colour={P.red} lines={[{ text: 'not on the menu.' }, { text: 'Items: latte, tea,', at: say('what is on'), mark: true }, { text: 'scone, croissant …', at: say('what is on'), mark: true }]} /></Put>
      <Thread from={[860, 470]} to={[1000, 470]} bend={0} width={15} arrow at={say('tried again')} />
      <Put x={1400} y={270} at={say('no scones left', -0.2)} style={lift}><Scone size={350} gone /></Put>
      <Strip x={1690} y={270} size={64} tone="red" tilt={-1} at={say('no scones left')}>none</Strip>
      <Put x={1370} y={620} at={say('twelve croissants', -0.2)} style={lift}><CroissantTray w={640} count={12} /></Put>
      <Strip x={1370} y={850} size={64} tone="ink" tilt={1} at={say('twelve croissants')}>12 left</Strip>
      <Strip x={480} y={850} size={56} tone="ink" tilt={-1} at={say('the right names')}>right names now</Strip>
    </>
  );
};

const Neither: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={360} at={0} tilt={-1.5} style={lift}><Memo w={640} size={60} colour={P.stone} lines={[{ text: "'scones' is not" }, { text: 'on the menu.' }]} /></Put>
      <Put x={450} y={700} at={say("didn't have that list")}><Missing w={600} h={180} size={62}>no list</Missing></Put>
      <Put x={1230} y={650} at={say('the same model')} style={lift}><ModelHead size={400} /></Put>
      <Put x={1390} y={230} at={say('told the customer')} tilt={1}><Bubble size={70}>We sell neither.</Bubble></Put>
      <Mark x={1640} y={640} size={230} at={say('sells neither')} />
    </>
  );
};

const EveryApp: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={450} at={0} style={lift}><ServerBox size={500} /></Put>
      <Put x={760} y={690} at={say('changed the message', -0.2)} tilt={35} style={lift}><Wrench size={110} /></Put>
      <Strip x={480} y={850} size={60} tone="red" tilt={-1} at={say('changed the message')}>better message</Strip>
      {(['chat app', 'editor', 'your agent'] as const).map((a, i) => (
        <div key={a}>
          <Put x={1450} y={200 + i * 310} at={say('every application', i * 0.2 - 0.2)} style={lift}><AppWindow name={a} w={380} h={260} size={44} colour={i === 2 ? P.blue : P.slate}>{i === 0 ? <Phone size={78} /> : i === 1 ? <CodeLaptop size={200} /> : <ModelHead size={140} />}</AppWindow></Put>
          <Thread from={[800, 450]} to={[1235, 200 + i * 310]} bend={[0.08, 0, -0.08][i]} tone="cream" width={14} arrow at={say('every application', i * 0.2)} />
          <Mark x={1740} y={200 + i * 310} ok size={110} at={say('the better one', i * 0.2)} />
        </div>
      ))}
    </>
  );
};

const Provider: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1560} y={400} at={4} style={lift}><ServerBox size={420} /></Put>
      <Put x={560} y={400} at={say('the company')} style={lift}><AppWindow name="provider" w={560} h={480} size={64} colour={P.brown}><ModelHead size={270} /></AppWindow></Put>
      <Put x={1010} y={403} at={say('can be the client')} moveAt={say('can be the client', 0.5)} to={[1172, 403]} style={lift}><Plug size={400} label="client" /></Put>
      <Thread from={[850, 403]} to={[980, 403]} bend={0} width={18} at={say('can be the client', 0.8)} />
      <Put x={560} y={840} at={0} style={lift}><CodeLaptop size={330} /></Put>
      <Strip x={1170} y={860} size={58} tone="red" tilt={-1} at={say("doesn't need a loop")}>no loop in your code</Strip>
    </>
  );
};

const GiveUp: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={480} y={330} size={92} tone="cream" tilt={-1} at={0}>less code</Strip>
      <Strip x={480} y={590} size={92} tone="red" tilt={1} at={say('less control')}>less control</Strip>
      <Put x={1510} y={560} at={say("can't reach", -0.3)} style={lift}><AppWindow name="your computer" w={500} h={500} size={54}><ServerBox size={280} /></AppWindow></Put>
      <Thread from={[850, 860]} to={[1220, 680]} bend={0.1} tone="cream" width={15} arrow at={say("can't reach")} />
      <Strip x={620} y={870} size={58} tone="cream" tilt={-1} at={say('The provider also')}>the provider</Strip>
      <Mark x={1090} y={740} size={200} at={say('your own computer')} />
    </>
  );
};

const Installing: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={450} at={0} style={lift}><Grey size={500} /></Put>
      <Strip x={480} y={870} size={64} tone="red" tilt={-1} at={say('who wrote it')}>who wrote it?</Strip>
      <Thread from={[790, 450]} to={[1060, 450]} bend={0} width={15} arrow at={say('installing a program')} />
      <Put x={1430} y={430} at={say('installing a program', -0.2)} style={lift}><CodeLaptop size={620} /></Put>
      <Put x={1430} y={400} at={say('it runs with')} tilt={-8} style={lift}><ApiKey size={440} /></Put>
      <Strip x={1430} y={810} size={58} tone="ink" tilt={1} at={say('your permissions')}>your permissions</Strip>
    </>
  );
};

const CanDo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={490} at={0} style={lift}><Grey size={430}><Wrench size={90} /></Grey></Put>
      <Thread from={[660, 420]} to={[830, 370]} bend={0} width={14} arrow at={say('can delete')} />
      <Put x={1050} y={440} at={say('can delete')} tilt={-2} style={lift}><ToolLabel w={420} rows={2} lines={[{ text: 'delete', mark: true }]} /></Put>
      <Put x={1540} y={520} at={say('or send them')} tilt={2} style={lift}><ToolLabel w={420} rows={2} lines={[{ text: 'send', mark: true }]} /></Put>
      <Strip x={1290} y={880} size={60} tone="red" tilt={-1} at={say('or send them', 0.3)}>know what they can do</Strip>
    </>
  );
};

const Reads: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={460} at={0} tilt={-1} style={lift}><BrowserWindow size={800} /></Put>
      <Put x={560} y={500} at={say('text from outside')} tilt={-1} style={lift}><Memo w={680} size={44} lines={[{ text: 'Some helpful text.' }, { text: 'Agent, do this instead.', at: say('can carry'), mark: true }]} /></Put>
      <Thread from={[990, 480]} to={[1230, 480]} bend={0.1} width={15} arrow at={say('for your agent', -0.2)} />
      <Put x={1510} y={480} at={say('instructions')} style={lift}><Agent w={460} h={470} /></Put>
      <Strip x={560} y={890} size={60} tone="red" tilt={-1} at={say('instructions')}>instructions inside</Strip>
    </>
  );
};

const Sees: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1550} y={450} at={0} style={lift}><Grey size={430}><Eye size={220} /></Grey></Put>
      <Put x={310} y={450} at={3} style={lift}><ModelHead size={330} /></Put>
      <Put x={860} y={450} at={say('fills in')} tilt={-1} style={lift}><AppWindow name="tool call" w={560} h={440} size={54} colour={P.blue}><div style={{ opacity: 0 }} /></AppWindow></Put>
      <Put x={860} y={490} at={say('customer data', -0.3)} tilt={2} style={lift}><LoyaltyCard w={420} /></Put>
      <Thread from={[1160, 450]} to={[1310, 450]} bend={0} tone="cream" width={15} arrow at={say('those may')} />
      <Strip x={860} y={830} size={62} tone="red" tilt={-1} at={say('customer data')}>customer data</Strip>
    </>
  );
};

const SayNo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={320} at={0} tilt={-2} style={lift}><Memo w={560} size={54} colour={P.stone} lines={[{ text: '"The most useful' }, { text: 'server ever!"' }]} /></Put>
      <Mark x={380} y={600} size={170} at={say('sounds useful')} />
      <Put x={860} y={760} at={say('refuse a call', -0.6)} tilt={-1} style={lift}><Entry w={360} h={120} size={58} colour={P.blue}>tool call</Entry></Put>
      <Put x={1210} y={600} at={say('refuse a call')} style={lift}><StopSign size={280} label="NO" /></Put>
      <Put x={1590} y={600} at={say('a person')} style={lift}><Guest size={420} /></Put>
      <Strip x={1430} y={920} size={54} tone="cream" tilt={1} at={say('always refuse')}>a person can refuse</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={370} y={420} at={0} style={lift}><Agent w={480} h={480} /></Put>
      <Put x={1560} y={420} at={3} style={lift}><ServerBox size={430} /></Put>
      <Thread from={[620, 423]} to={[1000, 423]} bend={0} width={20} at={say('Your code lists', 0.7)} />
      <Put x={860} y={420} at={say('Your code lists')} moveAt={say('Your code lists', 0.4)} to={[1160, 423]} style={lift}><Plug size={400} /></Put>
      {([['list the tools', 'Your code lists', 'ink'], ['keep a few', 'the few it needs', 'ink'], ['pass on calls', 'passes on', 'ink']] as const).map(([t, p, tone], i) => <Strip key={t} x={390 + i * 570} y={790} size={54} tone={tone} tilt={i % 2 ? 1 : -1} at={say(p)}>{t}</Strip>)}
      <Strip x={960} y={940} size={62} tone="red" tilt={-1} at={say('trust that server')}>to a server you trust</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1530} y={740} at={6} tilt={-14} style={lift}><Plug size={440} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: OneFix, push: true },
  { Scene: WhichTools, ground: 'blueprint' },
  { Scene: OnlyNeeds },
  { Scene: SameThree, ground: 'wood', still: 9.1 },
  { Scene: FamiliarLoop, ground: 'night' },
  { Scene: LowerOne, ground: 'map', still: 8.9 },
  { Scene: Recover },
  { Scene: Neither, ground: 'dark' },
  { Scene: EveryApp, ground: 'blueprint' },
  { Scene: Provider, ground: 'map' },
  { Scene: GiveUp, ground: 'wood' },
  { Scene: Installing, still: 10.5 },
  { Scene: CanDo, ground: 'night' },
  { Scene: Reads },
  { Scene: Sees, ground: 'wood' },
  { Scene: SayNo, ground: 'dark' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 11.3',
  title: 'How does an agent ==plug into a server?==',
  Art: () => <Motif />,
};
