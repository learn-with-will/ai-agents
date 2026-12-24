// AI Agents 2.6, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red adapter plug sits between your code and one provider, and is the motif.
import type { FC } from 'react';
import {
  Barrier, Bubble, CafeSet, Carry, CodeLaptop, EndCard, Envelope, FACE, FileSheet, Half, lift, Lock, Mark, ModelHead, Note, P, Put, Scissors, Slip,
  StepCard, Strip, Tag, TerminalWindow, Thread, useSay, useScene, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

/** The motif: an adapter plug. Prongs on the left fit your code's socket, holes on the right take a provider. */
const Plug: FC<{ size: number; colour?: string; extra?: boolean }> = ({ size, colour = P.red, extra }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 300 216" style={{ display: 'block', overflow: 'visible' }}>
    {[70, 128].map((y) => <rect key={y} x="0" y={y} width="84" height="20" rx="6" fill={P.steel} />)}
    {extra && [[110, -52, 0], [160, -64, 0], [210, -52, 0], [110, 196, 0], [160, 208, 0], [210, 196, 0]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="20" height="72" rx="6" fill={P.steel} />)}
    {extra && [[262, 40], [262, 156]].map(([x, y]) => <rect key={y} x={x} y={y} width="84" height="20" rx="6" fill={P.steel} />)}
    <rect x="66" y="42" width="36" height="132" rx="10" fill="#8a1f25" style={{ fill: colour === P.red ? '#8a1f25' : P.ink }} />
    <rect x="90" y="8" width="200" height="200" rx="34" fill={colour} />
    <path d="M190 8h66q34 0 34 34v132q0 34-34 34h-66z" fill="rgba(0,0,0,.1)" />
    <circle cx="190" cy="108" r="66" fill={P.cream} />
    <circle cx="166" cy="108" r="13" fill={P.ink} /><circle cx="214" cy="108" r="13" fill={P.ink} />
  </svg>
);
/** The provider's own items, kept shut. */
const Sealed: FC<{ size: number; colour?: string }> = ({ size, colour = P.brown }) => (
  <svg width={size} height={size * 0.8} viewBox="0 0 250 200" style={{ display: 'block' }}>
    <rect width="250" height="200" rx="8" fill={colour} /><rect width="250" height="52" rx="8" fill="rgba(0,0,0,.22)" />
    <rect x="96" y="0" width="58" height="200" fill={P.manila} />
    <rect x="58" y="84" width="134" height="66" fill={P.cream} /><text x="125" y="131" textAnchor="middle" fontFamily='"JetBrains Mono"' fontWeight="700" fontSize="44" fill={P.ink}>raw</text>
  </svg>
);
const Socket: FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: 'block' }}>
    <rect width="200" height="200" rx="26" fill={P.cream} /><rect x="12" y="12" width="176" height="176" rx="18" fill="none" stroke="#cfc8b4" strokeWidth="5" />
    <circle cx="100" cy="100" r="62" fill="#ddd6c2" /><rect x="66" y="82" width="16" height="36" rx="5" fill={P.ink} /><rect x="118" y="82" width="16" height="36" rx="5" fill={P.ink} />
  </svg>
);
const Lines: FC<{ c?: string; w?: number }> = ({ c = '#8f8a7a', w = 200 }) => <div>{[1, 0.75, 0.88].map((l) => <div key={l} style={{ width: w * l, height: 13, background: c, margin: '15px 0' }} />)}</div>;
const Thinking = <svg width={150} height={150} viewBox="0 0 100 100"><path d="M50 8c30 0 40 18 40 36S74 82 50 82 18 66 18 48s14-24 30-24 24 10 24 22-8 18-20 18-14-6-14-14" fill="none" stroke={P.slate} strokeWidth="8" strokeLinecap="round" /></svg>;
const NAMES = ['Gemini', 'Ollama', 'OpenAI', 'Claude'];
const HEADS = [P.blue, P.green, P.slate];

const Motif: FC = () => <Put x={1500} y={600} tilt={-6} style={lift}><Plug size={540} /></Put>;

const FourTimes: FC = () => {
  const say = useSay();
  return (
    <>
      {NAMES.map((n, i) => (
        <div key={n}>
          <Slip x={300 + i * 440} y={200} size={66} tilt={i % 2 ? 1.5 : -1.5} at={i * 5}>{n}</Slip>
          <Put x={300 + i * 440} y={470} at={say('four times,', i * 0.2)} tilt={i % 2 ? -1 : 1} style={lift}><FileSheet w={250} name="chat.py" /></Put>
          {Array.from({ length: 6 }, (_, k) => <Put key={k} x={300 + i * 440 + (k % 2) * 10} y={900 - k * 38} at={say('far more code', i * 0.12 + k * 0.07)}><div style={{ width: 290, height: 32, background: k % 2 ? P.cream : '#ddd6c2', borderLeft: `14px solid ${P.red}`, boxShadow: '0 4px 7px rgba(0,0,0,.45)' }} /></Put>)}
        </div>
      ))}
    </>
  );
};

const BetterModel: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1330} y={780} at={0} style={lift}><CodeLaptop size={360} /></Put>
      <Put x={1470} y={340} at={say('cheaper model', -0.3)} style={lift}><ModelHead size={310} colour={P.marker} /></Put>
      <Put x={1690} y={190} at={say('comes out')} tilt={8} style={lift}><Tag size={220} text="new" /></Put>
      <Strip x={1590} y={960} size={50} tone="red" tilt={-1.5} at={say('to rewrite')}>rewrite it all?</Strip>
    </>
  );
};

const OneInterface: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={490} at={0} style={lift}><CodeLaptop size={420} /></Put>
      <Put x={930} y={470} at={say('one small interface')} style={lift}><Socket size={330} /></Put>
      <Strip x={930} y={730} size={52} tone="red" tilt={-1} at={say('one small interface', 0.3)}>one interface</Strip>
      <Thread from={[570, 450]} to={[740, 450]} bend={0.1} tone="cream" width={9} arrow at={say('asks it for')} />
      {NAMES.map((n, i) => <Slip key={n} x={1540} y={200 + i * 205} size={76} tilt={i % 2 ? 1 : -1} at={say('behind', i * 0.12)}>{n}</Slip>)}
      <Note x={470} y={880} size={40} at={say('need to know')}>who answers? doesn’t matter</Note>
    </>
  );
};

const Translates: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={470} at={0} style={lift}><Plug size={520} /></Put>
      <Slip x={360} y={470} size={82} tilt={-2} at={say("program's own")}>your terms</Slip>
      <Slip x={1550} y={470} size={82} tilt={2} at={say('one provider')}>their terms</Slip>
      <Thread from={[420, 340]} to={[1500, 340]} bend={0.12} width={9} arrow at={say('translates')} dur={24} />
      <Thread from={[1500, 620]} to={[420, 620]} bend={0.12} width={9} arrow at={say('translates', 0.7)} dur={24} />
      <Strip x={960} y={890} size={60} tone="red" tilt={-1} at={say('translates')}>an adapter translates</Strip>
    </>
  );
};

const ThereAndBack: FC = () => {
  const say = useSay();
  const [turn, send, back] = [say("provider's format"), say('it sends'), say('turns the answer')];
  return (
    <>
      <Put x={310} y={520} at={0} style={lift}><CodeLaptop size={380} /></Put>
      <Put x={960} y={520} at={0} style={lift}><Plug size={360} /></Put>
      <Put x={1610} y={510} at={0} style={lift}><ModelHead size={280} /></Put>
      <Carry from={[400, 260]} to={[860, 260]} at={say('your messages')} dur={26} bend={0}><Envelope size={190} /></Carry>
      <Carry from={[1060, 260]} to={[1540, 260]} at={turn} dur={Math.max(20, send - turn + 14)} bend={0} keep><Envelope size={190} colour={P.marker} /></Carry>
      <Carry from={[1540, 800]} to={[1060, 800]} at={back - 8} dur={22} bend={0}><Envelope size={190} colour={P.marker} /></Carry>
      <Carry from={[860, 800]} to={[400, 800]} at={back + 16} dur={24} bend={0} keep><Envelope size={190} /></Carry>
      <Note x={620} y={362} size={42} at={say('your messages')}>your format</Note>
      <Note x={1325} y={362} size={42} at={turn}>their format</Note>
      <Strip x={960} y={950} size={48} tone="cream" tilt={-1} at={say('a reply your')}>a reply you understand</Strip>
    </>
  );
};

const OneWord: FC = () => {
  const say = useSay();
  return (
    <>
      <Slip x={400} y={310} size={78} tilt={-2} at={say('completed')}>completed</Slip>
      <Slip x={400} y={740} size={78} tilt={2} at={say('end turn')}>end_turn</Slip>
      <Put x={1020} y={520} at={0} style={lift}><Plug size={430} /></Put>
      <Thread from={[640, 330]} to={[790, 460]} bend={0.1} tone="cream" width={9} arrow at={say('completed', 0.3)} />
      <Thread from={[620, 720]} to={[790, 580]} bend={-0.1} tone="cream" width={9} arrow at={say('end turn', 0.3)} />
      <Thread from={[1260, 520]} to={[1335, 520]} bend={0} tone="cream" width={9} arrow at={say('after the adapter')} />
      <Slip x={1590} y={520} size={96} tilt={-1.5} tone="red" at={say('the word answer')}>answer</Slip>
      <Note x={1560} y={680} size={40} at={say('only ever sees')}>all your program sees</Note>
    </>
  );
};

const SameReply: FC = () => {
  const say = useSay();
  const rows: [string, string, number][] = [['text', 'Two lattes, coming up.', say('the text')], ['tool calls', 'place the order', say('any tool calls')], ['stop', 'answer', say('the reason')], ['tokens', 'in and out', say('the tokens')]];
  return (
    <Put x={960} y={520} at={0} tilt={-0.6} style={lift}>
      <div style={{ width: 1300, height: 820, background: P.cream, borderTop: `26px solid ${P.red}`, boxSizing: 'border-box', padding: '34px 70px' }}>
        <div style={{ fontFamily: FACE.serif, fontWeight: 900, fontSize: 92, lineHeight: 1.1, color: P.ink }}>Reply</div>
        {rows.map(([k, v, at]) => <Row key={k} k={k} v={v} at={at} />)}
      </div>
    </Put>
  );
};
const Row: FC<{ k: string; v: string; at: number }> = ({ k, v, at }) => {
  const { frame } = useScene();
  return (
    <div style={{ display: 'flex', alignItems: 'center', height: 138, borderTop: '4px solid #cfc8b4', marginTop: k === 'text' ? 18 : 0, opacity: Math.max(0, Math.min(1, (frame - at) / 7)) }}>
      <div style={{ width: 400, fontFamily: FACE.sans, fontWeight: 800, fontSize: 56, color: P.redInk }}>{k}</div>
      <div style={{ fontFamily: FACE.type, fontSize: 54, color: P.ink }}>{v}</div>
    </div>
  );
};

const SealedBox: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={500} at={0} style={lift}><CodeLaptop size={420} /></Put>
      <Put x={1580} y={490} at={0} style={lift}><ModelHead size={320} /></Put>
      <Put x={960} y={460} at={say("provider's own")} style={lift}><Sealed size={400} /></Put>
      <Put x={1130} y={600} at={say('never looks')} style={lift}><Lock size={130} /></Put>
      <Strip x={960} y={760} size={50} tone="red" tilt={-1} at={say('never looks')}>never opened</Strip>
      <Thread from={[1560, 260]} to={[380, 300]} bend={-0.12} tone="cream" width={8} arrow at={say('exactly as')} dur={22} />
      <Thread from={[380, 750]} to={[1560, 780]} bend={-0.17} width={8} arrow at={say('hands them back')} dur={22} />
    </>
  );
};

const WhySealed: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={500} at={0} tilt={-2} style={lift}><Sealed size={480} /></Put>
      <Thread from={[700, 480]} to={[850, 480]} bend={0.1} width={9} arrow at={say('reasoning items', -0.3)} />
      <Put x={1070} y={470} at={say('reasoning items')} tilt={-1} style={lift}><StepCard name="reasoning" w={360} h={380} size={50}>{Thinking}</StepCard></Put>
      <Put x={1570} y={420} at={say("don't throw")} style={lift}><Scissors size={200} /></Put>
      <Mark x={1570} y={440} size={300} at={say("don't throw", 0.4)} />
      <Strip x={1070} y={800} size={56} tone="green" tilt={-1} at={say('returned unchanged')}>back, unchanged</Strip>
    </>
  );
};

const ThreePlugs: FC = () => {
  const say = useSay();
  const x = [360, 960, 1560];
  return (
    <>
      {x.map((v, i) => <Put key={v} x={v} y={360} at={say('three adapters', i * 0.2)} tilt={-2} style={lift}><Plug size={320} /></Put>)}
      <Slip x={360} y={720} size={76} tilt={-1.5} at={0}>Gemini</Slip>
      <Slip x={1560} y={720} size={76} tilt={1.5} at={4}>Claude</Slip>
      <Slip x={780} y={720} size={76} tilt={1} at={8}>OpenAI</Slip>
      <Slip x={1160} y={720} size={76} tilt={-1} at={12}>Ollama</Slip>
      <Thread from={[360, 640]} to={[370, 500]} bend={0} width={8} arrow at={say('three adapters', 0.5)} />
      <Thread from={[1560, 640]} to={[1560, 500]} bend={0} width={8} arrow at={say('three adapters', 0.5)} />
      <Thread from={[790, 640]} to={[910, 500]} bend={0} width={8} arrow at={say('three adapters', 0.5)} />
      <Thread from={[1150, 640]} to={[1030, 500]} bend={0} width={8} arrow at={say('because Ollama')} />
      <Strip x={1160} y={880} size={44} tone="red" tilt={1} at={say('different address')}>its own address</Strip>
    </>
  );
};

const OneSetting: FC = () => {
  const say = useSay();
  const { frame } = useScene();
  const flip = say('Change its value', 0.4);
  const second = frame >= flip;
  return (
    <>
      <Put x={600} y={370} at={0} tilt={-1} style={lift}><TerminalWindow w={900} h={330} title="one setting" size={64}>{'\nCAFE_MODEL='}<span style={{ background: second ? P.red : P.green }}>{second ? 'claude' : 'ollama'}</span></TerminalWindow></Put>
      <Slip x={1550} y={270} size={90} tilt={-2} at={say('the model')}>Ollama</Slip>
      <Slip x={1550} y={700} size={90} tilt={2} at={say('the model', 0.2)}>Claude</Slip>
      <Thread from={[1080, 350]} to={[1340, 280]} bend={0.1} tone="cream" width={10} arrow at={say('the adapter and')} outAt={flip} />
      <Thread from={[1080, 420]} to={[1340, 680]} bend={-0.12} width={10} arrow at={say('run the same')} />
      <Strip x={600} y={780} size={56} tone="cream" tilt={-1} at={say('run the same')}>same program</Strip>
      <Mark x={1550} y={890} ok size={140} at={say('provider answers')} />
    </>
  );
};

const Common: FC = () => {
  const say = useSay();
  const c: [number, number, string, string][] = [[720, 400, 'rgba(63,111,143,.62)', 'Gemini'], [1130, 400, 'rgba(79,107,53,.6)', 'OpenAI'], [925, 690, 'rgba(232,187,82,.68)', 'Claude']];
  return (
    <>
      {c.map(([x, y, col, n], i) => <Put key={n} x={x} y={y} at={i * 6} enter="fade"><div style={{ width: 560, height: 560, borderRadius: '50%', background: col }} /></Put>)}
      <Slip x={600} y={300} size={54} tilt={-2} at={5}>Gemini</Slip><Slip x={1250} y={300} size={54} tilt={2} at={10}>OpenAI</Slip><Slip x={925} y={880} size={54} tilt={-1} at={15}>Claude</Slip>
      <Strip x={925} y={500} size={44} tone="red" tilt={-1} at={say('in common')}>the interface</Strip>
      <Put x={1310} y={490} at={say('some of them')} tilt={14} style={lift}><Wrench size={90} colour={P.cream} /></Put>
      <Mark x={1520} y={490} size={130} at={say("won't fit")} />
      <Note x={1620} y={670} w={330} size={42} at={say("won't fit")}>web search: only some have it</Note>
    </>
  );
};

const TooMany: FC = () => {
  const say = useSay();
  const swap = say("every provider's");
  return (
    <>
      {[[330, 280, 'Gemini’s options'], [330, 760, 'Ollama’s options'], [1590, 280, 'OpenAI’s options'], [1590, 760, 'Claude’s options']].map(([x, y, t], i) => <Slip key={t} x={x as number} y={y as number} size={50} tilt={i % 2 ? 2 : -2} at={say("every provider's", i * 0.2)}>{t}</Slip>)}
      <Put x={960} y={490} at={0} outAt={swap} style={lift}><Plug size={440} /></Put>
      <Put x={960} y={490} at={swap} enter="fade" style={lift}><Plug size={440} extra /></Put>
      <Strip x={960} y={910} size={64} tone="red" tilt={-1.5} at={say('harder to use')}>harder to use</Strip>
    </>
  );
};

const TestAgain: FC = () => {
  const say = useSay();
  const sheet = <StepCard name="instructions" w={400} h={280} size={44} colour={P.marker}><Lines w={260} /></StepCard>;
  return (
    <>
      <Half side="left" kind="paper">
        <Put x={480} y={280} at={say('The same')} tilt={-1.5} style={lift}>{sheet}</Put>
        <Put x={380} y={680} at={0} style={lift}><ModelHead size={280} /></Put>
        <Mark x={680} y={690} ok size={190} at={say('work well')} />
      </Half>
      <Half side="right" kind="dark">
        <Put x={1440} y={280} at={say('The same', 0.2)} tilt={1.5} style={lift}>{sheet}</Put>
        <Put x={1340} y={680} at={0} style={lift}><ModelHead size={280} colour={P.green} /></Put>
        <Mark x={1640} y={690} size={190} at={say('badly on')} />
      </Half>
      <Strip x={960} y={940} size={60} tone="red" tilt={-1} at={say('test again')}>test again</Strip>
    </>
  );
};

const NotHalfway: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={270} at={0}><Bubble size={44} w={330}><Lines w={230} /></Bubble></Put>
      <Put x={640} y={430} at={5}><Bubble size={44} w={330} tone="blue" side="right"><Lines w={230} c={P.cream} /></Bubble></Put>
      <Put x={330} y={760} at={say('those sealed')} tilt={-2} style={lift}><Sealed size={330} /></Put>
      <Thread from={[530, 760]} to={[860, 740]} bend={0.08} tone="cream" width={9} arrow at={say('sealed items')} />
      <Put x={1080} y={660} at={say('halfway')} style={lift}><Barrier size={420} /></Put>
      <Put x={1580} y={520} at={0} style={lift}><ModelHead size={310} colour={P.green} /></Put>
      <Note x={1580} y={770} size={46} at={6}>another provider</Note>
      <Strip x={960} y={930} size={48} tone="red" tilt={-1} at={say('belong to')}>belongs to the first one</Strip>
    </>
  );
};

const OurOwn: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={440} at={0} style={lift}><CodeLaptop size={380} /></Put>
      <Put x={670} y={450} at={0} style={lift}><Plug size={260} /></Put>
      <Strip x={490} y={720} size={52} tone="red" tilt={-1} at={say('our own code')}>our own code</Strip>
      {Array.from({ length: 9 }, (_, i) => <Put key={i} x={1190 + (i % 3) * 235} y={270 + Math.floor(i / 3) * 190} at={say('packages', i * 0.1)} tilt={(i % 3) * 3 - 3} style={lift}><Plug size={190} colour={[P.blue, P.green, P.slate][i % 3]} /></Put>)}
      <Strip x={1425} y={830} size={48} tilt={1} at={say('many more')}>ready-made packages</Strip>
      <Note x={1425} y={940} size={44} at={say('many more', 0.3)}>for example, LiteLLM</Note>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  const y = [230, 520, 810];
  const [a, b] = [say('translates for'), say('change one')];
  return (
    <>
      <Put x={340} y={500} at={-1} style={lift}><CodeLaptop size={430} /></Put>
      <Thread from={[575, 490]} to={[720, 490]} bend={0} width={9} arrow at={say('talks to')} />
      <Put x={920} y={500} at={-1} style={lift}><Plug size={340} /></Put>
      {y.map((v, i) => <Put key={v} x={1560} y={v} at={say('each provider', i * 0.12)} style={lift}><ModelHead size={215} colour={HEADS[i]} /></Put>)}
      <Thread from={[1120, 470]} to={[1420, 260]} bend={0.1} width={10} arrow at={a} outAt={b} />
      <Thread from={[1120, 530]} to={[1420, 790]} bend={-0.1} width={10} arrow at={b} />
      <Strip x={620} y={820} size={56} tone="red" tilt={-1} at={b}>one setting changed</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1530} y={720} at={6} tilt={-6} style={lift}><Plug size={400} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: FourTimes, ground: 'wood' },
  { Scene: BetterModel, push: true },
  { Scene: OneInterface, ground: 'night' },
  { Scene: Translates },
  { Scene: ThereAndBack, ground: 'blueprint', still: 9.9 },
  { Scene: OneWord, ground: 'wood', still: 10.3 },
  { Scene: SameReply },
  { Scene: SealedBox, ground: 'night', still: 9.7 },
  { Scene: WhySealed },
  { Scene: ThreePlugs, ground: 'map', still: 11 },
  { Scene: OneSetting, ground: 'dark', still: 8.5 },
  { Scene: Common, still: 8.7 },
  { Scene: TooMany, ground: 'wood' },
  { Scene: TestAgain },
  { Scene: NotHalfway, ground: 'blueprint' },
  { Scene: OurOwn, still: 9.4 },
  { Scene: Answer, still: 10.8 },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 2.6',
  title: 'How do you switch models ==without rewriting everything?==',
  Art: () => <Put x={1530} y={620} tilt={-6} style={lift}><Plug size={500} /></Put>,
};
