// AI Agents 2.5, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red error slip carries the status code, and is the motif.
import type { FC, ReactNode } from 'react';
import {
  ApiKey, Barrier, Bubble, CafeSet, Carry, CodeLaptop, Coin, EndCard, Envelope, FACE, FileSheet, Half, lift, Magnifier, Mark, ModelHead, Note, P, Put,
  Scissors, Server, Slip, StepCard, Stopwatch, Strike, Strip, TerminalWindow, Thread, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

/** The motif: a torn red slip with the status code on it. */
const Err: FC<{ w: number; code?: string; colour?: string }> = ({ w, code = '404', colour = P.red }) => (
  <div style={{ width: w, height: w * 0.62, background: colour, color: P.cream, textAlign: 'center', clipPath: 'polygon(0 5%,6% 0,12% 5%,18% 0,24% 5%,30% 0,36% 5%,42% 0,48% 5%,54% 0,60% 5%,66% 0,72% 5%,78% 0,84% 5%,90% 0,96% 5%,100% 1%,100% 96%,95% 100%,89% 95%,83% 100%,77% 95%,71% 100%,65% 95%,59% 100%,53% 95%,47% 100%,41% 95%,35% 100%,29% 95%,23% 100%,17% 95%,11% 100%,5% 95%,0 99%)' }}>
    <div style={{ paddingTop: w * 0.09, fontFamily: FACE.sans, fontWeight: 800, letterSpacing: '.16em', fontSize: w * 0.085, lineHeight: 1 }}>ERROR</div>
    <div style={{ fontFamily: FACE.serif, fontWeight: 900, fontSize: w * (code.length > 3 ? 0.27 : 0.34), lineHeight: 1.15 }}>{code}</div>
  </div>
);
const RedLines: FC<{ n?: number; w?: number }> = ({ n = 6, w = 560 }) => <div style={{ paddingTop: 8 }}>{Array.from({ length: n }, (_, i) => <div key={i} style={{ height: 17, width: w * [0.95, 0.7, 0.85, 0.5, 0.9, 0.62][i % 6], background: i % 3 === 2 ? P.stone : P.red, margin: '0 0 23px' }} />)}</div>;
const Down: FC<{ size: number }> = ({ size }) => <Server size={size} down colour={P.stone} />;

const Motif: FC = () => <Put x={1490} y={560} tilt={5} style={lift}><Err w={540} code="???" /></Put>;

const LunchRush: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1280} y={770} at={0} style={lift}><ModelHead size={240} /></Put>
      <Mark x={1480} y={760} ok size={150} at={say('all morning')} outAt={say('answering and')} />
      <Put x={1490} y={370} at={say('terminal')} tilt={1.5} style={lift}><TerminalWindow w={590} h={400}><RedLines w={510} /></TerminalWindow></Put>
      <Strip x={1560} y={960} size={48} tone="red" tilt={-1} at={say('lunch rush')}>the lunch rush</Strip>
    </>
  );
};

const StatusCode: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={520} at={0} style={lift}><CodeLaptop size={440} /></Put>
      <Put x={1580} y={500} at={say('the provider')} style={lift}><Server size={330} colour="#5a6d79" /></Put>
      <Note x={1580} y={790} size={44} at={say('the provider')}>the provider</Note>
      <Thread from={[1370, 690]} to={[620, 690]} bend={0.08} width={8} arrow at={say('sends back')} />
      <Put x={985} y={440} at={say('a status code')} tilt={-3} style={lift}><Err w={480} code="???" /></Put>
      <Strip x={985} y={860} size={56} tone="cream" tilt={-1} at={say('Read that first')}>read this first</Strip>
    </>
  );
};

const E400: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={430} y={400} at={0} tilt={-4} style={lift}><Err w={520} code="400" /></Put>
      <Put x={1360} y={460} at={say('in the request')} tilt={1.5} style={lift}>
        <FileSheet w={560} name="request" colour={P.slate}>
          <div style={{ padding: '26px 42px', fontFamily: FACE.mono, fontWeight: 700, fontSize: 64, lineHeight: 1.65, color: P.ink }}>
            <div>model ✓</div><div>message ✓</div><div style={{ color: P.red }}>effort ✗</div>
          </div>
        </FileSheet>
      </Put>
      <Strip x={430} y={690} size={52} tone="red" tilt={1} at={say('accepted')}>not accepted</Strip>
      <Note x={430} y={850} size={46} at={say('names the field')}>the message names the field</Note>
      <Thread from={[850, 840]} to={[1090, 600]} bend={0.15} width={9} arrow at={say('names the field', 0.2)} />
    </>
  );
};

const E401: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1430} y={380} at={0} tilt={4} style={lift}><Err w={520} code="401" /></Put>
      <Put x={560} y={470} at={0} tilt={-1} style={lift}><TerminalWindow w={820} h={540} title="this terminal"><div style={{ color: P.stone, paddingTop: 390 }} /></TerminalWindow></Put>
      <Put x={560} y={470} at={say('about your key')} tilt={-8} style={lift}><ApiKey size={470} colour={P.marker} /></Put>
      <Strike x={560} y={470} w={620} tilt={-18} at={say('missing')} />
      <Strip x={1430} y={690} size={48} tone="red" tilt={-1} at={say('missing')}>missing, wrong, expired</Strip>
      <Note x={560} y={850} size={46} at={say('set in the')}>not set here?</Note>
    </>
  );
};

const E404: FC = () => {
  const say = useSay();
  const row = (t: string[], y: number, at: number, bad?: boolean) => t.map((c, i) => (
    <Put key={`${y}${i}`} x={800 + i * 112} y={y} at={at + i * 2} style={lift}><div style={{ width: 102, height: 150, lineHeight: '150px', textAlign: 'center', fontFamily: FACE.mono, fontWeight: 700, fontSize: 88, background: bad && i === 7 ? P.red : P.cream, color: bad && i === 7 ? P.cream : P.ink }}>{c}</div></Put>
  ));
  return (
    <>
      <Put x={370} y={480} at={0} tilt={-4} style={lift}><Err w={480} code="404" /></Put>
      <Note x={1010} y={215} size={44} at={say("the model's name")}>what you sent</Note>
      {row([...'qwen3:80b'], 340, say("the model's name"), true)}
      <Note x={1040} y={575} size={44} at={say('compare it')}>the provider’s list</Note>
      {row([...'qwen3:8b'], 700, say('compare it'))}
      <Put x={1622} y={372} at={say('letter by')} style={lift}><Magnifier size={330} colour="#c9d0d4" /></Put>
      <Strip x={400} y={760} size={38} tone="red" tilt={1} at={say('misspelled')}>misspelled or retired</Strip>
    </>
  );
};

const E429: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={360} at={0} tilt={-3} style={lift}><Err w={500} code="429" /></Put>
      <Put x={1370} y={650} at={say('a limit')} style={lift}><Barrier size={520} /></Put>
      {[0, 1, 2, 3, 4].map((i) => <Put key={i} x={890 - (i % 2) * 40} y={870 - i * 85} at={say('sent too much', i * 0.16)} tilt={i % 2 ? 4 : -3} style={lift}><Envelope size={230} /></Put>)}
      <Put x={1370} y={290} at={say('waiting helps')} style={lift}><Stopwatch size={230} /></Put>
      <Strip x={1650} y={310} size={60} tone="green" tilt={-2} at={say('waiting helps')}>wait</Strip>
    </>
  );
};

const NoCredit: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={440} at={0} tilt={3} style={lift}><Err w={500} code="429" /></Put>
      {[0, 1, 2].map((i) => <Put key={i} x={920 + i * 130} y={440} at={4 + i * 4} dimAt={say('has run out', i * 0.15)} style={lift}><Coin size={190} /></Put>)}
      <Strip x={1050} y={650} size={48} tone="cream" tilt={-1} at={say('has run out')}>credit used up</Strip>
      <Put x={1590} y={420} at={say('no amount')} style={lift}><Stopwatch size={260} spin={2} /></Put>
      <Strike x={1590} y={430} w={400} tilt={-38} at={say('will help')} />
      <Strip x={960} y={880} size={60} tone="red" tilt={1} at={say('read the message')}>read the message too</Strip>
    </>
  );
};

const E500: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={430} y={530} at={say('your own')} style={lift}><CodeLaptop size={460} /></Put>
      <Mark x={430} y={240} ok size={190} at={say('may be fine')} />
      <Put x={1440} y={560} at={0} style={lift}><Down size={400} /></Put>
      <Put x={1440} y={250} at={0} tilt={-3} style={lift}><Err w={400} code="500" /></Put>
      <Strip x={1440} y={900} size={54} tone="red" tilt={1} at={say("provider's side")}>the provider’s side</Strip>
      <Note x={430} y={760} size={46} at={say('your own')}>your request</Note>
    </>
  );
};

const NoStatus: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={520} at={0} style={lift}><CodeLaptop size={430} /></Put>
      <Carry from={[600, 470]} to={[1010, 470]} at={say('the request never')} dur={26} bend={0.1} keep><Envelope size={210} /></Carry>
      <Put x={1540} y={490} at={0} enter="fade"><div style={{ width: 320, height: 420, border: `7px dashed ${P.stone}`, borderRadius: 14 }} /></Put>
      <Mark x={1240} y={470} size={170} at={say('reached a server')} />
      <Strip x={620} y={860} size={48} tone="red" tilt={-1} at={say('Your connection')}>connection down</Strip>
      <Strip x={1300} y={860} size={48} tone="red" tilt={1} at={say('Ollama')}>Ollama not running</Strip>
    </>
  );
};

const Retry: FC = () => {
  const say = useSay();
  const x = [360, 610, 1020, 1600];
  return (
    <>
      <Put x={330} y={260} at={0} style={lift}><CodeLaptop size={300} /></Put>
      <Slip x={1000} y={250} size={70} tilt={-1.5} at={say("The provider's package", 0.3)}>the package tries again</Slip>
      <Thread from={[180, 760]} to={[1760, 760]} bend={0} tone="ink" width={7} at={say('repeats a request')} dur={30} />
      {x.map((v, i) => <Put key={v} x={v} y={650} at={say('repeats a request', i * 0.45)} tilt={i % 2 ? 2 : -2} style={lift}><Envelope size={200} /></Put>)}
      {['wait', 'wait longer', 'longer still'].map((t, i) => <Note key={t} x={(x[i] + x[i + 1]) / 2} y={840} size={42} at={say('waiting a', i * 0.35)}>{t}</Note>)}
    </>
  );
};

const HowOften: FC = () => {
  const say = useSay();
  const rows: [string, number, string][] = [['Gemini', 5, 'sent five'], ['OpenAI', 3, 'the others'], ['Claude', 3, 'the others']];
  return (
    <>
      {rows.map(([n, k, ph], r) => (
        <div key={n}>
          <Slip x={300} y={250 + r * 280} size={80} tilt={r - 1} at={r * 5}>{n}</Slip>
          {Array.from({ length: k }, (_, i) => <Put key={i} x={620 + i * 190} y={250 + r * 280} at={say(ph, i * 0.14)} style={lift}><Envelope size={165} /></Put>)}
        </div>
      ))}
      <Put x={1680} y={510} at={say('a server that')} style={lift}><Down size={230} /></Put>
      <Note x={1660} y={740} size={42} at={say('a server that')}>always fails</Note>
    </>
  );
};

const NotRetried: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="paper">
        <Put x={300} y={350} at={0} tilt={-3} style={lift}><Err w={320} code="429" /></Put>
        <Put x={680} y={350} at={0} tilt={2} style={lift}><Err w={320} code="500" /></Put>
        <Thread from={[660, 520]} to={[330, 520]} bend={-0.35} tone="green" width={12} arrow at={say('often over')} />
        <Strip x={490} y={840} size={50} tone="green" tilt={-1} at={say('often over')}>retried for you</Strip>
      </Half>
      <Half side="right" kind="dark">
        {['400', '401', '404'].map((c, i) => <Put key={c} x={[1240, 1640, 1440][i]} y={[270, 270, 560][i]} at={say(['a 400', 'a 401', 'a 404'][i])} tilt={i * 2 - 2} style={lift}><Err w={350} code={c} /></Put>)}
        <Strip x={1440} y={840} size={50} tone="red" tilt={1} at={say("isn't retried")}>yours to fix</Strip>
      </Half>
    </>
  );
};

const OneLine: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={440} at={0} tilt={-1} style={lift}><TerminalWindow w={600} h={500}><RedLines n={9} w={530} /></TerminalWindow></Put>
      <Thread from={[740, 440]} to={[890, 440]} bend={0.1} tone="cream" width={9} arrow at={say('small helper')} />
      <Put x={1040} y={440} at={say('small helper', 0.2)} style={lift}><CodeLaptop size={270} /></Put>
      <Thread from={[1190, 440]} to={[1330, 440]} bend={0.1} tone="cream" width={9} arrow at={say('into one')} />
      <Put x={1560} y={460} at={say('one plain line')} tilt={2} style={lift}><FileSheet w={400} name="café log" colour={P.green}><div style={{ padding: '34px 32px', fontFamily: FACE.type, fontSize: 46, lineHeight: 1.3, color: P.ink }}>404: compare the model name</div></FileSheet></Put>
      <Strip x={1000} y={880} size={52} tone="cream" tilt={-1} at={say('one plain line')}>one plain line</Strip>
    </>
  );
};

const HalfSentence: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={600} at={0} style={lift}><ModelHead size={380} /></Put>
      <Put x={860} y={250} at={say('answers with')} tilt={-1}><Bubble size={66}>Your two lattes will be re</Bubble></Put>
      <Put x={1460} y={600} at={say('no error')} enter="fade"><div style={{ width: 430, height: 260, border: `7px dashed ${P.stone}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FACE.type, fontSize: 56, color: P.ink }}>no error</div></Put>
      <Strip x={930} y={900} size={52} tone="red" tilt={-1} at={say('a length limit')}>stopped at the length limit</Strip>
    </>
  );
};

const FixCutOff: FC = () => {
  const say = useSay();
  const up = <svg width={150} height={170} viewBox="0 0 100 110"><path d="M50 104V14M14 48L50 10l36 38" fill="none" stroke={P.green} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  const cards: [string, number, ReactNode, string][] = [
    ['raise the cap', say('raise the cap'), up, P.green],
    ['lower the effort', say('lower the'), <div style={{ transform: 'rotate(180deg)' }}>{up}</div>, P.marker],
    ['ask for less', say('ask for a'), <Scissors size={110} />, P.red],
  ];
  return (
    <>
      <Strip x={960} y={200} size={56} tone="red" tilt={-1} at={0}>how did the reply end?</Strip>
      <Put x={960} y={530} at={6} outAt={say('raise the cap', -0.3)} tilt={-1}><Bubble size={66}>Your two lattes will be re</Bubble></Put>
      {cards.map(([n, at, art, c], i) => <Put key={n} x={390 + i * 570} y={580} at={at} tilt={i - 1} style={lift}><StepCard name={n} w={480} h={440} size={50} colour={c}>{art}</StepCard></Put>)}
    </>
  );
};

const Practice: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={600} y={440} at={0} tilt={-1} style={lift}>
        <TerminalWindow w={900} h={480} size={92}>
          <span style={{ color: P.stone }}>model:</span>{'\n'}{'qwen3:8'}<span style={{ background: P.red }}>0</span>{'b'}
        </TerminalWindow>
      </Put>
      <Note x={600} y={780} size={46} at={say('Misspell')}>a typo, on purpose</Note>
      <Put x={1460} y={450} at={say('see a 404')} tilt={5} style={lift}><Err w={520} code="404" /></Put>
      <Strip x={1460} y={760} size={50} tone="cream" tilt={-1} at={say('for yourself')}>harmless</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  const items: [string, string, number, number, ReactNode, [number, number]][] = [
    ['the request', 'to the request', 340, 250, <Envelope size={220} />, [470, 300]],
    ['key', 'the key', 340, 780, <ApiKey size={270} />, [500, 730]],
    ['model name', 'the model name', 960, 860, <ModelHead size={170} />, [960, 740]],
    ['limit', 'a limit', 1580, 780, <Barrier size={250} />, [1430, 730]],
    ['provider', 'or the provider', 1580, 250, <Server size={165} />, [1450, 300]],
  ];
  return (
    <>
      {items.map(([n, ph, x, y, art, [tx, ty]]) => (
        <div key={n}>
          <Thread from={[960 + Math.sign(x - 960) * 260, ty < 500 ? 420 : x === 960 ? 610 : 560]} to={[tx, ty]} bend={0} width={7} at={say(ph)} />
          <Put x={x} y={y} at={say(ph)} style={lift}>{art}</Put>
        </div>
      ))}
      <Put x={960} y={450} at={-1} tilt={-2} style={lift}><Err w={500} code="???" /></Put>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1530} y={740} at={6} tilt={5} style={lift}><Err w={400} code="???" /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: LunchRush, push: true },
  { Scene: StatusCode, ground: 'dark' },
  { Scene: E400, still: 9.1 },
  { Scene: E401, ground: 'blueprint' },
  { Scene: E404, ground: 'wood', still: 10.3 },
  { Scene: E429 },
  { Scene: NoCredit, ground: 'night' },
  { Scene: E500, ground: 'map' },
  { Scene: NoStatus, ground: 'dark' },
  { Scene: Retry },
  { Scene: HowOften, ground: 'wood' },
  { Scene: NotRetried },
  { Scene: OneLine, ground: 'blueprint' },
  { Scene: HalfSentence },
  { Scene: FixCutOff, ground: 'wood' },
  { Scene: Practice, ground: 'night' },
  { Scene: Answer, still: 10 },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 2.5',
  title: 'What do you do ==when a request fails?==',
  Art: () => <Put x={1510} y={600} tilt={5} style={lift}><Err w={540} code="???" /></Put>,
};
