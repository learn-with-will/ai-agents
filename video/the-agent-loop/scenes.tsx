// AI Agents 5.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red loop is the round trip, repeated, and the motif. Blue = tool call, green = result, a notebook = the conversation.
import type { FC, ReactNode } from 'react';
import {
  Barrier, Bubble, CafeSet, Clipboard, CodeLaptop, Coin, Cup, EndCard, Entry, Figure, FileSheet, Guest, Half, Kicker, lift, LoopArrow, Mark,
  ModelHead, Notebook, NotebookPage, Note, P, Put, Question, RowCard, Scissors, Scone, Slip, Stamp, StepCard, Strike, Strip, Thread, Ticket,
  useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={550} style={lift}><LoopArrow size={520} spin={0.9} /></Put>;

const Order: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1310} y={810} at={0} style={lift}><Guest size={360} /></Put>
      <Put x={1470} y={380} at={say('asks for two')} tilt={-1}><Bubble size={56} w={660}>Two lattes and a scone, please.</Bubble></Put>
      <Put x={1690} y={730} at={say("The model can't")} style={lift}><ModelHead size={230} /></Put>
      <Strip x={1670} y={930} size={48} tone="red" tilt={-1} at={say('because first')}>in stock?</Strip>
    </>
  );
};

const RoundTrip: FC = () => {
  const say = useSay();
  return (
    <>
      <Kicker y={130} size={40}>Lesson 4.1</Kicker>
      <Put x={400} y={510} at={0} style={lift}><ModelHead size={360} /></Put>
      <Put x={1520} y={510} at={0} style={lift}><CodeLaptop size={470} /></Put>
      <Thread from={[640, 420]} to={[1250, 420]} bend={0.14} width={11} arrow at={say('The model asked', 0.2)} />
      <Slip x={945} y={250} size={64} tilt={-1.5} at={say('asked for the menu', 0.2)}>menu?</Slip>
      <Put x={945} y={690} at={say('your code sent')} tilt={2} style={lift}><StepCard name="menu" w={270} h={320} size={50} colour={P.green}><Clipboard size={140} /></StepCard></Put>
      <Thread from={[1250, 640]} to={[1100, 660]} bend={0} width={11} at={say('your code sent')} />
      <Thread from={[790, 660]} to={[640, 640]} bend={0} width={11} arrow at={say('your code sent', 0.4)} />
      <Strip x={400} y={860} size={58} tone="red" tilt={-1} at={say('the model answered')}>the answer</Strip>
    </>
  );
};

const HowMany: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={470} at={0} style={lift}><LoopArrow size={310} /></Put>
      <Put x={760} y={470} at={say('more than that')} style={lift}><LoopArrow size={310} /></Put>
      <Put x={1190} y={470} at={say('how many trips', -0.4)}><LoopArrow size={310} ghost /></Put>
      <Put x={1190} y={470} at={say('how many trips')}><Question size={90} /></Put>
      <Put x={1620} y={480} at={say('because the model')} style={lift}><ModelHead size={280} /></Put>
      <Strip x={760} y={790} size={60} tone="cream" tilt={-1} at={say('how many trips')}>how many trips?</Strip>
      <Strip x={1610} y={790} size={56} tone="red" tilt={1} at={say('decides as it')}>it decides</Strip>
    </>
  );
};

const TheLoop: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={450} at={0} style={lift}><ModelHead size={320} /></Put>
      <Put x={1560} y={450} at={0} style={lift}><CodeLaptop size={430} /></Put>
      <Put x={960} y={450} at={say('repeats the round')} style={lift}><LoopArrow size={520} spin={1.6} /></Put>
      <Strip x={960} y={880} size={84} tone="red" tilt={-1} at={say('That repetition', 0.3)}>the agent loop</Strip>
    </>
  );
};

const Send: FC = () => {
  const say = useSay();
  return (
    <>
      <Kicker y={130} size={40}>Step 1</Kicker>
      <Put x={340} y={500} at={0} style={lift}><CodeLaptop size={420} /></Put>
      <Put x={800} y={480} at={say('the whole conversation', -0.2)} tilt={-2} style={lift}><Notebook size={270} label="Chat" /></Put>
      <Put x={1150} y={480} at={say('along with')} tilt={2} style={lift}><StepCard name="tools" w={290} h={360} size={54} colour={P.red}><Wrench size={95} colour={P.red} /></StepCard></Put>
      <Put x={1610} y={480} at={5} style={lift}><ModelHead size={300} /></Put>
      <Thread from={[575, 480]} to={[640, 480]} bend={0} tone="cream" width={10} at={say('sends the model')} />
      <Thread from={[1320, 480]} to={[1435, 480]} bend={0} tone="cream" width={10} arrow at={say('of the tools')} />
      <Note x={800} y={780} size={46} at={say('the whole conversation')}>the conversation</Note>
      <Note x={1220} y={780} size={46} at={say('definitions')}>definitions</Note>
    </>
  );
};

const Reply: FC = () => {
  const say = useSay();
  const add = say('your code adds', 0.2);
  return (
    <>
      <Put x={560} y={540} at={0} style={lift}><NotebookPage w={800} h={800} /></Put>
      <Put x={590} y={260} at={0}><Entry w={620}>Two lattes and a scone</Entry></Put>
      <Put x={1560} y={300} at={0} style={lift}><ModelHead size={280} /></Put>
      <Put x={1230} y={520} at={say('The model replies', 0.3)} moveAt={add} to={[590, 480]} tilt={-1} style={lift}><RowCard head="Reply" w={460} colour={P.slate} rows={[{ k: 'Text' }, { k: 'Tool calls' }]} /></Put>
      <Slip x={1480} y={650} size={66} tilt={-1} at={say('no tool calls')}>no tool calls?</Slip>
      <Thread from={[1480, 720]} to={[1480, 835]} bend={0} width={10} arrow at={say('tool calls in it', 0.5)} />
      <Strip x={1480} y={910} size={76} tone="red" tilt={1} at={say('the loop is')}>stop</Strip>
    </>
  );
};

const RunAll: FC = () => {
  const say = useSay();
  const x = [420, 960, 1500];
  return (
    <>
      <Strip x={960} y={150} size={58} tone="cream" tilt={-1} at={say('a single reply')}>one reply, several calls</Strip>
      {x.map((c, i) => <Put key={c} x={c} y={420} at={i * 5} tilt={[-2, 0.5, 2][i]} style={lift}><RowCard head="Tool call" w={420} colour={P.blue} rows={[{ k: 'Name' }, { k: 'Inputs' }]} /></Put>)}
      {x.map((c, i) => <Put key={c} x={c} y={780} at={say('your code runs', i * 0.35)} tilt={12} style={lift}><Wrench size={110} /></Put>)}
      {x.map((c, i) => <Mark key={c} x={c + 140} y={780} ok size={130} at={say('your code runs', 0.4 + i * 0.35)} />)}
    </>
  );
};

const Again: FC = () => {
  const say = useSay();
  const rows: [string, string, number][] = [
    ['request', P.slate, 0], ['reply', P.blue, 0], ['results', P.green, say('The results go', 0.2)],
    ['reply', P.blue, say('adds a reply')], ['results', P.green, say('and its results')],
  ];
  return (
    <>
      <Put x={600} y={540} at={0} style={lift}><NotebookPage w={860} h={860} /></Put>
      {rows.map(([t, c, at], i) => <Put key={i} x={630} y={210 + i * 160} at={at}><Entry w={660} h={112} colour={c} size={54}>{t}</Entry></Put>)}
      <Put x={1470} y={450} at={say("it's back to")} style={lift}><LoopArrow size={440} spin={1.6} /></Put>
      <Strip x={1470} y={860} size={54} tone="red" tilt={-1} at={say('So every turn')}>every turn adds both</Strip>
    </>
  );
};

const WholeReply: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={420} at={0} tilt={-2} style={lift}>
          <FileSheet w={400} name="reply" colour={P.slate}><div style={{ padding: 40 }}>{[95, 70, 86, 60].map((l) => <div key={l} style={{ width: `${l}%`, height: 18, marginBottom: 30, background: '#8f8a7a' }} />)}</div></FileSheet>
        </Put>
        <Strip x={480} y={820} size={54} tone="cream" tilt={-1} at={say('the text of each')}>only the text?</Strip>
        <Strike x={480} y={820} w={620} at={say('But the results')} />
      </Half>
      <Half side="right" kind="paper">
        <Put x={1210} y={420} at={say('But the results')} style={lift}><RowCard head="Reply" w={400} rows={[{ k: 'Text' }, { k: 'Tool call', mark: true }]} colour={P.blue} /></Put>
        <Put x={1650} y={460} at={say('But the results', 0.2)} style={lift}><RowCard head="Result" w={320} rows={[{ k: 'Output' }]} colour={P.green} /></Put>
        <Thread from={[1480, 500]} to={[1425, 500]} bend={0} width={10} arrow at={say('point back')} />
        <Strip x={1430} y={820} size={54} tone="red" tilt={1} at={say('add the whole')}>add the whole reply</Strip>
      </Half>
    </>
  );
};

const Failed: FC = () => {
  const say = useSay();
  const failed = say('the tool failed', -0.2);
  return (
    <>
      {[300, 740].map((y, i) => <Put key={y} x={450} y={y} at={i * 5} tilt={i ? 1 : -1} style={lift}><RowCard head="Tool call" w={460} colour={P.blue} rows={[{ k: ['Check the lattes', 'Check the scone'][i] }]} /></Put>)}
      <Thread from={[700, 300]} to={[1040, 300]} bend={0.08} width={10} arrow at={say('needs its result')} />
      <Put x={1310} y={300} at={say('needs its result', 0.2)} tilt={1} style={lift}><RowCard head="Result" w={500} colour={P.green} rows={[{ k: 'Output', v: '40 latte left.' }]} /></Put>
      <Thread from={[700, 740]} to={[1040, 740]} bend={0.08} width={10} arrow at={failed} />
      <Put x={1310} y={740} at={failed + 5} tilt={-1} style={lift}><RowCard head="Result" w={500} colour={P.green} rows={[{ k: 'What went wrong', at: say('what went wrong') }]} /></Put>
      <Mark x={1660} y={740} size={130} at={failed + 8} />
      <Mark x={1660} y={300} ok size={130} at={say('needs its result', 0.5)} />
    </>
  );
};

const WaysOut: FC = () => {
  const say = useSay();
  const outs: [string, number, ReactNode][] = [
    ['final answer', say('a final answer', -0.2), <Bubble size={46} tone="green">Here you go</Bubble>],
    ['cut off', say('cut off'), <Scissors size={150} />],
    ['refused', say('so does a refusal', 0.2), <Barrier size={290} />],
  ];
  return (
    <>
      <Put x={430} y={530} at={0} style={lift}><LoopArrow size={470} spin={0.8} /></Put>
      {outs.map(([t, at, art], i) => {
        const y = 230 + i * 310;
        return (
          <div key={t}>
            <Thread from={[700, 530 + (i - 1) * 90]} to={[[890, 1010, 990][i], y]} bend={0} tone="cream" width={10} arrow at={at - 6} />
            <Slip x={1160} y={y} size={72} tilt={[-1.5, 1, -1][i]} at={at}>{t}</Slip>
            <Put x={1620} y={y} at={at + 5} style={lift}>{art}</Put>
          </div>
        );
      })}
    </>
  );
};

const Confused: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={350} y={450} at={0} style={lift}><ModelHead size={340} /></Put>
      <Put x={350} y={180} at={say('confused model')}><Question size={90} /></Put>
      {[0, 1, 2, 3].map((i) => (
        <div key={i}>
          <Put x={780 + i * 280} y={360} at={say('go on calling', i * 0.3)} tilt={i % 2 ? 2 : -2} style={lift}><StepCard name="call" w={230} h={300} size={48} colour={P.blue}><Wrench size={72} /></StepCard></Put>
          <Put x={780 + i * 280} y={670} at={say('bills you', i * 0.25)} style={lift}><Coin size={140} /></Put>
        </div>
      ))}
      <Strip x={1200} y={880} size={60} tone="red" tilt={-1} at={say('every request')}>every request costs</Strip>
    </>
  );
};

const StepLimit: FC = () => {
  const say = useSay();
  const stop = say('it stops', 0.1);
  return (
    <>
      <Put x={1370} y={360} at={0} style={lift}><LoopArrow size={440} spin={2.2} stopAt={stop} /></Put>
      <Figure x={520} y={430} to={10} at={say('After ten')} size={420} />
      <Note x={520} y={720} size={54} at={say('requests it')}>requests</Note>
      <Put x={1370} y={760} at={stop} style={lift}><Barrier size={460} /></Put>
      <Strip x={520} y={880} size={62} tone="red" tilt={-1} at={say('step limit')}>step limit</Strip>
    </>
  );
};

const Skipped: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={230} y={300} at={0} style={lift}><ModelHead size={230} /></Put>
      <Put x={700} y={620} at={0} tilt={-1.5} style={lift}><StepCard name="check stock" w={430} h={450} size={56} colour={P.blue}><Clipboard size={200} colour={P.slate} /></StepCard></Put>
      <Put x={1440} y={620} at={say('ordered the lattes', -0.2)} tilt={1.5} style={lift}><StepCard name="order" w={500} h={450} size={56} colour={P.blue}><div style={{ display: 'flex', gap: 24 }}><Cup size={200} /><Cup size={200} /></div></StepCard></Put>
      <Thread from={[370, 270]} to={[1440, 370]} bend={0.12} width={12} arrow at={say('ordered the lattes')} />
      <Mark x={700} y={560} size={260} at={say('without checking')} />
      <Strip x={700} y={930} size={52} tone="cream" tilt={-1} at={say('do that first', -0.2)}>should come first</Strip>
    </>
  );
};

const Caught: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={400} at={0} tilt={-3} style={lift}><Ticket size={280} label="scone" /></Put>
      <Thread from={[530, 400]} to={[720, 400]} bend={0} width={11} arrow at={say('tried to order')} />
      <Put x={1480} y={400} at={0} style={lift}><CodeLaptop size={480} /></Put>
      <Put x={1480} y={765} at={say("There weren't")} style={lift}><Scone size={330} gone /></Put>
      <Note x={1480} y={950} size={46} at={say('any left')}>none left</Note>
      <Put x={960} y={420} at={say('own code')} style={lift}><Barrier size={430} /></Put>
      <Stamp x={800} y={780} size={100} at={say('and refused')}>refused</Stamp>
    </>
  );
};

const Runs: FC = () => {
  const say = useSay();
  const check = say('checked both');
  const ask = say('asked the customer');
  const rows: [string, number, [string, 'red' | 'green' | 'cream', number][]][] = [
    ['Run 1', 0, [['order', 'red', 4], ['order', 'red', 9]]],
    ['Run 2', say('In two other'), [['check', 'green', check], ['check', 'green', check + 6], ['ask', 'cream', ask]]],
    ['Run 3', say('In two other', 0.2), [['check', 'green', check + 4], ['check', 'green', check + 10], ['ask', 'cream', ask + 5]]],
  ];
  return (
    <>
      {rows.map(([n, at, steps], r) => (
        <div key={n}>
          <Note x={290} y={250 + r * 290} size={62} at={at}>{n}</Note>
          {steps.map(([t, tone, when], i) => (
            <div key={i}>
              <Thread from={[[420, 910, 1330][i], 250 + r * 290]} to={[[545, 965, 1445][i], 250 + r * 290]} bend={0} tone="cream" width={8} arrow at={when - 5} />
              <Strip x={730 + i * 420} y={250 + r * 290} size={68} tone={tone} tilt={i % 2 ? 1 : -1} at={when}>{t}</Strip>
            </div>
          ))}
        </div>
      ))}
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={400} at={-1} style={lift}><LoopArrow size={390} spin={1.3} /></Put>
      <Strip x={420} y={300} size={58} tone="ink" tilt={-1} at={say('runs the tools')}>run the tools</Strip>
      <Strip x={1500} y={300} size={58} tone="ink" tilt={1} at={say('adds the results')}>add the results</Strip>
      <Strip x={1500} y={500} size={58} tone="red" tilt={-1} at={say('asks again')}>ask again</Strip>
      <Thread from={[860, 660]} to={[650, 790]} bend={0} width={10} arrow at={say("there's an answer", -0.2)} />
      <Thread from={[1060, 660]} to={[1270, 790]} bend={0} width={10} arrow at={say('hits the limit', -0.2)} />
      <Slip x={620} y={870} size={78} at={say("there's an answer")}>an answer</Slip>
      <Slip x={1300} y={870} size={78} tilt={1.5} at={say('hits the limit')}>the limit</Slip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1540} y={640} at={6} style={lift}><LoopArrow size={380} spin={0.9} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Order, push: true },
  { Scene: RoundTrip },
  { Scene: HowMany, ground: 'dark' },
  { Scene: TheLoop, ground: 'night' },
  { Scene: Send, ground: 'blueprint' },
  { Scene: Reply, still: 8 },
  { Scene: RunAll, ground: 'wood' },
  { Scene: Again },
  { Scene: WholeReply },
  { Scene: Failed, ground: 'map' },
  { Scene: WaysOut, ground: 'wood', still: 8.3 },
  { Scene: Confused, ground: 'night' },
  { Scene: StepLimit },
  { Scene: Skipped, ground: 'wood' },
  { Scene: Caught },
  { Scene: Runs, ground: 'blueprint' },
  { Scene: Answer, still: 9.6 },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 5.1',
  title: 'How does an agent ==keep going?==',
  Art: () => <Put x={1500} y={550} style={lift}><LoopArrow size={520} /></Put>,
};
