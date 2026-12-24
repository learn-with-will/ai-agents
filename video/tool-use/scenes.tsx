// AI Agents 4.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red wrench is the tool and the motif. A blue card is the model's tool call, a green card your code's result.
import type { FC } from 'react';
import {
  Bubble, CafeSet, Clipboard, CodeLaptop, Croissant, Cup, EndCard, Envelope, Guest, Half, lift, Lock, Mark, Missing, ModelHead, Muffin, Note, P, Put,
  Question, RowCard, Scone, Slip, Strike, Strip, Tag, Thread, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Tool: FC<{ size: number }> = ({ size }) => <Wrench size={size} colour={P.red} />;
const Menu: FC<{ size: number }> = ({ size }) => <Clipboard size={size} colour={P.slate} />;
const Call: FC<{ w: number }> = ({ w }) => <RowCard head="Tool call" w={w} colour={P.blue} rows={[{ k: 'get_menu' }]} />;
const Result: FC<{ w: number }> = ({ w }) => <RowCard head="Result" w={w} colour={P.green} rows={[{ k: 'the menu' }]} />;

const Motif: FC = () => <Put x={1500} y={540} tilt={28} style={lift}><Tool size={300} /></Put>;

const UnderThree: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1420} y={800} at={say('a customer', -0.2)} style={lift}><Guest size={400} /></Put>
      <Put x={1450} y={360} at={say('what they can', -0.6)} tilt={-1.5}><Bubble size={64} w={680}>What can I get for under €3?</Bubble></Put>
    </>
  );
};

const NeverSeen: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={530} at={0} style={lift}><ModelHead size={400} /></Put>
      <Put x={920} y={280} at={say('cafés usually')} style={lift}><Cup size={200} /></Put>
      <Put x={1200} y={290} at={say('cafés usually', 0.3)} tilt={-6} style={lift}><Croissant size={230} /></Put>
      <Put x={1470} y={270} at={say('usually sell', 0.3)} style={lift}><Muffin size={190} /></Put>
      <Mark x={1690} y={270} ok size={140} at={say('usually sell', 0.5)} />
      <Note x={1200} y={440} size={44} at={say('usually sell')}>what cafés usually sell</Note>
      <Put x={1200} y={730} at={say('never seen')} tilt={2} style={lift}><Menu size={280} /></Put>
      <Note x={1200} y={955} size={44} at={say('this menu')}>this café’s menu</Note>
      <Mark x={1690} y={730} size={160} at={say('this menu')} />
    </>
  );
};

const Pasting: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={420} at={0} tilt={-2} style={lift}><RowCard head="Instructions" w={480} colour={P.brown} rows={[{ k: 'Rules' }, { k: 'The menu', v: 'latte, tea, scone…', at: say('paste the menu') }]} /></Put>
      <Strike x={400} y={510} w={460} at={say('menu changes')} />
      <Strip x={400} y={740} size={52} tone="red" tilt={-1} at={say('menu changes')}>out of date</Strip>
      <Put x={1450} y={390} at={say("café's program", -0.2)} style={lift}><CodeLaptop size={440} /></Put>
      <Put x={1640} y={510} at={say('already has it')} tilt={5} style={lift}><Menu size={150} /></Put>
      <Put x={960} y={800} at={say('so the model')} style={lift}><ModelHead size={250} /></Put>
      <Thread from={[1110, 760]} to={[1330, 590]} bend={0.15} width={10} arrow at={say('a way to ask', -0.2)} />
      <Put x={1300} y={800} at={say('a way to ask')} tilt={8}><Question size={110} /></Put>
    </>
  );
};

const TwoNames: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={420} at={0} tilt={20} style={lift}><Tool size={210} /></Put>
      <Slip x={430} y={440} size={96} tilt={-2} at={say('tool use')}>tool use</Slip>
      <Slip x={1480} y={440} size={82} tilt={2} at={say('function calling')}>function calling</Slip>
      <Strip x={960} y={830} size={64} tone="red" tilt={-1} at={say('the same thing')}>the same thing</Strip>
    </>
  );
};

const Define: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={680} y={540} at={say('describing', -0.4)} tilt={-1} style={lift}>
        <RowCard head="Tool definition" w={800} rows={[
          { k: 'Name', v: 'get_menu', at: say('its name') },
          { k: 'What it does', v: 'Lists today’s menu, with prices in euros.', at: say('what it does') },
          { k: 'Inputs', v: 'none', at: say('the inputs') },
        ]} />
      </Put>
      <Put x={1520} y={540} at={0} tilt={24} style={lift}><Tool size={230} /></Put>
    </>
  );
};

const OnlySees: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={450} at={0} style={lift}><CodeLaptop size={480} /></Put>
        <Put x={690} y={590} at={say('never sees')} style={lift}><Lock size={150} /></Put>
        <Note x={480} y={790} size={46} at={say('your function')}>your function: hidden</Note>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1430} y={380} at={say('only this')} tilt={1} style={lift}><RowCard head="Tool definition" w={620} rows={[{ k: 'Name' }, { k: 'What it does', v: 'Lists today’s menu.', mark: true }, { k: 'Inputs' }]} /></Put>
        <Put x={1180} y={860} at={say('So the desc')} style={lift}><ModelHead size={210} /></Put>
        <Put x={1530} y={850} at={say('whether the tool')} tilt={1}><Bubble size={52}>Does this fit?</Bubble></Put>
      </Half>
    </>
  );
};

const RequestOne: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={150} size={64} tone="red" tilt={-1} at={say('first request')}>request 1</Strip>
      <Thread from={[590, 690]} to={[1350, 690]} bend={0.02} tone="cream" width={9} arrow at={say('passes on')} dur={24} />
      <Put x={330} y={560} at={0} style={lift}><CodeLaptop size={440} /></Put>
      <Put x={1590} y={540} at={4} style={lift}><ModelHead size={340} /></Put>
      <Put x={790} y={440} at={say("customer's question", -0.2)} tilt={-3} style={lift}><Envelope size={260} /></Put>
      <Note x={760} y={590} size={42} at={say("customer's question")}>the question</Note>
      <Put x={1130} y={430} at={say('the definition', -0.2)} tilt={20} style={lift}><Tool size={105} /></Put>
      <Note x={1165} y={590} size={42} at={say('the definition')}>the definition</Note>
    </>
  );
};

const ToolCall: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={530} at={0} style={lift}><ModelHead size={420} /></Put>
      <Thread from={[660, 510]} to={[850, 510]} bend={0.1} width={10} arrow at={say('sends back', -0.2)} />
      <Put x={1290} y={520} at={say('sends back')} tilt={1} style={lift}>
        <RowCard head="Tool call" w={760} colour={P.blue} rows={[
          { k: 'Name', v: 'get_menu', at: say("tool's name") },
          { k: 'Inputs', v: 'none needed', at: say('the inputs') },
          { k: 'Id', v: 'matches the result', at: say('an id') },
        ]} />
      </Put>
    </>
  );
};

const ItWaits: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={440} at={0} style={lift}><ModelHead size={360} /></Put>
      <Put x={800} y={440} at={say('runs the function', -0.2)} tilt={20} style={lift}><Wrench size={150} /></Put>
      <Mark x={800} y={440} size={260} at={say("It can't")} />
      <Strip x={560} y={790} size={62} tone="cream" tilt={-1} at={say('it stops there')}>it stops here</Strip>
      <Put x={1500} y={450} at={say('leaves the work')} style={lift}><CodeLaptop size={480} /></Put>
      <Strip x={1480} y={790} size={52} tone="red" tilt={1} at={say('your code')}>over to your code</Strip>
    </>
  );
};

const DoesWork: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={420} at={0} style={lift}><CodeLaptop size={460} /></Put>
      <Put x={360} y={790} at={5} tilt={60} style={lift}><Tool size={110} /></Put>
      <Thread from={[610, 420]} to={[740, 420]} bend={0} width={9} arrow at={say('looks up')} />
      <Put x={890} y={430} at={say('the menu')} tilt={-2} style={lift}><Menu size={240} /></Put>
      <Thread from={[1040, 420]} to={[1170, 420]} bend={0} width={9} arrow at={say('packs it')} />
      <Put x={1480} y={470} at={say('a tool result', -0.2)} tilt={1} style={lift}>
        <RowCard head="Tool result" w={560} colour={P.green} rows={[{ k: 'Result', v: 'latte, tea, scone…' }, { k: 'Id', v: 'copied from the call', mark: true, at: say('same id', -0.2) }]} />
      </Put>
      <Strip x={1480} y={850} size={56} tone="red" tilt={-1} at={say('same id')}>same id</Strip>
    </>
  );
};

const WhyId: FC = () => {
  const say = useSay();
  const y = [240, 540, 840];
  const ids = ['A', 'B', 'C'];
  const order = [1, 2, 0]; // the row each call's result stands on
  return (
    <>
      {ids.map((n, i) => <Put key={n} x={420} y={y[i]} at={i * 6} tilt={i % 2 ? 1 : -1} style={lift}><RowCard head={`Call ${n}`} w={400} colour={P.blue} rows={[{ k: `id ${n}` }]} /></Put>)}
      {ids.map((n, i) => <Put key={n} x={1500} y={y[order[i]]} at={say('each result', i * 0.15 - 0.2)} tilt={i % 2 ? -1 : 1} style={lift}><RowCard head={`Result ${n}`} w={400} colour={P.green} rows={[{ k: `id ${n}` }]} /></Put>)}
      {ids.map((n, i) => <Thread key={n} from={[640, y[i]]} to={[1280, y[order[i]]]} bend={0.04} width={9} arrow at={say('find its own', i * 0.2 - 0.2)} />)}
    </>
  );
};

const RequestTwo: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={140} size={64} tone="red" tilt={-1} at={say('second request')}>request 2</Strip>
      <Put x={270} y={500} at={0} style={lift}><CodeLaptop size={360} /></Put>
      <Put x={1670} y={480} at={4} style={lift}><ModelHead size={270} /></Put>
      <Note x={1610} y={720} size={42} at={say('keeps nothing')}>remembers nothing</Note>
      <Put x={640} y={430} at={say('the question')} tilt={-2} style={lift}><Envelope size={250} /></Put>
      <Put x={960} y={430} at={say('its own tool')} tilt={1} style={lift}><Call w={290} /></Put>
      <Put x={1290} y={430} at={say('your result')} tilt={-1} style={lift}><Result w={290} /></Put>
      <Thread from={[500, 640]} to={[1430, 640]} bend={-0.03} tone="cream" width={10} arrow at={say('your result', 0.2)} />
      <Strip x={960} y={850} size={54} tone="cream" tilt={1} at={say('your result', 0.4)}>the whole conversation again</Strip>
    </>
  );
};

const Prices: FC = () => {
  const say = useSay();
  const items: [string, FC, string][] = [['Tea', () => <Cup size={210} />, '€2.20'], ['scones', () => <Scone size={250} />, '€2.80'], ['croissants', () => <Croissant size={240} />, '€2.60']];
  return (
    <>
      {items.map(([w, Art, price], i) => (
        <div key={w}>
          <Put x={330 + i * 390} y={330} at={say(w)} style={lift}><Art /></Put>
          <Put x={330 + i * 390} y={560} at={say(w, 0.25)} tilt={i % 2 ? 3 : -3} style={lift}><Tag size={250} text={price} /></Put>
        </div>
      ))}
      <Put x={1590} y={400} at={say('Now the model', 0.2)} style={lift}><ModelHead size={300} /></Put>
      <Put x={620} y={850} at={say('from your menu', -0.4)} tilt={-2} style={lift}><Menu size={170} /></Put>
      <Strip x={1240} y={850} size={52} tone="red" tilt={-1} at={say('prices are right')}>straight from your menu</Strip>
    </>
  );
};

const SoldOut: FC = () => {
  const say = useSay();
  const gone = say('sold out');
  return (
    <>
      <Put x={430} y={380} at={0} outAt={gone} style={lift}><Scone size={440} /></Put>
      <Put x={430} y={380} at={gone} enter="fade" style={lift}><Scone size={440} gone /></Put>
      <Strip x={430} y={640} size={66} tone="red" tilt={-1.5} at={gone}>sold out</Strip>
      <Put x={980} y={420} at={say("doesn't say")} tilt={-2} style={lift}><Menu size={260} /></Put>
      <Put x={980} y={730} at={say("doesn't say", 0.3)}><Note x={0} y={0} size={44}>says nothing about it</Note></Put>
      <Put x={1560} y={350} at={say('the model has')} style={lift}><ModelHead size={290} /></Put>
      <Put x={1560} y={780} at={say('a tool for the')}><Missing w={420} h={230} size={54}>a stock tool</Missing></Put>
    </>
  );
};

const JustHello: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={680} at={0} style={lift}><Guest size={350} /></Put>
      <Put x={480} y={330} at={say('only says hello', -0.2)} tilt={-2}><Bubble size={72}>Hello!</Bubble></Put>
      <Put x={1560} y={680} at={4} style={lift}><ModelHead size={330} /></Put>
      <Put x={1430} y={330} at={say('no call')} tilt={2}><Bubble size={64} side="right" tone="blue">Hi! How can I help?</Bubble></Put>
      <Put x={950} y={640} at={say('no call', 0.2)}><Missing w={400} h={260} size={56} colour={P.slate}>no tool call</Missing></Put>
      <Strip x={950} y={920} size={62} tone="red" tilt={-1} at={say('check first')}>check first</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Thread from={[610, 370]} to={[1290, 370]} bend={0.22} width={11} arrow at={say('asks for one')} />
      <Thread from={[1290, 710]} to={[610, 710]} bend={0.22} width={11} arrow at={say('sends back')} />
      <Put x={380} y={520} at={-1} style={lift}><ModelHead size={370} /></Put>
      <Put x={1560} y={530} at={-1} style={lift}><CodeLaptop size={460} /></Put>
      <Put x={950} y={530} at={-1} tilt={35} style={lift}><Tool size={140} /></Put>
      <Strip x={380} y={150} size={54} tone="red" tilt={-1} at={say('asks for one')}>it asks</Strip>
      <Strip x={1500} y={250} size={50} tone="red" tilt={1} at={say('your code runs')}>your code runs it</Strip>
      <Slip x={380} y={900} size={68} tilt={-1.5} at={say('the model answers')}>then it answers</Slip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1570} y={690} at={6} tilt={28} style={lift}><Tool size={190} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: UnderThree, push: true },
  { Scene: NeverSeen, still: 6 },
  { Scene: Pasting, ground: 'wood', still: 9.8 },
  { Scene: TwoNames, ground: 'night', still: 6.9 },
  { Scene: Define, still: 8.1 },
  { Scene: OnlySees, still: 8.7 },
  { Scene: RequestOne, ground: 'blueprint', still: 7.8 },
  { Scene: ToolCall, ground: 'wood', still: 8.4 },
  { Scene: ItWaits, ground: 'dark', still: 7.3 },
  { Scene: DoesWork, still: 6.6 },
  { Scene: WhyId, ground: 'map', still: 6.7 },
  { Scene: RequestTwo, ground: 'blueprint', still: 9.2 },
  { Scene: Prices, ground: 'wood', still: 9 },
  { Scene: SoldOut, ground: 'night', still: 8.4 },
  { Scene: JustHello, still: 8.9 },
  { Scene: Answer, still: 9 },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 4.1',
  title: 'How does a model ==use your tools?==',
  Art: () => <Put x={1500} y={540} tilt={28} style={lift}><Tool size={300} /></Put>,
};
