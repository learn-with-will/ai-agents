// AI Agents 5.5, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red order pad is the motif: what the program really ordered, whatever the chat says.
import type { FC, ReactNode } from 'react';
import {
  Bubble, CafeSet, Clipboard, CodeLaptop, Croissant, CroissantTray, Cup, ease, EndCard, Entry, Figure, FileSheet, Gear, Guest, Half, Kicker, lift,
  LoopArrow, Mark, Missing, ModelHead, Note, NotebookPage, OrderPad, P, Put, Question, Scone, Shop, Staff, StepCard, StopSign, Strike, Strip,
  Tap, TerminalWindow, Thread, Ticket, useSay, useScene, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const ORDERS = [{ text: '2 latte' }, { text: '1 croissant' }];
const Motif: FC = () => <Put x={1500} y={560} tilt={4} style={lift}><OrderPad w={490} /></Put>;

const Chat: FC = () => {
  const say = useSay();
  const cards: [string, string, ReactNode][] = [
    ['menu', 'reads the menu', <Clipboard size={120} colour={P.slate} />], ['stock', 'checks the stock', <Scone size={190} />], ['order', 'places your', <Ticket size={120} label="order" />],
  ];
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1482} y={300} at={say('in your terminal', -0.2)} style={lift}><TerminalWindow w={640} h={300} title="orders" size={46}>{'You: Two lattes and\n     a scone, please.'}</TerminalWindow></Put>
      <Put x={1480} y={790} at={0} style={lift}><Guest size={400} /></Put>
      {cards.map(([n, p, art], i) => <Put key={n} x={300 + i * 320} y={800} at={say(p)} tilt={[-1.5, 1, -1][i]} style={lift}><StepCard name={n} w={280} h={310} size={50} colour={P.red}>{art}</StepCard></Put>)}
    </>
  );
};

const SayNo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={620} at={0} style={lift}><ModelHead size={350} /></Put>
      <Put x={600} y={240} at={say('refuse politely', -0.2)} tilt={-1}><Bubble size={56} w={800}>We don't make mochas, sorry.</Bubble></Put>
      <Thread from={[690, 620]} to={[1180, 560]} bend={0.12} width={12} arrow at={say('point you to')} />
      <Put x={1450} y={510} at={say('point you to', 0.3)} style={lift}><Staff size={420} /></Put>
      <Strip x={1450} y={850} size={62} tone="red" tilt={-1} at={say('to the staff')}>ask the staff</Strip>
    </>
  );
};

const Parts: FC = () => {
  const say = useSay();
  const cards: [string, string, number, number, ReactNode][] = [
    ['shop', 'most of the parts', 380, 280, <Shop size={220} />], ['model', 'the model', 960, 280, <ModelHead size={190} />], ['instructions', 'the instructions', 1540, 280, <Clipboard size={155} colour={P.slate} />],
    ['three tools', 'the three tools', 670, 780, <Wrench size={90} colour={P.red} />], ['limits', 'and the limits', 1250, 780, <StopSign size={185} post={false} />],
  ];
  return (
    <>
      <Strip x={960} y={530} size={52} tone="cream" tilt={-1} at={2}>you have these</Strip>
      {cards.map(([n, p, x, y, art], i) => <Put key={n} x={x} y={y} at={say(p)} tilt={i % 2 ? 1 : -1} style={lift}><StepCard name={n} w={380} h={350} size={52}>{art}</StepCard></Put>)}
    </>
  );
};

const NewPart: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={420} at={0} tilt={-2} style={lift}><FileSheet w={400} name="new file" colour={P.red}><div style={{ padding: 40 }}>{[95, 70, 86, 60].map((l) => <div key={l} style={{ width: `${l}%`, height: 18, marginBottom: 28, background: '#8f8a7a' }} />)}</div></FileSheet></Put>
      <Strip x={450} y={820} size={60} tone="red" tilt={-1} at={say('one file')}>one new file</Strip>
      <Put x={1180} y={230} at={say('a conversation')} tilt={-1}><Bubble size={48}>Two lattes and a scone.</Bubble></Put>
      <Put x={1440} y={480} at={say('that goes on')} tilt={1}><Bubble size={48} side="right" tone="blue">A croissant instead?</Bubble></Put>
      <Put x={1180} y={730} at={say('several messages')} tilt={-1}><Bubble size={48}>Yes, one croissant.</Bubble></Put>
    </>
  );
};

const OneList: FC = () => {
  const say = useSay();
  const rows: [string, string, number][] = [['customer', P.slate, 4], ['café', P.blue, 14], ['customer', P.slate, say('list of messages')], ['café', P.blue, say('The loop works', 0.6)]];
  return (
    <>
      <Put x={600} y={530} at={0} style={lift}><NotebookPage w={840} h={820} /></Put>
      {rows.map(([t, c, at], i) => <Put key={i} x={630} y={230 + i * 180} at={at}><Entry w={640} h={124} colour={c} size={56}>{t}</Entry></Put>)}
      <Put x={1460} y={420} at={say('The loop works')} style={lift}><LoopArrow size={420} spin={1.5} /></Put>
      <Strip x={1460} y={810} size={64} tone="red" tilt={-1} at={say('is still there')}>all still there</Strip>
    </>
  );
};

const FreshLimits: FC = () => {
  const say = useSay();
  return (
    <>
      {['Two lattes...', 'A mocha?', 'Nut-free?'].map((t, i) => (
        <div key={t}>
          <Put x={400 + i * 560} y={230} at={i * 5} tilt={i % 2 ? 1 : -1}><Bubble size={54}>{t}</Bubble></Put>
          <Put x={400 + i * 560} y={590} at={say('gets fresh', i * 0.25 - 0.5)} tilt={[-2, 0, 2][i]} style={lift}><StopSign size={230} /></Put>
        </div>
      ))}
      <Strip x={960} y={900} size={66} tone="red" tilt={-1} at={say('gets fresh')}>fresh for each message</Strip>
    </>
  );
};

const SoldOut: FC = () => {
  const say = useSay();
  const gone = say('sold out', -0.3);
  return (
    <>
      <Kicker y={120} size={44}>Tricky orders</Kicker>
      <Put x={330} y={440} at={2} style={lift}><Cup size={250} /></Put>
      <Put x={620} y={440} at={8} style={lift}><Cup size={250} /></Put>
      <Put x={1010} y={440} at={say('and a scone')} outAt={gone} style={lift}><Scone size={300} /></Put>
      <Put x={1010} y={440} at={gone} enter="fade" style={lift}><Scone size={300} gone /></Put>
      <Strip x={1010} y={640} size={58} tone="red" tilt={-1} at={gone + 5}>sold out</Strip>
      <Put x={1520} y={360} at={say('it offered')} tilt={1}><Bubble size={52} w={440}>A croissant instead?</Bubble></Put>
      <Put x={1540} y={660} at={say('it offered', 0.2)} style={lift}><Croissant size={320} /></Put>
    </>
  );
};

const Remembers: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={290} at={say('yes, one', -0.2)} tilt={-1}><Bubble size={64}>Yes, one croissant.</Bubble></Put>
      <Put x={480} y={670} at={0} style={lift}><ModelHead size={330} /></Put>
      <Thread from={[720, 640]} to={[1060, 560]} bend={0.1} width={12} arrow at={say('and it did')} />
      <Put x={1390} y={470} at={3} tilt={2} style={lift}><OrderPad w={580} lines={[{ text: '2 latte', at: say('ordered the lattes') }, { text: '1 croissant', at: say('and it did', 0.2) }]} /></Put>
      <Strip x={1390} y={930} size={62} tone="red" tilt={-1} at={say('ordered the lattes', 0.2)}>it remembered</Strip>
    </>
  );
};

const Mocha: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={240} at={say('ask for a mocha', -0.3)} tilt={-1}><Bubble size={58}>A mocha, please.</Bubble></Put>
      <Put x={450} y={640} at={0} tilt={-1.5} style={lift}><StepCard name="menu" w={360} h={430} size={56} colour={P.red}><Clipboard size={200} colour={P.slate} /></StepCard></Put>
      <Mark x={660} y={810} size={150} at={say("isn't on the")} />
      <Put x={1140} y={440} at={say('a latte or')} tilt={-1.5} style={lift}><StepCard name="latte" w={380} h={400} size={56} colour={P.green}><Cup size={240} /></StepCard></Put>
      <Put x={1570} y={440} at={say('a flat white')} tilt={1.5} style={lift}><StepCard name="flat white" w={380} h={400} size={56} colour={P.green}><Cup size={240} colour={P.slate} /></StepCard></Put>
      <Strip x={1350} y={800} size={60} tone="red" tilt={-1} at={say('and suggested')}>one of these?</Strip>
    </>
  );
};

const NutFree: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={480} at={0} style={lift}><Croissant size={420} /></Put>
      <Put x={420} y={210} at={say('nut-free')}><Question size={110} /></Put>
      <Strip x={420} y={760} size={58} tone="cream" tilt={-1} at={say('nut-free')}>nut-free?</Strip>
      <Put x={1000} y={450} at={say('No tool can')}><Missing w={340} h={300} size={60}>no tool</Missing></Put>
      <Strip x={1000} y={760} size={58} tone="red" tilt={1} at={say("mustn't guess")}>no guessing</Strip>
      <Put x={1570} y={460} at={say('It should send')} style={lift}><Staff size={380} /></Put>
      <Strip x={1570} y={760} size={54} tone="cream" tilt={-1} at={say('to the staff')}>ask the staff</Strip>
    </>
  );
};

const Twenty: FC = () => {
  const say = useSay();
  return (
    <>
      <Figure x={360} y={360} to={20} at={say('twenty croissants')} size={330} />
      <Note x={360} y={610} size={56} at={say('for the office')}>wanted</Note>
      <Put x={1230} y={330} at={2} style={lift}><CroissantTray w={940} count={11} /></Put>
      <Strip x={1230} y={570} size={62} tone="ink" tilt={-1} at={say('only eleven')}>11 left</Strip>
      <Put x={1250} y={790} at={say('and asks you')} tilt={-1}><Bubble size={58}>Would you like 11?</Bubble></Put>
      <Strip x={490} y={830} size={46} tone="red" tilt={-1} at={say('before it orders')}>nothing ordered yet</Strip>
    </>
  );
};

const Differs: FC = () => {
  const say = useSay();
  const sheet = (name: string, w: number[]) => <FileSheet w={400} name={name} colour={P.slate}><div style={{ padding: 40 }}>{w.map((l, i) => <div key={i} style={{ width: `${l}%`, height: 18, marginBottom: 28, background: i % 2 ? P.blue : '#8f8a7a' }} />)}</div></FileSheet>;
  return (
    <>
      <Put x={360} y={430} at={0} tilt={-2} style={lift}>{sheet('our run', [90, 60, 80, 50])}</Put>
      <Put x={1560} y={430} at={say('Your own run', 0.2)} tilt={2} style={lift}>{sheet('your run', [55, 85, 40, 95])}</Put>
      <Strip x={1560} y={810} size={52} tone="cream" tilt={1} at={say('worded differently')}>other words</Strip>
      <Put x={960} y={430} at={say("That's fine")} style={lift}><OrderPad w={460} lines={ORDERS} /></Put>
      <Thread from={[580, 430]} to={[715, 430]} bend={0} tone="cream" width={11} arrow at={say('the orders come', -0.3)} />
      <Thread from={[1340, 430]} to={[1205, 430]} bend={0} tone="cream" width={11} arrow at={say('the orders come', -0.1)} />
      <Strip x={960} y={850} size={58} tone="red" tilt={-1} at={say('the orders come')}>same orders</Strip>
    </>
  );
};

const NotWords: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={240} at={say('from what it', -0.2)} tilt={-1}><Bubble size={52} w={640}>Proceed with the lattes only?</Bubble></Put>
        <Put x={400} y={560} at={0} style={lift}><ModelHead size={280} /></Put>
        <Strip x={480} y={850} size={54} tone="cream" tilt={-1} at={say('what it says', -0.2)}>judge by its words?</Strip>
        <Strike x={480} y={850} w={820} tilt={-2} at={say('But in lesson')} />
      </Half>
      <Half side="right" kind="paper">
        <Put x={1440} y={430} at={say('But in lesson')} tilt={2} style={lift}><OrderPad w={520} lines={[{ text: '2 latte', at: say('with lattes') }]} /></Put>
        <Strip x={1440} y={850} size={58} tone="red" tilt={1} at={say('already ordered')}>already ordered</Strip>
      </Half>
    </>
  );
};

const Lines: FC<{ lines: [string, number][] }> = ({ lines }) => {
  const { frame } = useScene();
  return <>{lines.map(([t, at]) => <div key={t} style={{ opacity: ease(frame, at, 6) }}>{t}</div>)}</>;
};
const LastLine: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={620} y={400} at={0} style={lift}><TerminalWindow w={900} h={460} title="order assistant" size={60}><Lines lines={[['You:', -9], ['Orders taken:', say('ends with a')], ['  2 latte', say('a list of', 0.2)], ['  1 croissant', say('the orders it', 0.3)]]} /></TerminalWindow></Put>
      <Strip x={620} y={760} size={62} tone="red" tilt={-1} at={say('ends with a', 0.2)}>read the last line</Strip>
      <Put x={1480} y={420} at={say('and that should')} tilt={2} style={lift}><OrderPad w={460} lines={ORDERS} /></Put>
      <Mark x={1700} y={680} ok size={170} at={say('exactly what')} />
      <Note x={1440} y={850} size={50} at={say('exactly what')}>what you agreed to</Note>
    </>
  );
};

const IfFails: FC = () => {
  const say = useSay();
  const steps: [string, string, number, ReactNode][] = [
    ['system prompt', 'first', say('the system prompt', -0.2), <Clipboard size={190} colour={P.red} />],
    ['tools', 'then', say('the tool descriptions'), <Wrench size={110} />],
    ['larger model', 'maybe', say('A larger model'), <ModelHead size={230} />],
  ];
  return (
    <>
      {steps.map(([n, , at, art], i) => <Put key={n} x={380 + i * 580} y={420} at={i ? at : 2} tilt={[-1.5, 0.5, 1.5][i]} style={lift}><StepCard name={n} w={430} h={450} size={48} colour={P.red}>{art}</StepCard></Put>)}
      {steps.map(([n, t, at], i) => <Strip key={n} x={380 + i * 580} y={780} size={60} tone={i ? 'cream' : 'red'} tilt={i % 2 ? 1 : -1} at={at + 6}>{t}</Strip>)}
      {[0, 1].map((i) => <Thread key={i} from={[608 + i * 580, 420]} to={[735 + i * 580, 420]} bend={0} tone="cream" width={10} arrow at={steps[i + 1][2] - 8} />)}
    </>
  );
};

const AutoTest: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={470} y={390} at={0} style={lift}><CodeLaptop size={500} /></Put>
      <Tap x={520} y={550} at={4} size={200} press={[14, 34, 54, 74, 94]} outAt={say('so a later')} />
      <Strip x={470} y={930} size={56} tone="ink" tilt={-1} at={say('after every change')}>every single time</Strip>
      <Thread from={[770, 390]} to={[960, 390]} bend={0.1} width={12} arrow at={say('so a later')} />
      <Put x={1140} y={390} at={say('turns the list')} style={lift}><Gear size={280} /></Put>
      <Put x={1550} y={400} at={say('into an automatic', -0.3)} tilt={2} style={lift}><Clipboard size={310} /></Put>
      <Mark x={1690} y={600} ok size={170} at={say('automatic test', 0.2)} />
      <Strip x={1370} y={850} size={62} tone="red" tilt={-1} at={say('automatic test')}>automatic test</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={450} at={-1} tilt={2} style={lift}><OrderPad w={500} lines={ORDERS} /></Put>
      <Strip x={370} y={360} size={52} tone="ink" tilt={-1} at={say('the awkward cases')}>awkward cases</Strip>
      <Mark x={370} y={560} ok size={180} at={say('the awkward cases', 0.4)} />
      <Strip x={1540} y={360} size={56} tone="red" tilt={1} at={say('its orders match')}>orders match</Strip>
      <Mark x={1540} y={560} ok size={180} at={say('its orders match', 0.4)} />
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={620} at={6} tilt={4} style={lift}><OrderPad w={360} lines={ORDERS} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Chat, push: true },
  { Scene: SayNo },
  { Scene: Parts, ground: 'wood', still: 8.2 },
  { Scene: NewPart, ground: 'night' },
  { Scene: OneList, ground: 'blueprint' },
  { Scene: FreshLimits },
  { Scene: SoldOut, ground: 'wood' },
  { Scene: Remembers },
  { Scene: Mocha, ground: 'map', still: 7.7 },
  { Scene: NutFree, ground: 'dark', still: 8.9 },
  { Scene: Twenty },
  { Scene: Differs, ground: 'blueprint' },
  { Scene: NotWords },
  { Scene: LastLine, ground: 'night' },
  { Scene: IfFails, ground: 'wood' },
  { Scene: AutoTest, still: 7.9 },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 5.5',
  title: 'Can your agent handle ==a real customer?==',
  Art: () => <Put x={1500} y={560} tilt={4} style={lift}><OrderPad w={490} /></Put>,
};
