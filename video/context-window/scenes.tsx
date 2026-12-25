// AI Agents 8.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red suitcase is the motif: the context window. Blue = tool call, green = result, slate = anything else.
import type { FC } from 'react';
import {
  Bars, Barrier, Book, BrowserWindow, Bubble, CafeSet, Clock, CodeLaptop, Coin, Doc, EndCard, Half, KitchenScale, lift, LoopArrow, Mark, Missing, ModelHead,
  OpenCase, P, Put, RowCard, Scissors, Slip, Strike, Strip, Suitcase, Tablet, TerminalWindow, Thread, useSay,
  type Packed, type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1510} y={580} tilt={-3} style={lift}><Suitcase size={560} /></Put>;
const [CALL, RESULT, MSG] = [P.blue, P.leaf, P.slate];

const FiveMessages: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1520} y={420} at={0} style={lift}><ModelHead size={380} /></Put>
      {[[300, 560], [720, 600], [360, 740], [800, 780], [560, 920]].map(([x, y], i) => <Put key={i} x={x} y={y} at={say('five customer', i * 0.22)} tilt={[-2, 2, 1, -2, 1][i]}><Bubble size={52}>{`Message ${i + 1}`}</Bubble></Put>)}
      <Strip x={1520} y={730} size={62} tone="cream" tilt={-1} at={say('five customer', 0.4)}>5 messages</Strip>
      <Strip x={1520} y={870} size={62} tone="red" tilt={1} at={say('more than ten')}>10+ requests</Strip>
    </>
  );
};

const EveryTime: FC = () => {
  const say = useSay();
  const all: Packed[] = [{ text: 'instructions' }, { text: 'message' }, { text: 'tool call', colour: CALL }, { text: 'result', colour: RESULT }, { text: 'tool call', colour: CALL }, { text: 'result', colour: RESULT }];
  const starts = [0, say('carried everything'), say('so the model')];
  return (
    <>
      {[2, 4, 6].map((n, i) => (
        <div key={n}>
          <Put x={170 + i * 400} y={170} anchor="corner" at={starts[i]} style={lift} tilt={0}><Bars w={360} h={88} size={42} items={all.slice(0, n)} /></Put>
          <Strip x={350 + i * 400} y={860} size={48} tone="cream" tilt={i % 2 ? 1 : -1} at={starts[i] + 4}>{`request ${i + 1}`}</Strip>
        </div>
      ))}
      <Put x={1610} y={450} at={say('the model read')} style={lift}><ModelHead size={280} /></Put>
      <Strip x={1610} y={720} size={48} tone="red" tilt={-1} at={say('from the top')}>from the top</Strip>
    </>
  );
};

const AllDay: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={680} y={510} at={0} tilt={-1.5} style={lift}><Tablet w={1000} h={680}><Bubble size={48}>Two lattes, please.</Bubble><div style={{ height: 22 }} /><Bubble size={48} side="right" tone="blue">Anything else?</Bubble><div style={{ height: 22 }} /><Bubble size={48}>One croissant.</Bubble></Tablet></Put>
      <Strip x={680} y={930} size={56} tone="cream" tilt={-1} at={say('a tablet at')}>at the counter</Strip>
      <Put x={1520} y={380} at={say('open all day', -0.2)} style={lift}><Clock size={380} spin={8} /></Put>
      <Strip x={1520} y={660} size={62} tone="ink" tilt={-1} at={say('open all day')}>all day</Strip>
      <Strip x={1500} y={830} size={72} tone="red" tilt={1} at={say("won't fit")}>won't fit</Strip>
    </>
  );
};

const TheWindow: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={560} at={0} style={lift}><OpenCase w={620} h={640} /></Put>
      <Slip x={1330} y={250} size={92} at={say('context window')}>context window</Slip>
      <Strip x={1330} y={440} size={58} tone="red" tilt={1} at={say('the most a model')}>the most in one request</Strip>
      {['Two', 'lat', 'tes', ', ', 'please', '.'].map((t, i) => <Put key={i} x={[985, 1140, 1285, 1405, 1560, 1715][i]} y={700} at={say('the pieces text', -0.2 + i * 0.12)} tilt={[-2, 2, -1, 2, -2, 2][i]} style={lift}><div style={{ background: P.cream, color: P.ink, fontFamily: '"JetBrains Mono"', fontWeight: 700, fontSize: 58, padding: '12px 18px', whiteSpace: 'pre' }}>{t}</div></Put>)}
      <Strip x={1330} y={870} size={58} tone="cream" tilt={-1} at={say('counted in tokens')}>tokens</Strip>
    </>
  );
};

const ShortTerm: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={530} at={0} style={lift}><ModelHead size={400} /></Put>
      <Put x={390} y={590} at={say("what's in there", -0.4)} tilt={-2} style={lift}><Suitcase size={470} /></Put>
      <Strip x={390} y={880} size={56} tone="red" tilt={-1} at={say("what's in there")}>what's in here</Strip>
      <Put x={1530} y={580} at={say('plus whatever')} tilt={3} style={lift}><Book size={300} colour={P.blue} title="Training" /></Put>
      <Strip x={1530} y={880} size={56} tone="ink" tilt={1} at={say('it learned')}>what it learned</Strip>
      <Strip x={960} y={180} size={62} tone="ink" tilt={-1} at={say('short-term')}>short-term memory</Strip>
    </>
  );
};

const Case: FC<{ items: Packed[] }> = ({ items }) => <Put x={560} y={560} style={lift}><OpenCase w={760} h={800}><Bars up w={660} h={82} gap={8} size={46} items={items} /></OpenCase></Put>;

const SameSize: FC = () => {
  const say = useSay();
  return (
    <>
      <Case items={[{ text: 'instructions', at: say('your instructions') }, { text: 'tool definitions', at: say('tool definitions') }]} />
      <Put x={1420} y={400} at={say('your instructions', 0.2)} tilt={2} style={lift}><RowCard head="instructions" w={560} rows={[{ k: 'who you are' }, { k: 'what to do' }]} /></Put>
      <Strip x={1420} y={760} size={64} tone="red" tilt={-1} at={say("don't normally")}>don't grow</Strip>
    </>
  );
};

const Grows: FC = () => {
  const say = useSay();
  return (
    <>
      <Case items={[{ text: 'instructions' }, { text: 'tool definitions' }, { text: 'message', at: say('Each message') }, { text: 'tool call', colour: CALL, at: say('each tool call') }, { text: 'result', colour: RESULT, at: say('its result') }, { text: 'reasoning', colour: P.marker, at: say('reasoning') }]} />
      <Strip x={1420} y={370} size={64} tone="cream" tilt={-1} at={say('Each message')}>every message</Strip>
      <Strip x={1420} y={530} size={64} tone="cream" tilt={1} at={say('each tool call')}>every step</Strip>
      <Strip x={1420} y={730} size={76} tone="red" tilt={-1} at={say('sometimes the')}>it all adds up</Strip>
    </>
  );
};

const ReplyToo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1300} y={560} at={0} style={lift}><OpenCase w={760} h={800}><Bars up w={660} h={82} gap={8} size={46} items={[{ text: 'instructions' }, { text: 'tool definitions' }, { text: 'message' }, { text: 'tool call', colour: CALL }, { text: 'result', colour: RESULT }, { text: 'the reply', colour: P.red, h: 130, at: say('the reply counts') }]} /></OpenCase></Put>
      <Strip x={470} y={330} size={64} tone="cream" tilt={-1} at={say('leave some room')}>leave room</Strip>
      <Thread from={[750, 330]} to={[960, 330]} bend={0.1} tone="cream" width={12} arrow at={say('leave some room', 0.2)} />
      <Strip x={470} y={620} size={64} tone="red" tilt={1} at={say('model writes')}>what it writes</Strip>
      <Strip x={490} y={770} size={56} tone="cream" tilt={-1} at={say('what it reads')}>+ what it reads</Strip>
    </>
  );
};

const Measured: FC = () => {
  const say = useSay();
  const at = [say('The first request'), say('seven hundred', 0.9), say('seven hundred', 1.4), say('By the fourth')];
  return (
    <>
      {[707, 961, 1133, 1293].map((n, i) => {
        const h = n * 0.5;
        return (
          <div key={n}>
            <Put x={390 + i * 380} y={860 - h / 2} at={i * 5} outAt={at[i] + 6} enter="fade"><Missing w={250} h={h} size={64} colour={P.slate}>?</Missing></Put>
            <Put x={390 + i * 380} y={860 - h / 2} at={at[i]} style={lift}><div style={{ width: 250, height: h, background: i === 3 ? P.red : P.slate }} /></Put>
            <Strip x={390 + i * 380} y={860 - h - 50} size={60} tone={i === 3 ? 'red' : 'cream'} at={at[i] + 5}>{n.toLocaleString('en-US')}</Strip>
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: 200, top: 860, width: 1520, height: 8, background: P.ink }} />
      <Strip x={960} y={940} size={50} tone="ink" at={0}>tokens read, requests 1 to 4</Strip>
    </>
  );
};

const AddsPair: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={500} at={0} style={lift}><LoopArrow size={500} spin={2} /></Put>
      <Put x={480} y={500} at={4} tilt={0}><Bubble size={44}>1 message</Bubble></Put>
      <Thread from={[800, 480]} to={[1080, 480]} bend={0.1} tone="cream" width={12} arrow at={say('Each step adds')} />
      <Put x={1140} y={170} anchor="corner" at={3} style={lift}><Bars w={560} h={88} size={46} items={[{ text: 'instructions' }, { text: 'message' }, { text: 'tool call', colour: CALL, at: say('adds a tool call') }, { text: 'result', colour: RESULT, at: say('its result') }, { text: 'tool call', colour: CALL, at: say('the next request') }, { text: 'result', colour: RESULT, at: say('the next request', 0.3) }]} /></Put>
      <Strip x={1420} y={860} size={62} tone="red" tilt={-1} at={say('more to read')}>more to read</Strip>
    </>
  );
};

const WebPages: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1400} y={530} at={0} tilt={1} style={lift}><div style={{ width: 640, height: 860, background: P.cream, borderTop: `60px solid ${P.slate}`, boxSizing: 'border-box', padding: 34 }}>{Array.from({ length: 19 }, (_, i) => <div key={i} style={{ height: i % 6 ? 14 : 30, width: `${[60, 94, 88, 96, 80, 90][i % 6]}%`, background: i % 6 ? '#a9a390' : P.slate, marginBottom: 20 }} />)}</div></Put>
      <Put x={500} y={690} at={say('longer than')} tilt={-1} style={lift}><Bars w={380} h={44} size={28} gap={5} items={[{ text: 'message' }, { text: 'tool call', colour: CALL }, { text: 'result', colour: RESULT }, { text: 'reply' }]} /></Put>
      <Strip x={500} y={870} size={54} tone="ink" tilt={-1} at={say('that whole', -0.1)}>the café chat</Strip>
      <Strip x={500} y={330} size={66} tone="red" tilt={1} at={say('one page can')}>one web page</Strip>
      <Thread from={[790, 330]} to={[1050, 380]} bend={0.1} width={12} arrow at={say('one page can', 0.2)} />
    </>
  );
};

const TooLong: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={480} at={0} tilt={-2} style={lift}><Suitcase size={540} /></Put>
      <Put x={960} y={560} at={say('turns the request')} style={lift}><Barrier size={420} /></Put>
      <Put x={1500} y={440} at={say('with an error')} tilt={1} style={lift}><TerminalWindow w={600} h={330} title="error" size={50}><span style={{ color: '#ff9a8c' }}>{'prompt is\ntoo long'}</span></TerminalWindow></Put>
      <Strip x={420} y={830} size={60} tone="cream" tilt={-1} at={say("too much")}>too much</Strip>
      <Strip x={1500} y={760} size={60} tone="red" tilt={1} at={say('too long')}>turned away</Strip>
    </>
  );
};

const CutOff: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={660} y={400} at={0} tilt={-1} style={lift}><div style={{ width: 860, height: 380, background: P.cream, boxSizing: 'border-box', padding: '50px 56px', fontFamily: '"Special Elite"', fontSize: 58, lineHeight: 1.4, color: P.ink }}>That's two lattes and one croissant. Your total comes to</div></Put>
      <Put x={660} y={690} at={say('stops partway')}><div style={{ width: 860, height: 150, boxSizing: 'border-box', border: `7px dashed ${P.stone}`, borderTop: 'none' }} /></Put>
      <Put x={1230} y={590} at={say('stops partway')} tilt={-90} style={lift}><Scissors size={230} colour={P.slate} /></Put>
      <Strip x={660} y={700} size={58} tone="ink" tilt={-1} at={say('stops partway', 0.3)}>no room left</Strip>
      <Strip x={1500} y={210} size={58} tone="ink" tilt={-1} at={say('the request fits')}>request fits</Strip>
      <Strip x={1500} y={360} size={58} tone="red" tilt={1} at={say('check its')}>check the status</Strip>
    </>
  );
};

const Quiet: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={520} at={0} style={lift}><CodeLaptop size={760} /></Put>
      <Strip x={520} y={870} size={58} tone="cream" tilt={-1} at={say('your own computer')}>your own computer</Strip>
      <Put x={1200} y={200} anchor="corner" at={3} style={lift}><Bars w={480} h={92} size={46} items={[{ text: 'instructions', outAt: say('instructions included') }, { text: 'message', outAt: say('the start of') }, { text: 'tool call', colour: CALL }, { text: 'result', colour: RESULT }, { text: 'message' }]} /></Put>
      <Put x={1440} y={298} at={say('instructions included', 0.3)} enter="fade"><Missing w={480} h={192} size={50}>gone</Missing></Put>
      <Strip x={1440} y={830} size={64} tone="red" tilt={1} at={say("won't see")}>no error</Strip>
    </>
  );
};

const BigWindow: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={480} at={0} tilt={-2} style={lift}><Suitcase size={700} /></Put>
        <Strip x={480} y={880} size={62} tone="cream" tilt={0} at={say('stop worrying')}>no need to worry</Strip>
        <Strike x={480} y={880} w={760} at={say('But long', 0.1)} />
      </Half>
      <Half side="right" kind="paper">
        {[0, 1, 2, 3].map((i) => <Put key={i} x={1180 + i * 170} y={400 + (i % 2) * 30} at={say('long documents', i * 0.18)} tilt={[-4, 3, -2, 4][i]} style={lift}><Doc size={240} /></Put>)}
        {[0, 1, 2, 3].map((i) => <Put key={i} x={1180 + i * 170} y={690} at={say('you pay', i * 0.2)} style={lift}><Coin size={140} /></Put>)}
        <Strip x={1440} y={880} size={62} tone="red" tilt={-1} at={say('each time')}>you pay each time</Strip>
      </Half>
    </>
  );
};

const Count: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={440} at={0} tilt={-1.5} style={lift}><RowCard head="reply" w={620} rows={[{ k: 'answer' }, { k: 'tokens read', v: '1,293', at: say('tells you how'), mark: true }]} /></Put>
      <Strip x={500} y={800} size={60} tone="cream" tilt={-1} at={say('tells you how')}>after the request</Strip>
      <Put x={1410} y={440} at={say('hosted providers')} style={lift}><KitchenScale size={480} load={0.5} /></Put>
      <Strip x={1410} y={800} size={60} tone="red" tilt={1} at={say('before you send')}>before you send</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={600} y={560} at={0} style={lift}><OpenCase w={760} h={800}><Bars up w={660} h={92} gap={8} size={46} items={[{ text: 'instructions', at: 6 }, { text: 'tools', at: 12 }, { text: 'messages', at: 18 }, { text: 'calls + results', colour: CALL, at: say('Whatever fits') }, { text: 'the reply', colour: P.red, at: say('the reply included') }]} /></OpenCase></Put>
      <Put x={1430} y={440} at={say('And an agent')} style={lift}><LoopArrow size={430} spin={2} /></Put>
      <Strip x={1430} y={770} size={60} tone="red" tilt={-1} at={say('with every step')}>more every step</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1530} y={690} at={6} tilt={-3} style={lift}><Suitcase size={420} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif, still: 6.0 },
  { Scene: FiveMessages, push: true, still: 9.2 },
  { Scene: EveryTime, ground: 'wood', still: 8.0 },
  { Scene: AllDay, still: 10.4 },
  { Scene: TheWindow, ground: 'night', still: 9.6 },
  { Scene: ShortTerm, still: 7.5 },
  { Scene: SameSize, ground: 'blueprint', still: 8.7 },
  { Scene: Grows, ground: 'blueprint', still: 9.2 },
  { Scene: ReplyToo, ground: 'wood', still: 8.1 },
  { Scene: Measured, still: 11.4 },
  { Scene: AddsPair, ground: 'night', still: 8.6 },
  { Scene: WebPages, ground: 'map', still: 8.0 },
  { Scene: TooLong, ground: 'dark', still: 8.7 },
  { Scene: CutOff, still: 8.6 },
  { Scene: Quiet, ground: 'wood', still: 9.8 },
  { Scene: BigWindow, still: 9.0 },
  { Scene: Count, ground: 'blueprint', still: 9.4 },
  { Scene: Answer, still: 11.0 },
  { Scene: Next, ground: 'night', still: 6.0 },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 8.1',
  title: 'How much can a model ==read at once?==',
  Art: () => <Motif />,
};
