// AI Agents 11.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red plug is the motif: MCP. The red box with pastries is the café's inventory server. Blue = tool call, green = result.
import type { FC } from 'react';
import {
  AppWindow, Bubble, CafeSet, CodeLaptop, CroissantTray, EndCard, Entry, Guest, Half, lift, Mark, Memo, Missing, ModelHead, P, Phone, Plug, Put,
  Question, RowCard, ServerBox, Staff, Strike, Strip, Tablet, Thread, Title, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={590} tilt={-14} style={lift}><Plug size={600} /></Put>;
const Developer: FC<{ size?: number }> = ({ size = 360 }) => <Staff size={size} colour={P.blue} />;
const APPS = ['assistant', 'chat app', 'editor'] as const;
const App: FC<{ i: number; w?: number; h?: number; size?: number }> = ({ i, w = 380, h = 300, size = 44 }) => (
  <AppWindow name={APPS[i]} w={w} h={h} size={size}>{i === 0 ? <ModelHead size={h * 0.5} /> : i === 1 ? <Phone size={h * 0.32} /> : <CodeLaptop size={h * 0.82} />}</AppWindow>
);

const Assistant: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={450} y={790} at={say('how much stock')} style={lift}><CroissantTray w={640} count={7} /></Put>
      <Strip x={450} y={600} size={52} tone="red" tilt={-1} at={say('how much stock', 0.3)}>how many left?</Strip>
      <Put x={1480} y={480} at={say('the order assistant', -0.4)} tilt={1} style={lift}><AppWindow name="order assistant" w={540} h={500} size={52}><ModelHead size={290} /></AppWindow></Put>
      <Strip x={1480} y={840} size={52} tone="ink" tilt={-1} at={say('checks before')}>checks, then orders</Strip>
    </>
  );
};

const TwoMore: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={560} at={0} style={lift}><Guest size={420} /></Put>
      <Put x={690} y={520} at={say('in a chat app')} tilt={2} style={lift}><Phone size={210} /></Put>
      <Strip x={500} y={890} size={56} tone="cream" tilt={-1} at={say('in a chat app')}>a chat app</Strip>
      <Put x={1160} y={560} at={say('the developer')} style={lift}><Developer size={420} /></Put>
      <Put x={1580} y={560} at={say('wants to see')} tilt={-1} style={lift}><CodeLaptop size={440} /></Put>
      <Strip x={1420} y={890} size={56} tone="cream" tilt={1} at={say('in the editor')}>the code editor</Strip>
    </>
  );
};

const ThreeVersions: FC = () => {
  const say = useSay();
  return (
    <>
      {APPS.map((a, i) => (
        <div key={a}>
          <Put x={400 + i * 560} y={290} at={i * 4} tilt={i - 1} style={lift}><App i={i} w={440} h={340} size={50} /></Put>
          <Put x={400 + i * 560} y={650} at={say('its own version', i * 0.3)} tilt={[12, -8, 40][i]} style={lift}><Wrench size={120} colour={[P.blue, P.green, P.brown][i]} /></Put>
        </div>
      ))}
      <Strip x={960} y={910} size={66} tone="red" tilt={-1} at={say('written the way')}>3 versions of one tool</Strip>
    </>
  );
};

const Standard: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={170} size={60} tone="cream" tilt={1} at={say('Protocol')}>Model Context Protocol</Strip>
      <Put x={960} y={500} at={0} tilt={-3} style={lift}><Plug size={520} /></Put>
      <Strip x={960} y={800} size={66} tone="red" tilt={-1} at={say('an open standard')}>an open standard</Strip>
      <Put x={360} y={500} at={say('how AI applications')} style={lift}><AppWindow name="AI application" w={440} h={400} size={46}><ModelHead size={220} /></AppWindow></Put>
      <Put x={1550} y={500} at={say('tools and data')} tilt={2} style={lift}><AppWindow name="other programs" w={440} h={400} size={46} colour={P.brown}><Wrench size={90} /><Memo w={210} size={34} lines={[{ text: 'data' }, { text: '......' }]} /></AppWindow></Put>
    </>
  );
};

const Once: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1480} y={520} at={say('write the stock tool')} style={lift}><ServerBox size={500} /></Put>
      <Strip x={1480} y={880} size={58} tone="red" tilt={-1} at={say('a small server')}>one small server</Strip>
      {APPS.map((a, i) => (
        <div key={a}>
          <Put x={380} y={210 + i * 310} at={i * 3} style={lift}><App i={i} w={400} h={260} /></Put>
          <Thread from={[1190, 510]} to={[610, 210 + i * 310]} bend={[0.1, 0, -0.1][i]} tone="cream" width={13} arrow at={say('every application', i * 0.3)} />
        </div>
      ))}
    </>
  );
};

const Usb: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={300} at={0} tilt={-4} style={lift}><Plug size={560} label="one" /></Put>
      <Put x={400} y={720} at={say('compare it')} style={lift}><CodeLaptop size={480} /></Put>
      <Put x={960} y={760} at={say('USB-C')} style={lift}><Phone size={170} /></Put>
      <Put x={1510} y={740} at={say('one connector')} style={lift}><Tablet w={470} h={330} /></Put>
      <Thread from={[790, 440]} to={[480, 560]} bend={0.12} tone="cream" width={12} arrow at={say('one connector', 0.4)} />
      <Thread from={[960, 440]} to={[960, 570]} bend={0} tone="cream" width={12} arrow at={say('for many')} />
      <Thread from={[1130, 440]} to={[1420, 550]} bend={-0.12} tone="cream" width={12} arrow at={say('for many', 0.3)} />
    </>
  );
};

const Host: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={530} at={0} tilt={-1} style={lift}><AppWindow name="host" w={760} h={700} size={84} colour={P.blue}><ModelHead size={380} /></AppWindow></Put>
      {(['a chat app', 'an editor', 'your own agent'] as const).map((t, i) => <Strip key={t} x={1400} y={330 + i * 200} size={68} tone={i === 2 ? 'red' : 'ink'} tilt={i % 2 ? 1 : -1} at={say(t)}>{t}</Strip>)}
    </>
  );
};

const ClientChip: FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => <Strip x={x} y={y} size={54} tone="ink" at={at}>client</Strip>;
const PerServer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1480} y={320} at={0} style={lift}><ServerBox size={390} /></Put>
      <Put x={480} y={520} at={5} style={lift}><AppWindow name="host" w={680} h={760} size={70} colour={P.blue}><div style={{ marginRight: 260 }}><ModelHead size={270} /></div></AppWindow></Put>
      <ClientChip x={660} y={340} at={say('uses a client')} />
      <Thread from={[790, 340]} to={[1255, 320]} bend={0.05} tone="cream" width={14} arrow at={say('uses a client', 0.3)} />
      <Put x={1480} y={800} at={say('one for each')} style={lift}><ServerBox size={350} colour={P.stone} label="another"><Wrench size={74} /></ServerBox></Put>
      <ClientChip x={660} y={760} at={say('one for each', 0.2)} />
      <Thread from={[790, 760]} to={[1275, 800]} bend={-0.05} tone="cream" width={14} arrow at={say('one for each', 0.5)} />
    </>
  );
};

const WhichTools: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={280} y={680} at={0} style={lift}><Guest size={340} /></Put>
      <Put x={430} y={260} at={say('the owner asks')} tilt={-1}><Bubble size={54} w={560}>How many croissants are left?</Bubble></Put>
      <Put x={800} y={660} at={say('the chat app')} style={lift}><AppWindow name="chat app" w={420} h={440} size={52} colour={P.blue}><ModelHead size={230} /></AppWindow></Put>
      <Put x={1580} y={660} at={say('the client finds', -0.2)} style={lift}><ServerBox size={390} /></Put>
      <Thread from={[1340, 660]} to={[1030, 660]} bend={0} width={14} arrow at={say('the server has', 0.2)} />
      <Thread from={[1015, 270]} to={[800, 420]} bend={-0.25} width={14} arrow at={say('gives that list')} />
      <Put x={1280} y={260} at={say('which tools')} tilt={1.5} style={lift}><RowCard head="tools" w={480} rows={[{ k: 'check stock' }, { k: 'record delivery' }]} /></Put>
      <Strip x={800} y={950} size={50} tone="red" tilt={-1} at={say('to the model')}>the model gets the list</Strip>
    </>
  );
};

const PassOn: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={480} at={0} style={lift}><ModelHead size={380} /></Put>
      <Put x={820} y={250} at={say('asks for')} tilt={-1} style={lift}><Entry w={560} h={120} size={54} colour={P.blue}>stock: croissant?</Entry></Put>
      <Thread from={[550, 480]} to={[745, 480]} bend={0} width={14} arrow at={say('asks for', 0.3)} />
      <Strip x={940} y={490} size={74} tone="ink" at={say('the client')}>client</Strip>
      <Thread from={[1140, 480]} to={[1320, 480]} bend={0} width={14} arrow at={say('passes that')} />
      <Put x={1580} y={480} at={5} style={lift}><ServerBox size={420} /></Put>
      <Strip x={940} y={850} size={62} tone="red" tilt={-1} at={say('on to the server')}>passed on to the server</Strip>
    </>
  );
};

const Twelve: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1560} y={440} at={0} style={lift}><ServerBox size={420} /></Put>
      <Put x={1000} y={820} at={say('twelve left', -0.3)} style={lift}><CroissantTray w={700} count={12} /></Put>
      <Put x={960} y={350} at={say('twelve left')} tilt={-1} style={lift}><Entry w={470} h={130} size={64} colour={P.green}>12 are left</Entry></Put>
      <Put x={340} y={450} at={5} style={lift}><ModelHead size={360} /></Put>
      <Thread from={[1300, 460]} to={[560, 460]} bend={0} tone="cream" width={14} arrow at={say('goes back')} />
      <Strip x={340} y={850} size={58} tone="cream" tilt={-1} at={say('a tool result')}>a tool result</Strip>
    </>
  );
};

const Nothing: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark" />
      <Title x={130} y={300} w={720} size={92} tone="cream" text="A new way for a model to use tools" at={say('MCP is')} />
      <Strike x={470} y={455} w={760} at={say('nothing changes')} />
      <Put x={1440} y={260} at={0} style={lift}><ModelHead size={280} /></Put>
      <Put x={1440} y={700} at={say('it still sees')} tilt={1} style={lift}><RowCard head="check stock" w={620} rows={[{ k: 'name', at: say('a name') }, { k: 'description', at: say('a description') }, { k: 'inputs', at: say('inputs') }]} /></Put>
    </>
  );
};

const Offer: FC = () => {
  const say = useSay();
  const at = [0, say('can offer data'), say('and ready-made')];
  const who = [say('Besides tools', 0.5), say('the application'), say('for a person')];
  return (
    <>
      {['tools', 'data', 'prompts'].map((t, i) => (
        <div key={t}>
          <Strip x={420} y={220 + i * 310} size={74} tone={i ? 'ink' : 'red'} tilt={i % 2 ? 1 : -1} at={at[i]}>{t}</Strip>
          <Put x={890} y={220 + i * 310} at={at[i] + 5} tilt={i - 1} style={lift}>
            {i === 0 ? <Wrench size={96} /> : <Memo w={350} size={40} lines={i === 1 ? [{ text: "today's menu" }, { text: 'tea 2.20' }] : [{ text: 'list what is' }, { text: 'running low' }]} />}
          </Put>
          <Thread from={[1110, 220 + i * 310]} to={[1320, 220 + i * 310]} bend={0} width={13} arrow at={who[i]} />
          <Put x={1540} y={220 + i * 310} at={who[i]} style={lift}>{i === 0 ? <ModelHead size={210} /> : i === 1 ? <App i={1} w={320} h={230} /> : <Guest size={220} />}</Put>
        </div>
      ))}
    </>
  );
};

const SameComputer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={440} at={0}><div style={{ width: 1240, height: 660, border: `26px solid ${P.ink}`, borderRadius: 34, background: '#dfe5e2', boxSizing: 'border-box' }} /></Put>
      <Put x={960} y={800} at={0}><div style={{ width: 1460, height: 56, background: P.steel, borderRadius: '8px 8px 34px 34px' }} /></Put>
      <Put x={630} y={440} at={3} style={lift}><AppWindow name="host" w={420} h={400} size={52} colour={P.blue}><Strip x={210} y={250} size={56}>client</Strip></AppWindow></Put>
      <Put x={1290} y={440} at={say('same computer')} style={lift}><ServerBox size={360} /></Put>
      <Thread from={[850, 440]} to={[1080, 440]} bend={0} width={15} arrow at={say('talks to it')} />
      <Strip x={960} y={930} size={62} tone="red" tilt={-1} at={say('without any network')}>no network</Strip>
    </>
  );
};

const Network: FC = () => {
  const say = useSay();
  const spots: [number, number][] = [[330, 260], [330, 780], [1590, 260], [1590, 780]];
  return (
    <>
      <Put x={960} y={500} at={0} style={lift}><ServerBox size={420} port={false} /></Put>
      <Strip x={960} y={890} size={66} tone="red" tilt={-1} at={say('over HTTP')}>over HTTP</Strip>
      {spots.map(([x, y], i) => (
        <div key={i}>
          <Put x={x} y={y} at={i ? say('many clients', (i - 1) * 0.25) : say('they talk', -0.3)} style={lift}><CodeLaptop size={340} /></Put>
          <Thread from={[x < 960 ? 530 : 1390, y]} to={[x < 960 ? 725 : 1195, y < 500 ? 420 : 590]} bend={0.08 * (i % 3 ? -1 : 1)} width={13} arrow at={i ? say('many clients', (i - 1) * 0.25 + 0.2) : say('they talk')} />
        </div>
      ))}
    </>
  );
};

const PlainFunction: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={440} at={0} style={lift}><AppWindow name="your agent" w={520} h={500} size={60} colour={P.blue}><ModelHead size={280} /></AppWindow></Put>
      <Thread from={[700, 440]} to={[880, 440]} bend={0} width={14} arrow at={say('check the stock')} />
      <Put x={1010} y={440} at={say('check the stock')} tilt={10} style={lift}><Wrench size={150} /></Put>
      <Mark x={1010} y={760} ok size={150} at={say('A plain function')} />
      <Strip x={640} y={890} size={64} tone="ink" tilt={-1} at={say('A plain function')}>a plain function</Strip>
      <Put x={1540} y={440} at={say("you don't need", -0.3)}><Missing w={440} h={480} size={64} colour={P.stone}>no server needed</Missing></Put>
    </>
  );
};

const Careful: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={490} at={0} style={lift}><AppWindow name="your agent" w={480} h={480} size={56} colour={P.blue}><ModelHead size={270} /></AppWindow></Put>
      <Put x={1540} y={490} at={4} style={lift}><ServerBox size={440} colour={P.stone} label="unknown"><Question size={150} /></ServerBox></Put>
      <Thread from={[640, 400]} to={[1270, 400]} bend={0.12} width={14} arrow at={say('it gets to see')} />
      <Strip x={955} y={165} size={54} tone="cream" tilt={-1} at={say('what the model')}>what the model sends</Strip>
      <Thread from={[1270, 600]} to={[640, 600]} bend={0.12} width={14} arrow at={say('its answers')} />
      <Strip x={955} y={840} size={54} tone="red" tilt={1} at={say('its answers')}>answers go into its context</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1560} y={470} at={0} style={lift}><ServerBox size={440} /></Put>
      <Put x={1010} y={474} at={say("You don't have to")} moveAt={say('written once')} to={[1165, 474]} style={lift}><Plug size={400} /></Put>
      <Strip x={1560} y={810} size={62} tone="red" tilt={-1} at={say('written once')}>written once</Strip>
      {APPS.map((a, i) => (
        <div key={a}>
          <Put x={390} y={200 + i * 310} at={3 + i * 3} style={lift}><App i={i} w={400} h={260} /></Put>
          <Mark x={690} y={200 + i * 310} ok size={120} at={say('any application', i * 0.3)} />
        </div>
      ))}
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
  { Scene: Assistant, push: true },
  { Scene: TwoMore, ground: 'wood' },
  { Scene: ThreeVersions },
  { Scene: Standard, ground: 'night' },
  { Scene: Once, ground: 'blueprint' },
  { Scene: Usb, ground: 'wood' },
  { Scene: Host },
  { Scene: PerServer, ground: 'blueprint' },
  { Scene: WhichTools, ground: 'map' },
  { Scene: PassOn },
  { Scene: Twelve, ground: 'wood' },
  { Scene: Nothing, still: 10.2 },
  { Scene: Offer },
  { Scene: SameComputer, ground: 'blueprint' },
  { Scene: Network, ground: 'map' },
  { Scene: PlainFunction },
  { Scene: Careful, ground: 'dark' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 11.1',
  title: 'Why write the same tool ==three times?==',
  Art: () => <Motif />,
};
