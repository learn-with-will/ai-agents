// AI Agents 11.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red server with pastries is the motif: the café's inventory server. The red plug = MCP. The laptop is your code. Green = result.
import type { FC, ReactNode } from 'react';
import {
  AppWindow, Barrier, Bubble, CafeSet, CodeCard, CodeLaptop, Croissant, CroissantTray, Cup, Database, EndCard, Entry, FACE, Guest, lift, Magnifier, Mark, Memo, Missing,
  ModelHead, Notebook, P, PackageBox, Phone, Plug, Put, Question, RowCard, ServerBox, Strip, Thread, ToolLabel, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1510} y={560} tilt={2} style={lift}><ServerBox size={560} /></Put>;
const Mono: FC<{ children: ReactNode; size?: number; colour?: string }> = ({ children, size = 54, colour = P.cream }) => <div style={{ background: colour, color: colour === P.cream ? P.ink : P.cream, fontFamily: FACE.mono, fontWeight: 700, fontSize: size, lineHeight: 1.1, padding: `${size * 0.32}px ${size * 0.55}px`, whiteSpace: 'nowrap', boxShadow: '0 7px 12px rgba(20,16,10,.36)' }}>{children}</div>;

const OnlyOnce: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1440} y={560} at={2} style={lift}><CodeLaptop size={620} /></Put>
      <Put x={1440} y={170} at={0} moveAt={say('it will live')} to={[1440, 510]} tilt={12} style={lift}><Wrench size={130} colour={P.red} /></Put>
      <Strip x={440} y={920} size={58} tone="red" tilt={-1} at={say('only once')}>written once</Strip>
      <Put x={1440} y={860} at={say('this file', 0.3)} tilt={-1}><Mono size={48}>inventory_server.py</Mono></Put>
    </>
  );
};

const NameIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={500} at={0} tilt={-1} style={lift}><PackageBox w={600} h={560} name="Python package"><Plug size={400} /></PackageBox></Put>
      <Thread from={[810, 500]} to={[1130, 500]} bend={0.1} tone="cream" width={14} arrow at={say('create a server', 0.2)} />
      <Put x={1420} y={460} at={say('create a server')} style={lift}><ServerBox size={470} label=" "><div /></ServerBox></Put>
      <Put x={1420} y={878} at={say('cafe inventory')} tilt={-1.5}><Mono size={64}>cafe-inventory</Mono></Put>
    </>
  );
};

const AFunction: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={500} at={0} style={lift}><CodeLaptop size={620} /></Put>
      <Strip x={960} y={850} size={62} tone="ink" tilt={-1} at={say('ordinary function')}>an ordinary function</Strip>
      <Put x={300} y={460} at={say('takes a menu item')} style={lift}><Croissant size={300} /></Put>
      <Thread from={[480, 470]} to={[640, 470]} bend={0} width={14} arrow at={say('a menu item')} />
      <Thread from={[1290, 470]} to={[1400, 470]} bend={0} width={14} arrow at={say('how many')} />
      <Put x={1610} y={470} at={say('how many', 0.2)} tilt={2} style={lift}><Entry w={350} h={140} size={76} colour={P.green}>12 left</Entry></Put>
    </>
  );
};

const OneLine: FC = () => {
  const say = useSay();
  return (
    <>
      <CodeCard x={640} y={420} w={980} size={46} at={0} lines={[{ code: '@mcp.tool()', at: say('One extra line') }, { code: 'def check_stock(item: str):' }, { code: '    """How many are left."""' }]} />
      <Strip x={640} y={690} size={60} tone="red" tilt={-1} at={say('turns it into')}>one line, one tool</Strip>
      <Thread from={[1150, 420]} to={[1260, 440]} bend={0} tone="cream" width={14} arrow at={say('The package takes')} />
      <Put x={1530} y={480} at={say('turns it into')} tilt={2} style={lift}><ToolLabel w={500} rows={3} lines={[{ text: 'name', at: say("function's name") }, { text: 'description', at: say('description') }, { text: 'types', at: say('and types') }]} /></Put>
      <Strip x={1530} y={930} size={54} tone="cream" tilt={1} at={say('tool definition')}>tool definition</Strip>
    </>
  );
};

const Inputs: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={400} at={0} tilt={-1.5} style={lift}><RowCard head="input: item" w={680} rows={[{ k: 'description', v: "a menu item, for example 'latte'", at: say('descriptions'), mark: true }]} /></Put>
      <Mark x={500} y={730} ok size={170} at={say('of their own')} />
      <Strip x={500} y={910} size={54} tone="ink" tilt={-1} at={say('of their own')}>next to the input</Strip>
      <Put x={1390} y={400} at={say('When we wrote')} tilt={1.5} style={lift}><RowCard head="input: item" w={680} colour={P.stone} rows={[{ k: 'description', v: <span style={{ opacity: 0 }}>none<br />none</span> }]} /></Put>
      <Put x={1390} y={505} at={say('ended up')}><Missing w={420} h={90} size={52} colour={P.red}>none</Missing></Put>
      <Mark x={1390} y={730} size={150} at={say('ended up')} />
      <Strip x={1390} y={910} size={54} tone="red" tilt={1} at={say('main description')}>in the main text</Strip>
    </>
  );
};

const Changes: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={420} at={0} style={lift}><CroissantTray w={800} count={5} /></Put>
      <Put x={560} y={420} at={say('changes the stock')} enter="fade"><CroissantTray w={800} count={12} /></Put>
      <Strip x={560} y={720} size={64} tone="ink" tilt={-1} at={say('changes the stock')}>the stock goes up</Strip>
      <Put x={1450} y={470} at={say('records a delivery', -0.2)} tilt={2} style={lift}><ToolLabel w={580} rows={3} lines={[{ text: 'a delivery' }, { text: 'adds portions', at: say('changes the stock') }, { text: 'staff only', at: say('for staff only'), mark: true }]} /></Put>
    </>
  );
};

const CheckInput: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={310} at={say('An item')} tilt={-1}><Mono size={62}>mocha</Mono></Put>
      <Put x={360} y={560} at={say('or a quantity', -0.1)} tilt={1}><Mono size={62}>less than 1</Mono></Put>
      <Put x={1010} y={470} at={4} style={lift}><Barrier size={400} /></Put>
      <Put x={1500} y={440} at={0} style={lift}><ServerBox size={460} /></Put>
      <Mark x={715} y={310} size={110} at={say("isn't on the menu")} />
      <Mark x={715} y={560} size={110} at={say('below one')} />
      <Thread from={[1220, 810]} to={[700, 822]} bend={0.06} tone="cream" width={14} arrow at={say('only gets')} />
      <Strip x={360} y={820} size={58} tone="red" tilt={-1} at={say('only gets')}>only a message</Strip>
    </>
  );
};

const JustAHint: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={450} at={0} tilt={-2} style={lift}><ToolLabel w={560} rows={3} lines={[{ text: 'check stock' }, { text: 'read only', at: say('as read only'), mark: true }]} /></Put>
      <Strip x={480} y={880} size={66} tone="ink" tilt={-1} at={say('only a hint')}>only a hint</Strip>
      <Put x={1390} y={480} at={say('as we did', -0.1)} style={lift}><CodeLaptop size={680} /></Put>
      <Put x={1420} y={460} at={say('and what counts')} tilt={-4} style={lift}><Magnifier size={500} /></Put>
      <Strip x={1390} y={880} size={66} tone="red" tilt={1} at={say('the function does')}>what it really does</Strip>
    </>
  );
};

const TwoMore: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={420} at={0} style={lift}><ServerBox size={450} port={false} /></Put>
      <Thread from={[720, 420]} to={[540, 420]} bend={0} tone="cream" width={14} arrow at={say("today's menu")} />
      <Put x={340} y={420} at={say('An application')} tilt={-1} style={lift}><AppWindow name="application" w={400} h={440} size={48}><Memo w={330} size={42} lines={[{ text: 'menu', mark: true, at: say("today's menu") }, { text: 'latte 3.50', at: say("today's menu") }, { text: 'tea   2.20', at: say("today's menu") }]} /></AppWindow></Put>
      <Thread from={[1200, 420]} to={[1370, 420]} bend={0} tone="cream" width={14} arrow at={say('ready-made prompt')} />
      <Put x={1580} y={450} at={say('and a person', -0.1)} style={lift}><Guest size={390} /></Put>
      <Put x={1480} y={830} at={say('ready-made prompt')} tilt={1} style={lift}><Memo w={640} size={46} colour={P.red} lines={[{ text: 'List the items that' }, { text: 'are running low.' }]} /></Put>
      <Strip x={340} y={790} size={54} tone="cream" tilt={-1} at={say("today's menu")}>data to read</Strip>
    </>
  );
};

const TestIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={500} at={0} style={lift}><CodeLaptop size={560} /></Put>
      <Put x={1550} y={500} at={say('start the server')} style={lift}><ServerBox size={460} /></Put>
      <Put x={1010} y={500} at={say('includes a client')} moveAt={say('start the server', 0.5)} to={[1148, 505]} style={lift}><Plug size={400} label="client" /></Put>
      <Strip x={420} y={830} size={58} tone="red" tilt={-1} at={say('a short script')}>a short script</Strip>
      <Put x={960} y={230} at={say('without a model', -0.3)} style={lift}><ModelHead size={210} /></Put>
      <Mark x={960} y={245} size={230} at={say('without a model', 0.4)} />
      <Put x={1200} y={870} at={say('ask what it has')} tilt={1}><Bubble size={56}>Which tools do you have?</Bubble></Put>
    </>
  );
};

const CameBack: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={310} at={0} style={lift}><Croissant size={330} /></Put>
      <Thread from={[580, 310]} to={[800, 310]} bend={0} width={14} arrow at={say('it said')} />
      <Put x={1230} y={310} at={say('twelve were left')} tilt={-1} style={lift}><Entry w={760} h={150} size={72} colour={P.green}>12 croissants left</Entry></Put>
      <Put x={360} y={760} at={say('For a mocha')} style={lift}><Cup size={330} colour={P.brown} /></Put>
      <Thread from={[580, 760]} to={[800, 760]} bend={0} width={14} arrow at={say('it told us')} />
      <Put x={1230} y={680} at={say("that isn't on", -0.1)} tilt={1} style={lift}><Entry w={760} h={130} size={64} colour={P.green}>not on the menu</Entry></Put>
      <Put x={1230} y={870} at={say('listed what is')} tilt={-1}><Mono size={48}>latte, flat white, tea …</Mono></Put>
    </>
  );
};

const WhereItTalks: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={350} y={560} at={3} style={lift}><AppWindow name="client" w={440} h={440} size={60} colour={P.blue}><CodeLaptop size={330} /></AppWindow></Put>
      <Put x={1560} y={560} at={0} style={lift}><ServerBox size={440} /></Put>
      <Thread from={[1300, 560]} to={[600, 560]} bend={0} tone="cream" width={16} arrow at={say('talks to its client')} />
      <Strip x={950} y={690} size={56} tone="cream" tilt={-1} at={say('standard output')}>standard output</Strip>
      <Put x={950} y={250} at={say('a normal print', -0.2)} tilt={-2}><Mono size={76} colour={P.red}>print( )</Mono></Put>
      <Thread from={[950, 340]} to={[950, 520]} bend={0} width={15} arrow at={say('a normal print', 0.3)} />
    </>
  );
};

const Stray: FC = () => {
  const say = useSay();
  return (
    <>
      {[330, 1590].map((x, i) => <Put key={x} x={x} y={360} at={i * 4} tilt={i ? 1 : -1} style={lift}><RowCard head="message" w={440} colour={P.slate} rows={[{ k: 'answer' }, { k: 'to call' }]} /></Put>)}
      <Put x={960} y={360} at={say('a stray print')} tilt={-5} style={lift}><Mono size={56} colour={P.red}>checking stock...</Mono></Put>
      <Thread from={[960, 440]} to={[960, 610]} bend={0} width={14} arrow at={say('When we tried', -0.2)} />
      <Put x={960} y={800} at={say('When we tried', -0.4)} style={lift}><AppWindow name="client" w={440} h={340} size={56} colour={P.blue}><Question size={130} /></AppWindow></Put>
      <Strip x={1540} y={810} size={58} tone="ink" tilt={1} at={say("couldn't read")}>can't read that</Strip>
    </>
  );
};

const Elsewhere: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={500} at={0} style={lift}><ServerBox size={440} port={false} /></Put>
      <Thread from={[610, 330]} to={[1330, 330]} bend={0} tone="cream" width={15} arrow at={6} />
      <Strip x={960} y={230} size={54} tone="cream" tilt={-1} at={8}>standard output</Strip>
      <Put x={1560} y={300} at={4} style={lift}><AppWindow name="client" w={400} h={330} size={54} colour={P.blue}><CodeLaptop size={260} /></AppWindow></Put>
      <Thread from={[610, 740]} to={[1370, 740]} bend={0} width={15} arrow at={say('should go to')} />
      <Strip x={960} y={640} size={54} tone="red" tilt={1} at={say('standard error')}>standard error</Strip>
      <Put x={1540} y={760} at={say('want to log')} tilt={3} style={lift}><Notebook size={270} colour={P.slate} label="logs" /></Put>
    </>
  );
};

const Copies: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2].map((t, i) => (
        <div key={t}>
          <Put x={400 + i * 560} y={330} at={i ? say('its own copy', (i - 1) * 0.3) : 0} style={lift}><ServerBox size={340} port={false} /></Put>
          <Put x={400 + i * 560} y={600} at={say('its own stock', i * 0.2)} tilt={i - 1} style={lift}><Memo w={340} size={50} lines={[{ text: 'own stock' }]} /></Put>
          <Thread from={[400 + i * 560, 665]} to={[790 + i * 170, 752]} bend={0} tone="cream" width={12} arrow at={say('keep the stock', i * 0.1)} />
        </div>
      ))}
      <Put x={960} y={890} at={say('a real café')} style={lift}><Database size={230} /></Put>
      <Strip x={1470} y={920} size={56} tone="red" tilt={1} at={say('in a shared')}>one shared stock</Strip>
    </>
  );
};

const AnyHost: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={430} at={0} style={lift}><AppWindow name="any host" w={480} h={460} size={64} colour={P.blue}><Phone size={110} /><ModelHead size={170} /></AppWindow></Put>
      <Put x={1560} y={430} at={3} style={lift}><ServerBox size={430} /></Put>
      <Put x={920} y={432} at={say('any host')} moveAt={say('any host', 0.5)} to={[1172, 432]} style={lift}><Plug size={380} /></Put>
      <Put x={960} y={830} at={say('usually with', -0.1)} tilt={-1} style={lift}><Memo w={1300} size={52} colour={P.red} lines={[{ text: 'name: cafe-inventory', at: say('with a name') }, { text: 'command: python -m cafe.inventory_server', at: say('the command') }]} /></Put>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={430} at={0} style={lift}><CodeLaptop size={450} /></Put>
      <Strip x={360} y={760} size={52} tone="ink" tilt={-1} at={say('ordinary functions')}>functions</Strip>
      <Thread from={[610, 430]} to={[720, 430]} bend={0} width={14} arrow at={say('describe them')} />
      <Put x={920} y={420} at={say('describe them')} tilt={2} style={lift}><ToolLabel w={350} rows={3} /></Put>
      <Strip x={920} y={760} size={52} tone="ink" tilt={1} at={say('describe them')}>described well</Strip>
      <Thread from={[1120, 430]} to={[1270, 430]} bend={0} width={14} arrow at={say('turn them into')} />
      <Put x={1530} y={430} at={3} style={lift}><ServerBox size={430} /></Put>
      <Strip x={1530} y={760} size={52} tone="red" tilt={-1} at={say('turn them into')}>an MCP server</Strip>
      <Mark x={1530} y={900} ok size={140} at={say('any host')} />
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={690} at={6} tilt={2} style={lift}><ServerBox size={380} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: OnlyOnce, push: true },
  { Scene: NameIt, ground: 'blueprint' },
  { Scene: AFunction },
  { Scene: OneLine, ground: 'wood' },
  { Scene: Inputs },
  { Scene: Changes, ground: 'map' },
  { Scene: CheckInput, ground: 'night' },
  { Scene: JustAHint },
  { Scene: TwoMore, ground: 'wood' },
  { Scene: TestIt, ground: 'blueprint' },
  { Scene: CameBack },
  { Scene: WhereItTalks, ground: 'dark' },
  { Scene: Stray },
  { Scene: Elsewhere, ground: 'night' },
  { Scene: Copies, ground: 'wood', still: 9.4 },
  { Scene: AnyHost, ground: 'map' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 11.2',
  title: 'How do you build ==an MCP server?==',
  Art: () => <Motif />,
};
