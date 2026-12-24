// AI Agents 2.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The model is a blue machine head, your code a laptop; the red key is the motif.
import type { FC, ReactNode } from 'react';
import {
  ApiKey, Barrier, BrowserWindow, Bubble, Bust, CafeSet, Carry, CodeLaptop, Coin, EndCard, Envelope, Eye, FileSheet, Half, Laptop, lift, Mark,
  ModelHead, Note, P, Phone, Put, Ring, Scatter, Server, Slip, Stopwatch, Strike, Strip, Tag, Tap, TerminalWindow, Thread, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

/** A laptop with the model running on it. */
const LocalModel: FC<{ size: number }> = ({ size }) => (
  <Laptop size={size}><svg x="92" y="16" width="96" height="118" viewBox="0 0 200 210"><ModelHead size={200} /></svg></Laptop>
);
/** A file of Python; children sit on the page. */
const CodeFile: FC<{ w: number; children?: ReactNode }> = ({ w, children }) => (
  <div style={{ position: 'relative' }}><FileSheet w={w} name="hello.py" />{children && <div style={{ position: 'absolute', left: w * 0.12, top: w * 0.8 }}>{children}</div>}</div>
);
const GraphicsCard: FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size * 0.5} viewBox="0 0 400 200" style={{ display: 'block' }}>
    <rect x="22" y="14" width="370" height="150" rx="14" fill={P.slate} /><rect y="0" width="22" height="196" fill={P.steel} />
    <rect x="80" y="164" width="190" height="22" fill={P.marker} />
    {[120, 290].map((x) => <g key={x}><circle cx={x} cy="89" r="60" fill="#23282d" />{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d={`M${x} 89q26-22 18-50-22 4-18 50`} fill={P.steel} transform={`rotate(${a} ${x} 89)`} />)}<circle cx={x} cy="89" r="13" fill={P.cream} /></g>)}
  </svg>
);
const NAMES = ['Gemini', 'Ollama', 'OpenAI', 'Claude'];

const Motif: FC = () => <Put x={1500} y={560} tilt={-14} style={lift}><ApiKey size={540} /></Put>;

const CafeProgram: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1330} y={490} at={say('Python program')} style={lift}><CodeLaptop size={330} /></Put>
      <Thread from={[1505, 470]} to={[1610, 470]} bend={0.12} width={8} arrow at={say('sends requests')} />
      <Put x={1725} y={470} at={say('to a model')} style={lift}><ModelHead size={190} /></Put>
      <Strip x={1560} y={720} size={52} tone="red" tilt={-1.5} at={say('allowed to call')}>allowed to call?</Strip>
    </>
  );
};

const TwoWays: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="night">
        <Put x={330} y={450} at={0} style={lift}><Server size={290} colour="#5a6d79" /></Put>
        <Put x={660} y={460} at={say('a company hosts')} style={lift}><ModelHead size={240} /></Put>
        <Put x={500} y={720} at={say('and a key')} tilt={-5} style={lift}><ApiKey size={280} /></Put>
        <Strip x={480} y={890} size={52} tone="cream" tilt={-1} at={say('a company hosts')}>a company hosts it</Strip>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1440} y={490} at={say('or run one')} style={lift}><LocalModel size={600} /></Put>
        <Strip x={1440} y={890} size={52} tilt={1} at={say('your own computer')}>your own computer</Strip>
      </Half>
    </>
  );
};

const FourOptions: FC = () => {
  const say = useSay();
  return (
    <>
      {NAMES.map((n, i) => <Slip key={n} x={[560, 1340, 560, 1340][i]} y={[330, 330, 730, 730][i]} size={120} tilt={[-2, 1.5, 1.5, -2][i]} at={i ? say('works with four', i * 0.28) : 2}>{n}</Slip>)}
      <Ring x={560} y={330} r={205} ry={430} width={11} at={say('pick one now')} />
    </>
  );
};

const Gemini: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={260} y={240} at={say('cost nothing')} style={lift}><Coin size={190} /></Put>
      <Strike x={260} y={240} w={270} tilt={-38} at={say('nothing to start')} />
      <Slip x={760} y={490} size={170} tilt={-2} at={say('Gemini')}>Gemini</Slip>
      <Note x={760} y={690} size={46} at={say("Google's")}>from Google</Note>
      <Put x={1510} y={470} at={say('free tier')} tilt={4} style={lift}><Tag size={430} text="free" /></Put>
      <Strip x={1420} y={760} size={48} tone="red" tilt={-1} at={say('some of its models')}>some models, with limits</Strip>
    </>
  );
};

const Catch: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={420} at={0} tilt={-3} style={lift}><Envelope size={420} /></Put>
      <Note x={480} y={640} size={44} at={say('what you send')}>what you send</Note>
      <Put x={480} y={250} at={say('people may read')} style={lift}><Eye size={330} /></Put>
      <Thread from={[740, 420]} to={[1010, 420]} bend={0.1} tone="cream" width={8} arrow at={say('to improve')} />
      <Put x={1390} y={430} at={say('customer data')} tilt={2} style={lift}><FileSheet w={330} name="orders" colour={P.green} /></Put>
      <Strike x={1390} y={440} w={500} tilt={-40} at={say('anything private')} />
      <Strip x={1390} y={800} size={56} tone="red" tilt={-1} at={say('anything private')}>nothing private</Strip>
    </>
  );
};

const Ollama: FC = () => {
  const say = useSay();
  return (
    <>
      <Slip x={390} y={300} size={130} tilt={-2} at={say('Ollama')}>Ollama</Slip>
      <Note x={390} y={470} size={44} at={say('open models')}>runs open models</Note>
      <Put x={1210} y={470} at={say('open models')} style={lift}><LocalModel size={760} /></Put>
      <Carry from={[400, 760]} to={[960, 700]} at={say('nothing you send')} dur={34} keep bend={0.1}><Envelope size={210} /></Carry>
      <Strip x={1210} y={880} size={60} tone="green" tilt={-1} at={say('ever leaves')}>it stays here</Strip>
    </>
  );
};

const Capable: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={430} y={350} at={say('capable machine')} tilt={-3} style={lift}><GraphicsCard size={540} /></Put>
      <Note x={430} y={560} size={44} at={say('graphics card')}>a good graphics card</Note>
      <Put x={360} y={790} at={say('still works')} style={lift}><Stopwatch size={210} spin={0.35} /></Put>
      <Strip x={660} y={800} size={50} tone="red" tilt={-1} at={say('but slowly')}>slower</Strip>
      <Put x={1130} y={570} at={say('a model that size')} style={lift}><ModelHead size={170} /></Put>
      <Strip x={1130} y={800} size={42} tone="red" tilt={1} at={say('more mistakes')}>more mistakes</Strip>
      <Put x={1550} y={440} at={say('a large hosted')} style={lift}><ModelHead size={400} colour={P.slate} /></Put>
      <Note x={1550} y={800} size={44} at={say('a large hosted')}>large, hosted</Note>
    </>
  );
};

const Paid: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1].map((r) => (
        <div key={r}>
          <Slip x={420} y={320 + r * 380} size={110} tilt={r ? 1.5 : -2} at={r ? say('Claude') : 0}>{r ? 'Claude' : 'OpenAI'}</Slip>
          {[0, 1, 2].map((i) => <Put key={i} x={790 + i * 145} y={320 + r * 380} at={say('by the token', i * 0.2 + r * 0.1)} style={lift}><Coin size={125} /></Put>)}
        </div>
      ))}
      <Put x={1500} y={440} at={say('chat subscription')} tilt={3} style={lift}>
        <Phone size={270}><g transform="translate(10 26)"><rect width="110" height="178" fill="#f7f6f1" /><rect x="30" y="20" width="70" height="42" rx="10" fill={P.red} /><rect x="10" y="78" width="76" height="56" rx="10" fill={P.blue} /></g></Phone>
      </Put>
      <Strip x={1500} y={830} size={50} tone="red" tilt={-1} at={say("that's separate")}>paid separately</Strip>
    </>
  );
};

const TheKey: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={530} y={440} at={0} style={lift}>
        <BrowserWindow size={740}>
          <text x="30" y="62" fontFamily='"Playfair Display"' fontWeight="900" fontSize="34" fill={P.ink}>API keys</text>
          <rect x="30" y="104" width="220" height="62" rx="9" fill={P.blue} /><text x="140" y="144" textAnchor="middle" fontFamily="Inter" fontWeight="800" fontSize="27" fill={P.cream}>Create key</text>
        </BrowserWindow>
      </Put>
      <Tap x={430} y={560} at={say('create an API', -0.3)} press={[say('API key')]} size={200} />
      <Put x={1410} y={380} at={say('API key', 0.4)} tilt={-8} style={lift}><ApiKey size={480} /></Put>
      <Note x={1410} y={620} size={46} at={say('long secret string')}>k7Qx…9fT2…mZ41…</Note>
      <Strip x={1410} y={780} size={52} tone="red" tilt={1} at={say('use your account')}>opens your account</Strip>
    </>
  );
};

const YourMoney: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={600} at={0} style={lift}><Bust size={620} colour="#0b0e10" /></Put>
      <Put x={620} y={790} at={say('gets hold')} tilt={-10} style={lift}><ApiKey size={400} /></Put>
      {[0, 1, 2, 3].map((i) => <Carry key={i} from={[1650, 260 + i * 160]} to={[1130 + (i % 2) * 150, 340 + i * 130]} at={say('spend your', i * 0.12)} dur={16} keep bend={0.1}><Coin size={150} /></Carry>)}
    </>
  );
};

const NotInCode: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={500} at={0} tilt={-2} style={lift}><CodeFile w={400}><ApiKey size={300} /></CodeFile></Put>
      <Strip x={420} y={880} size={48} tone="red" tilt={-1} at={say('never write')}>not in here</Strip>
      {[0, 1, 2].map((i) => (
        <div key={i}>
          <Thread from={[680, 500]} to={[[930, 1220, 1510][i], [330, 520, 740][i]]} bend={0} width={6} at={say('gets shared', i * 0.35)} />
          <Put x={1080 + i * 290} y={[300, 500, 700][i]} at={say('gets shared', 0.2 + i * 0.35)} tilt={i * 2 - 2} style={lift}><CodeFile w={240}><ApiKey size={185} /></CodeFile></Put>
        </div>
      ))}
      <Note x={1410} y={960} size={42} at={say('the key goes')}>the key goes along</Note>
    </>
  );
};

const Environment: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={530} y={400} at={0} tilt={-1} style={lift}><TerminalWindow w={760} h={440} title="terminal 1" /></Put>
      <Put x={360} y={370} at={say('environment variable')} style={lift}><ApiKey size={300} /></Put>
      <Note x={360} y={510} size={38} at={say('environment variable')}>API_KEY</Note>
      <Put x={720} y={430} at={say('finds it')} style={lift}><CodeLaptop size={290} /></Put>
      <Mark x={530} y={760} ok size={170} at={say('same terminal')} />
      <Put x={1430} y={400} at={say('because the')} tilt={1} style={lift}><TerminalWindow w={640} h={440} title="terminal 2">{'\n  (no key here)'}</TerminalWindow></Put>
      <Mark x={1430} y={760} size={150} at={say('carry over')} />
    </>
  );
};

const OneEach: FC = () => {
  const say = useSay();
  return (
    <>
      {['café', 'blog', 'shop'].map((n, i) => (
        <div key={n}>
          <Slip x={400 + i * 560} y={290} size={100} tilt={i - 1.5} at={i * 5}>{n}</Slip>
          <Put x={400 + i * 560} y={530} at={say('separate key', i * 0.25)} tilt={-6} dimAt={i === 1 ? say('without') : undefined} style={lift}><ApiKey size={330} colour={[P.red, P.marker, P.blue][i]} /></Put>
          {i !== 1 && <Mark x={400 + i * 560} y={790} ok size={150} at={say('the others', i * 0.1)} />}
        </div>
      ))}
      <Strike x={960} y={530} w={420} tilt={-12} at={say('delete one')} />
      <Strip x={960} y={790} size={48} tone="red" tilt={1} at={say('delete one')}>deleted</Strip>
    </>
  );
};

const Leaked: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={270} at={0} tilt={-6} style={lift}><ApiKey size={400} /></Put>
      <Strike x={450} y={270} w={500} tilt={-14} at={say('delete it')} />
      <Thread from={[740, 270]} to={[1060, 270]} bend={0.1} width={8} arrow at={say('create a new')} />
      <Put x={1330} y={270} at={say('create a new', 0.2)} tilt={-6} style={lift}><ApiKey size={400} colour={P.green} label="new" /></Put>
      <Put x={620} y={730} at={say('Removing it')} tilt={-2} style={lift}><CodeFile w={290} /></Put>
      <Note x={330} y={730} size={42} at={say('from your code')}>your code</Note>
      <Put x={1150} y={730} at={say('someone may')} tilt={3} style={lift}><CodeFile w={290}><ApiKey size={220} /></CodeFile></Put>
      <Strip x={1560} y={730} size={44} tone="red" tilt={-1} at={say('already have')}>already copied</Strip>
    </>
  );
};

const SpendLimit: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={500} y={190} size={60} tone="red" tilt={-1} at={say('monthly spend')}>monthly spend limit</Strip>
      <Put x={500} y={420} at={say('limit before')} style={lift}><Barrier size={460} /></Put>
      <Put x={500} y={800} at={say('An agent')} style={lift}><CodeLaptop size={400} /></Put>
      <Scatter count={16} at={say('over and over')} over={90} seed="bug" size={[130, 170]} keepOut={[[0, 0, 850, 1080], [1790, 0, 130, 1080], [0, 0, 1920, 60], [0, 1000, 1920, 80]]} render={(_, s) => <Envelope size={s} />} />
    </>
  );
};

const FirstCall: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1320} y={770} at={0} style={lift}><CodeLaptop size={340} /></Put>
      <Put x={1690} y={770} at={say('Ask the model')} style={lift}><ModelHead size={250} /></Put>
      <Put x={1330} y={540} at={say('say hello')} tilt={-1.5}><Bubble size={44}>Say hello</Bubble></Put>
      <Put x={1480} y={340} at={say('a greeting')} tilt={1.5}><Bubble size={46} side="right" tone="blue">Hello, Corner Café!</Bubble></Put>
      <Strip x={1500} y={960} size={52} tone="green" tilt={-1} at={say('everything works')}>it works</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={530} at={-1} style={lift}><CodeLaptop size={460} /></Put>
      <Thread from={[610, 440]} to={[1270, 290]} bend={0.1} width={8} arrow at={say('it can call')} />
      <Put x={900} y={250} at={say('With an API key', 0.3)} tilt={-10} style={lift}><ApiKey size={330} /></Put>
      <Put x={1430} y={280} at={say('a company hosts')} style={lift}><ModelHead size={250} /></Put>
      <Strip x={1430} y={470} size={44} tilt={-1} at={say('a company hosts')}>hosted</Strip>
      <Thread from={[610, 640]} to={[1170, 760]} bend={-0.1} width={8} arrow at={say('it calls one')} />
      <Slip x={860} y={840} size={70} tilt={-2} at={say('With Ollama')}>Ollama</Slip>
      <Put x={1430} y={730} at={say('on your own')} style={lift}><LocalModel size={460} /></Put>
      <Strip x={1430} y={940} size={44} tilt={1} at={say('own computer')}>your computer</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1500} y={740} at={6} tilt={-14} style={lift}><ApiKey size={420} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: CafeProgram, push: true },
  { Scene: TwoWays },
  { Scene: FourOptions, ground: 'wood' },
  { Scene: Gemini },
  { Scene: Catch, ground: 'dark' },
  { Scene: Ollama, ground: 'blueprint' },
  { Scene: Capable, still: 10.2 },
  { Scene: Paid, ground: 'wood' },
  { Scene: TheKey, still: 9.3 },
  { Scene: YourMoney, ground: 'night' },
  { Scene: NotInCode },
  { Scene: Environment, ground: 'blueprint' },
  { Scene: OneEach, ground: 'wood' },
  { Scene: Leaked },
  { Scene: SpendLimit, ground: 'dark' },
  { Scene: FirstCall, push: true },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 2.1',
  title: 'How does your code ==get to a model?==',
  Art: () => <Put x={1500} y={600} tilt={-14} style={lift}><ApiKey size={560} /></Put>,
};
