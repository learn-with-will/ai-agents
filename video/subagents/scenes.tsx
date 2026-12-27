// AI Agents 14.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red envelope is the motif: the task a helper gets, and all it gets. Blue head = the lead agent, red heads = subagents. Blue = call, green = result.
import type { FC } from 'react';
import {
  Bars, Bubble, CafeSet, Carry, Croissant, CroissantTray, Cup, EndCard, Entry, Guest, Helper, lift, LoopArrow, Mark, Memo, Missing, ModelHead, NotebookPage, OpenCase, OrderPad, P, Put, RowCard,
  SpecialsBoard, StepCard, StopSign, Strip, TaskEnvelope, Thread, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={600} tilt={-5} style={lift}><TaskEnvelope size={520} /></Put>;

const Forty: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1530} y={800} at={0} style={lift}><Guest size={420} /></Put>
      <Put x={1460} y={400} at={say('coffee and', -0.2)} tilt={-1}><Bubble size={50} side="right" w={640}>Coffee and a pastry for 40 people today?</Bubble></Put>
      <Put x={360} y={690} at={say('needs the menu')} tilt={-2} style={lift}><SpecialsBoard size={330} /></Put>
      <Put x={830} y={690} at={say('the stock of', -0.1)} tilt={2}><StepCard name="stock?" w={380} h={340} size={56} colour={P.red}><Cup size={150} /><Croissant size={150} /></StepCard></Put>
    </>
  );
};

const Reports: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={360} at={0} style={lift}><ModelHead size={360} /></Put>
      <Put x={360} y={520} at={say('look everything', -0.1)}><Bars up w={400} h={86} size={48} items={['menu', 'latte', 'tea', 'scone', 'croissant'].map((text, i) => ({ text, colour: P.green, at: say('look everything', i * 0.25) }))} /></Put>
      <Strip x={360} y={880} size={52} tone="cream" tilt={-1} at={say('up itself', -0.2)}>all of it, itself</Strip>
      {[0, 1].map((i) => (
        <div key={i}>
          <Put x={1380} y={320 + i * 330} at={say('to helpers', i * 0.2 - 0.2)} style={lift}><Helper size={210} /></Put>
          <Put x={1640} y={320 + i * 330} at={say('two short reports', i * 0.25 - 0.1)} tilt={i ? 2 : -2}><Memo w={250} size={50} colour={P.red} lines={[{ text: 'report' }]} /></Put>
        </div>
      ))}
      <Strip x={1510} y={880} size={52} tone="red" tilt={1} at={say('two short reports', 0.4)}>or two reports</Strip>
    </>
  );
};

const SameLoop: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={640} y={500} at={0} style={lift}><LoopArrow size={660} spin={1.2} /></Put>
      <Put x={640} y={500} at={say('A subagent', -0.1)} style={lift}><Helper size={280} /></Put>
      <Put x={1290} y={400} at={say('its own instructions', -0.1)} tilt={-3}><Memo w={540} size={50} colour={P.red} lines={[{ text: 'You check the' }, { text: 'menu and stock' }]} /></Put>
      <Put x={1690} y={440} at={say('and tools')} tilt={8} style={lift}><Wrench size={130} /></Put>
      <Strip x={1440} y={800} size={58} tone="red" tilt={1} at={say('from chapter', -0.2)}>the loop you know</Strip>
    </>
  );
};

const Delegate: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={440} at={0} style={lift}><ModelHead size={340} /></Put>
      <Put x={350} y={820} at={say('a tool called', 0.2)}><Entry w={420} h={130} size={66} colour={P.blue}>delegate</Entry></Put>
      <Thread from={[560, 450]} to={[1210, 450]} bend={0.06} width={14} arrow at={say('that tool a task', -0.2)} />
      <Carry from={[640, 400]} to={[960, 420]} dur={26} at={say('that tool a task')} keep><TaskEnvelope size={300} /></Carry>
      <Put x={1500} y={490} at={say('and it runs', -0.2)} style={lift}><LoopArrow size={560} spin={1.6} /></Put>
      <Put x={1500} y={490} at={say('and it runs', -0.3)} style={lift}><Helper size={240} /></Put>
      <Strip x={1500} y={890} size={56} tone="red" tilt={-1} at={say('whole loop', -0.2)}>a whole loop</Strip>
    </>
  );
};

const NewList: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={470} y={500} at={0} style={lift} dimAt={say("that's what gives")}><NotebookPage w={620} h={760} colour={P.blue}><div style={{ padding: '34px 28px' }}><Bars w={470} h={76} size={42} gap={14} items={['customer', 'call', 'result', 'answer', 'customer', 'call'].map((text, i) => ({ text, colour: [P.slate, P.blue, P.green, P.slate, P.slate, P.blue][i] }))} /></div></NotebookPage></Put>
      <Put x={1330} y={500} at={say('a new list', -0.2)} style={lift}><NotebookPage w={700} h={760}><div style={{ padding: '34px 28px' }}><Bars w={550} h={100} size={56} items={[{ text: 'the task', colour: P.marker, at: say('but the task', -0.2) }]} /></div></NotebookPage></Put>
      <Put x={1440} y={690} at={say('but the task')} tilt={-5} style={lift}><TaskEnvelope size={330} /></Put>
      <Strip x={1330} y={950} size={54} tone="red" tilt={-1} at={say('of its own', -0.2)}>its own conversation</Strip>
    </>
  );
};

const ReadOnly: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={480} at={0} style={lift}><Helper size={360} /></Put>
      <Put x={840} y={440} at={say('one for the menu')} tilt={-2}><StepCard name="menu" w={340} h={370} size={52} colour={P.blue}><SpecialsBoard size={200} /></StepCard></Put>
      <Put x={1220} y={440} at={say('one for the stock')} tilt={1.5}><StepCard name="stock" w={340} h={370} size={52} colour={P.blue}><Croissant size={230} /></StepCard></Put>
      <Mark x={840} y={760} ok size={150} at={say('Both only read')} />
      <Mark x={1220} y={760} ok size={150} at={say('Both only read', 0.2)} />
      <Put x={1610} y={440} at={say("so it can't", -0.1)} tilt={3} style={lift}><OrderPad w={300} /></Put>
      <Mark x={1610} y={450} size={270} at={say('order anything', -0.1)} />
      <Strip x={1590} y={810} size={52} tone="red" tilt={-1} at={say('order anything', 0.2)}>can't order</Strip>
    </>
  );
};

const Limits: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={520} at={0} style={lift}><StopSign size={380} /></Put>
      <Strip x={420} y={920} size={56} tone="ink" tilt={-1} at={say('step limit')}>a step limit</Strip>
      <Put x={1060} y={450} at={say('and it runs', -0.2)} style={lift} dimAt={say('because lookups')}><ModelHead size={460} /></Put>
      <Put x={1550} y={590} at={say('a smaller model', -0.2)} style={lift}><Helper size={210} /></Put>
      <Strip x={1500} y={850} size={56} tone="red" tilt={1} at={say('lookups are easy', -0.1)}>easy lookups</Strip>
    </>
  );
};

const AllItKnows: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1430} y={490} at={0} style={lift}><Helper size={410} /></Put>
      <Put x={960} y={690} at={say("what's in that", -0.3)} style={lift}><TaskEnvelope size={360} /></Put>
      <Put x={300} y={650} at={say("can't see")} style={lift}><Guest size={330} colour="#4a5a64" /></Put>
      <Put x={430} y={300} at={say('the customer', -0.1)} tilt={-1}><Bubble size={48} w={520}>Coffee and a pastry for 40?</Bubble></Put>
      <Mark x={430} y={300} size={260} at={say('the customer', 0.4)} />
      <Strip x={1480} y={890} size={58} tone="red" tilt={-1} at={say("can't ask you")}>can't ask back</Strip>
    </>
  );
};

const Vague: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={260} at={0} tilt={-1}><Memo w={760} size={64} colour={P.red} lines={[{ text: 'Check the stock.' }]} /></Put>
      {[430, 960].map((x, i) => (
        <div key={x}>
          <Thread from={[860 + i * 60, 360]} to={[x, 460]} bend={0} width={13} arrow at={say('vague tasks', i * 0.2)} />
          <Put x={x} y={590} at={say('vague tasks', i * 0.2)} style={lift}><Helper size={230} /></Put>
          <Put x={x} y={830} at={say('to repeat', i * 0.25)}><Entry w={330} h={110} size={52} colour={P.blue}>get menu</Entry></Put>
        </div>
      ))}
      <Strip x={695} y={960} size={52} tone="ink" tilt={-1} at={say("each other's")}>the same work</Strip>
      <Put x={1510} y={680} at={say('to leave gaps', -0.2)}><Missing w={400} h={360} size={72} colour={P.red}>a gap</Missing></Put>
    </>
  );
};

const GoodTask: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={620} at={0} tilt={-3} style={lift}><TaskEnvelope size={600} open label="task"><div style={{ height: 40 }} /></TaskEnvelope></Put>
      {([['the goal', 'the goal'], ['the form of the answer', 'the form of'], ['tools and sources', 'tools and sources'], ['clear limits', 'clear limits']] as const).map(([t, p], i) => <Strip key={t} x={1330} y={260 + i * 180} size={60} tone={i === 3 ? 'red' : 'cream'} tilt={i % 2 ? 1 : -1} at={say(p, -0.1)}>{t}</Strip>)}
    </>
  );
};

const AtCafe: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={640} y={480} at={0} tilt={-1}><RowCard head="Task" w={780} rows={[{ k: 'find', v: 'the drinks on the menu', at: say('find the drinks') }, { k: 'return', v: 'item, price, portions', at: say('return the item') }, { k: 'leave out', v: 'food', at: say('leave out food', -0.1), mark: true }]} /></Put>
      <Put x={1440} y={330} at={say('the drinks')} style={lift}><Cup size={330} /></Put>
      <Mark x={1680} y={260} ok size={150} at={say('the drinks', 0.3)} />
      <Put x={1430} y={740} at={say('leave out food')} style={lift}><Croissant size={330} /></Put>
      <Mark x={1430} y={740} size={260} at={say('leave out food', 0.3)} />
    </>
  );
};

const TwoGo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={260} at={0} style={lift}><ModelHead size={270} /></Put>
      {([['coffee', 520, 'helper after coffee', ['get menu', 'latte?', 'flat white?']], ['pastry', 1400, 'another after pastry', ['get menu', 'scone?', 'croissant?']]] as const).map(([t, x, p, calls], i) => (
        <div key={t}>
          <Thread from={[i ? 1120 : 800, 270]} to={[i ? 1290 : 630, 350]} bend={0} tone="cream" width={14} arrow at={say(p, -0.2)} />
          <Put x={x + (i ? 190 : -190)} y={400} at={say(p, -0.1)} style={lift}><TaskEnvelope size={270} label={t} /></Put>
          <Put x={x} y={450} at={say(p)} style={lift}><Helper size={210} /></Put>
          {calls.map((c, j) => <Put key={c} x={x} y={670 + j * 112} at={say('six tool calls', (i * 3 + j) * 0.18 - 0.6)}><Entry w={420} h={96} size={48} colour={P.blue}>{c}</Entry></Put>)}
        </div>
      ))}
      <Strip x={960} y={790} size={64} tone="red" tilt={-1} at={say('six tool calls', 0.5)}>6 calls</Strip>
    </>
  );
};

const WhatLeadRead: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={500} at={0}><Bars w={460} h={92} size={48} gap={12} items={['menu', '40 latte left', '40 flat white left', 'menu', '0 scone left', '12 croissant left'].map((text) => ({ text, colour: P.green }))} /></Put>
      <Mark x={380} y={500} size={420} at={say('none of those', -0.1)} />
      <Put x={960} y={330} at={say('only two reports', -0.2)} tilt={-3}><Memo w={330} size={56} colour={P.red} lines={[{ text: 'coffee' }]} /></Put>
      <Put x={980} y={520} at={say('only two reports', 0.1)} tilt={2}><Memo w={330} size={56} colour={P.red} lines={[{ text: 'pastry' }]} /></Put>
      <Thread from={[1165, 430]} to={[1320, 430]} bend={0} tone="cream" width={14} arrow at={say('only two reports', 0.4)} />
      <Put x={1520} y={390} at={0} style={lift}><ModelHead size={330} /></Put>
      <Put x={1240} y={800} at={say('nine hundred', -0.2)} enter="fade"><div style={{ fontFamily: '"Playfair Display"', fontWeight: 900, fontSize: 200, lineHeight: 1, color: P.marker, whiteSpace: 'nowrap', fontVariantNumeric: 'lining-nums' }}>931</div></Put>
      <Strip x={1610} y={820} size={62} tone="cream" tilt={1} at={say('nine hundred', 0.4)}>tokens</Strip>
    </>
  );
};

const NearlyRight: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={540} y={390} at={0} tilt={-1} style={lift}><CroissantTray w={760} /></Put>
      <Strip x={540} y={690} size={62} tone="red" tilt={-1} at={say("aren't enough")}>12 for 40 people</Strip>
      {(['latte', 'flat white'] as const).map((t, i) => (
        <div key={t}>
          <Put x={1210 + i * 390} y={390} at={say('the lattes', i * 0.5 - 0.1)} style={lift}><Cup size={260} colour={i ? P.cream : P.red} /></Put>
          <Strip x={1210 + i * 390} y={570} size={48} tone="cream" at={say('the lattes', i * 0.5 + 0.1)}>{`40 ${t}`}</Strip>
        </div>
      ))}
      <Strip x={1405} y={740} size={56} tone="ink" tilt={1} at={say('everyone twice', -0.2)}>enough for two each</Strip>
    </>
  );
};

const FirstTry: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={470} at={0} tilt={-4} style={lift}><TaskEnvelope size={420} label="coffee" /></Put>
      <Thread from={[580, 470]} to={[700, 470]} bend={0} width={14} arrow at={say('The lead agent')} />
      <Put x={880} y={470} at={say('The lead agent', 0.2)} style={lift}><Helper size={300} /></Put>
      <Put x={1430} y={350} at={say('checked the stock')} tilt={-1}><Entry w={620} h={140} size={62} colour={P.blue}>stock: coffee</Entry></Put>
      <Put x={1430} y={550} at={say('reported that', -0.1)} tilt={1}><Entry w={620} h={140} size={62} colour={P.green}>none left</Entry></Put>
      <Strip x={1200} y={840} size={64} tone="red" tilt={-1} at={say('there was none', -0.1)}>no such item</Strip>
    </>
  );
};

const MenuFirst: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={500} at={0} style={lift}><SpecialsBoard size={500} /></Put>
      <Strip x={420} y={890} size={56} tone="red" tilt={-1} at={say('the menu first', -0.1)}>first: the menu</Strip>
      <Put x={960} y={490} at={say('because coffee', -0.1)} tilt={-1}><Bubble size={70}>coffee</Bubble></Put>
      {['latte', 'flat white'].map((t, i) => (
        <div key={t}>
          <Thread from={[1120, 470 + i * 40]} to={[1270, 370 + i * 240]} bend={0} width={14} arrow at={say('the menu says', i * 0.3)} />
          <Put x={1530} y={360 + i * 260} at={say('the menu says', i * 0.3 + 0.2)} tilt={i ? 1 : -1}><Entry w={480} h={140} size={66} colour={P.green}>{t}</Entry></Put>
        </div>
      ))}
    </>
  );
};

const Small: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={440} at={0} style={lift}><ModelHead size={420} /></Put>
      <Mark x={790} y={250} ok size={180} at={say('usually wins', -0.1)} />
      <Strip x={520} y={840} size={56} tone="cream" tilt={-1} at={say('a single agent')}>one agent wins</Strip>
      <Put x={1400} y={480} at={say('keep the reports', -0.2)} style={lift}><OpenCase w={560} h={640}><Bars up w={460} h={86} size={44} gap={8} items={[{ text: 'request', colour: P.marker }, ...[0, 1].map((i) => ({ text: 'long report', h: 210, colour: P.red, at: say("lead agent's", i * 0.6) }))]} /></OpenCase></Put>
      <Strip x={1400} y={920} size={56} tone="red" tilt={1} at={say('fills up after', -0.1)}>keep them short</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={470} at={0} style={lift}><ModelHead size={350} /></Put>
      <Put x={1570} y={470} at={say('runs a loop', -0.1)} style={lift}><LoopArrow size={500} spin={1.4} /></Put>
      <Put x={1570} y={470} at={4} style={lift}><Helper size={220} /></Put>
      <Thread from={[550, 380]} to={[1280, 380]} bend={0.1} width={14} arrow at={say('a clear task', -0.4)} />
      <Put x={920} y={310} at={say('a clear task', -0.2)} tilt={-4} style={lift}><TaskEnvelope size={340} /></Put>
      <Thread from={[1280, 640]} to={[550, 640]} bend={0.1} width={14} arrow at={say('brings back')} />
      <Put x={920} y={740} at={say('a short report', -0.1)} tilt={2}><Memo w={600} size={58} colour={P.red} lines={[{ text: 'a short report' }]} /></Put>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1540} y={760} at={6} tilt={-5} style={lift}><TaskEnvelope size={400} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Forty, push: true },
  { Scene: Reports, ground: 'wood' },
  { Scene: SameLoop, ground: 'blueprint' },
  { Scene: Delegate },
  { Scene: NewList, ground: 'night' },
  { Scene: ReadOnly, ground: 'wood' },
  { Scene: Limits, ground: 'map' },
  { Scene: AllItKnows, ground: 'dark' },
  { Scene: Vague },
  { Scene: GoodTask, ground: 'wood' },
  { Scene: AtCafe },
  { Scene: TwoGo, ground: 'blueprint' },
  { Scene: WhatLeadRead, ground: 'night' },
  { Scene: NearlyRight, ground: 'wood' },
  { Scene: FirstTry },
  { Scene: MenuFirst, ground: 'map' },
  { Scene: Small, ground: 'night' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 14.2',
  title: 'How does one agent ==put another to work?==',
  Art: () => <Motif />,
};
