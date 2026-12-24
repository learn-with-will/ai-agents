// AI Agents 2.4, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// Models are machine heads in three sizes; the big red model is the largest, and the motif.
import type { FC, ReactNode } from 'react';
import {
  Bar, Bubble, Bust, CafeSet, Cake, Checklist, Clipboard, CodeLaptop, Coin, Cup, ease, EndCard, Envelope, Figure, FileSheet, Half, lift, Lock, Mark,
  ModelHead, Note, P, Photo, Put, Slip, StepCard, Stopwatch, Strike, Strip, Thread, Ticket, useSay, useScene, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Big: FC<{ size?: number }> = ({ size = 440 }) => <ModelHead size={size} colour={P.red} />;
const Mid: FC<{ size?: number }> = ({ size = 280 }) => <ModelHead size={size} />;
const Small: FC<{ size?: number }> = ({ size = 160 }) => <ModelHead size={size} colour={P.green} />;
const Plan: FC<{ size: number }> = ({ size }) => (
  <Clipboard size={size} colour={P.brown}>
    <text x="80" y="38" textAnchor="middle" fontFamily='"Playfair Display"' fontWeight="900" fontSize="27" fill={P.ink}>Catering</text>
    {[72, 104, 136, 168].map((y, i) => <g key={y}><rect x="10" y={y - 9} width="18" height="18" fill="none" stroke={P.ink} strokeWidth="4" /><rect x="42" y={y - 5} width={[100, 80, 92, 64][i]} height="9" fill="#a9a390" /></g>)}
  </Clipboard>
);
/** The effort dial: `v` 0–1 turns the needle. */
const Dial: FC<{ size: number; v: number; label?: string }> = ({ size, v, label }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 300 216" style={{ display: 'block', overflow: 'visible' }}>
    <path d="M10 160a140 140 0 0 1 280 0v46q0 10-10 10H20q-10 0-10-10z" fill={P.slate} />
    <path d="M38 158a112 112 0 0 1 224 0z" fill={P.cream} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x="147" y="52" width="6" height={i % 4 ? 12 : 22} fill={P.ink} transform={`rotate(${-80 + i * 20} 150 158)`} />)}
    <path d="M143 158l7-94 7 94z" fill={P.red} transform={`rotate(${-80 + 160 * v} 150 158)`} />
    <circle cx="150" cy="158" r="13" fill={P.ink} />
    {label && <text x="150" y="202" textAnchor="middle" fontFamily="Inter" fontWeight="800" fontSize="28" fill={P.cream}>{label}</text>}
  </svg>
);
const Turning: FC<{ size: number; at: number; dur?: number; to?: number }> = ({ size, at, dur = 50, to = 0.95 }) => {
  const { frame } = useScene();
  return <Dial size={size} v={0.05 + (to - 0.05) * ease(frame, at, dur)} label="effort" />;
};
const Lines: FC<{ c?: string; w?: number }> = ({ c = '#8f8a7a', w = 200 }) => <div>{[1, 0.75, 0.88].map((l) => <div key={l} style={{ width: w * l, height: 13, background: c, margin: '15px 0' }} />)}</div>;

const Motif: FC = () => <Put x={1510} y={560} tilt={3} style={lift}><Big size={470} /></Put>;

const CoffeeOrTea: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Photo x={1300} y={740} w={270} h={280} name="a customer" at={0} tilt={-3} art={<Bust size={215} colour={P.blue} face="#dcae88" hair="#5b3a24" />} />
      <Put x={1480} y={350} at={say('flat white')} tilt={-1}><Bubble size={52} w={600}>Is a flat white a coffee or a tea?</Bubble></Put>
      <Put x={1660} y={680} at={say('coffee or')} style={lift}><Cup size={260} /></Put>
      <Strip x={1630} y={890} size={44} tone="green" tilt={1} at={say('almost no')}>easy</Strip>
    </>
  );
};

const CateringPlan: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={520} at={0} tilt={-3} style={lift}><Plan size={520} /></Put>
      <Figure x={1000} y={340} to={40} at={say('forty people')} size={330} tone="marker" />
      <Note x={1000} y={540} size={46} at={say('forty people', 0.3)}>people</Note>
      <Put x={1520} y={360} at={say('for forty')} style={lift}><Cake size={400} /></Put>
      {[0, 1, 2].map((i) => <Strip key={i} x={940 + i * 330} y={760} size={50} tone="red" tilt={i - 1} at={say('three allergies', i * 0.2)}>allergy</Strip>)}
    </>
  );
};

const TooMuch: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={410} y={420} at={0} style={lift}><Big size={420} /></Put>
        <Put x={780} y={300} at={say('slowly')} style={lift}><Stopwatch size={190} spin={0.4} /></Put>
        {[0, 1, 2].map((i) => <Put key={i} x={780} y={500 + i * 65} at={say('high price', i * 0.15)} style={lift}><Coin size={130} /></Put>)}
        <Strip x={480} y={880} size={50} tone="red" tilt={-1} at={say('slowly')}>slow and expensive</Strip>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1230} y={520} at={say('The cheapest')} style={lift}><Small size={220} /></Put>
        <Put x={1600} y={450} at={say('the catering')} tilt={3} style={lift}><Plan size={330} /></Put>
        <Mark x={1610} y={520} at={say('plan wrong')} size={260} />
        <Strip x={1440} y={880} size={50} tilt={1} at={say('plan wrong')}>might get it wrong</Strip>
      </Half>
    </>
  );
};

const TwoSettings: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={510} at={0} tilt={-3} style={lift}><Envelope size={320} /></Put>
      <Note x={960} y={690} size={46} at={5}>every request</Note>
      <Put x={400} y={490} at={say('which model')} tilt={-2} style={lift}>
        <StepCard name="which model" w={540} h={430} size={52} colour={P.red}><div style={{ display: 'flex', alignItems: 'flex-end', gap: 16 }}><Small size={100} /><Mid size={145} /><Big size={190} /></div></StepCard>
      </Put>
      <Put x={1520} y={490} at={say('how much')} tilt={2} style={lift}><StepCard name="how much reasoning" w={600} h={430} size={48} colour={P.marker}><Dial size={380} v={0.6} /></StepCard></Put>
    </>
  );
};

const Sizes: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={460} at={say('Providers sell')} style={lift}><Big size={470} /></Put>
      <Put x={980} y={540} at={say('several sizes', -0.3)} style={lift}><Mid size={310} /></Put>
      <Put x={1500} y={610} at={say('several sizes')} style={lift}><Small size={185} /></Put>
      <Strip x={400} y={850} size={52} tone="red" tilt={-1} at={say('hard problems')}>hard problems</Strip>
      <Strip x={1500} y={810} size={52} tone="green" tilt={1} at={say('faster')}>faster</Strip>
      <Strip x={1500} y={910} size={52} tone="green" tilt={-1} at={say('cost less')}>costs less</Strip>
    </>
  );
};

const OwnCases: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={480} at={0} tilt={-3} style={lift}><FileSheet w={400} name="Ranking"><div style={{ padding: '14px 40px', fontFamily: 'Playfair Display', fontWeight: 900, fontSize: 62, lineHeight: 1.6, color: P.ink }}>{[1, 2, 3].map((n) => <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 26 }}>{n}<div style={{ width: 210 - n * 24, height: 20, background: '#8f8a7a' }} /></div>)}</div></FileSheet></Put>
      <Strike x={330} y={500} w={560} tilt={-42} at={say("don't include")} />
      {[0, 1, 2].map((i) => <Put key={i} x={880 + i * 350} y={260} at={say('your own cases', i * 0.2)} tilt={i * 3 - 3} style={lift}><Ticket size={190} label="order" /></Put>)}
      {[<Small key="s" size={170} />, <Mid key="m" size={215} />, <Big key="b" size={260} />].map((h, i) => <Put key={i} x={880 + i * 350} y={640} at={say('two or three', i * 0.2)} style={lift}>{h}</Put>)}
      {[false, true, true].map((ok, i) => <Mark key={i} x={880 + i * 350} y={890} ok={ok} size={130} at={say('and compare', i * 0.12)} />)}
    </>
  );
};

const Speed: FC = () => {
  const say = useSay();
  return (
    <>
      <Slip x={330} y={330} size={66} tilt={-1.5} at={0}>fast model</Slip>
      <Slip x={330} y={690} size={66} tilt={1.5} at={0}>slow model</Slip>
      {[0, 1, 2, 3].map((i) => <Bar key={i} x={600 + i * 130} y={330} w={120} h={130} colour={P.green} label={`${i + 1}`} at={say('on every step', i * 0.2)} dur={6} />)}
      {[0, 1, 2, 3].map((i) => <Bar key={`s${i}`} x={600 + i * 300} y={690} w={290} h={130} colour={P.red} label={`step ${i + 1}`} at={say('on every step', i * 0.55)} dur={15} />)}
      <Note x={1390} y={330} size={46} at={say('so a slow')}>four steps, done</Note>
      <Strip x={1190} y={870} size={54} tone="cream" tilt={-1} at={say('several times')}>slow, several times over</Strip>
    </>
  );
};

const PriceTools: FC = () => {
  const say = useSay();
  return (
    <>
      <Checklist x={650} y={500} w={980} size={64} at={0} items={[
        { text: 'A price that fits', ok: true, at: say('compare prices') },
        { text: 'Can call tools', ok: true, at: say('can call tools') },
        { text: 'Room for a long chat', ok: true, at: say('enough room') },
      ]} />
      <Put x={1420} y={300} at={say('compare prices')} style={lift}><Coin size={210} /></Put>
      <Put x={1660} y={480} at={say('can call tools')} tilt={14} style={lift}><Wrench size={150} /></Put>
      <Put x={1400} y={790} at={say('long conversation')}><Bubble w={420} size={56} tone="blue"><Lines w={300} c={P.cream} /></Bubble></Put>
    </>
  );
};

const Middle: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={450} at={0} style={lift}><Mid size={310} /></Put>
      <Strip x={960} y={700} size={50} tilt={-1} at={say('in the middle')}>start here</Strip>
      <Thread from={[770, 450]} to={[500, 490]} bend={-0.12} tone="green" width={11} arrow at={say('try a smaller')} />
      <Put x={350} y={510} at={say('try a smaller', 0.2)} style={lift}><Small size={180} /></Put>
      <Strip x={350} y={730} size={50} tone="green" tilt={1} at={say('passes')}>it passes</Strip>
      <Thread from={[1150, 450]} to={[1360, 440]} bend={0.12} width={11} arrow at={say('go larger')} />
      <Put x={1580} y={400} at={say('go larger', 0.2)} style={lift}><Big size={390} /></Put>
      <Strip x={1580} y={730} size={50} tone="red" tilt={-1} at={say('If it fails')}>it fails</Strip>
      <Note x={1580} y={850} size={44} at={say('more reasoning')}>or more reasoning</Note>
    </>
  );
};

const MixThem: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={350} y={520} at={0} style={lift}><Small size={220} /></Put>
      {[0, 1, 2, 3].map((i) => <Put key={i} x={650 + (i % 2) * 230} y={i < 2 ? 380 : 620} at={say('sorts the', i * 0.2)} tilt={i % 2 ? 3 : -3} style={lift}><Envelope size={190} /></Put>)}
      <Strip x={590} y={850} size={50} tone="green" tilt={-1} at={say('sorts the')}>sorts messages</Strip>
      <Put x={1250} y={490} at={say('a larger one')} style={lift}><Big size={340} /></Put>
      <Put x={1620} y={490} at={say('plans the')} tilt={3} style={lift}><Plan size={300} /></Put>
      <Strip x={1430} y={850} size={50} tone="red" tilt={1} at={say('plans the')}>plans the catering</Strip>
    </>
  );
};

const Effort: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={650} y={480} at={0} style={lift}><Turning size={860} at={say('More of it')} /></Put>
      <Strip x={650} y={900} size={58} tone="red" tilt={-1} at={say('reasoning effort')}>reasoning effort</Strip>
      <Put x={1370} y={330} at={say('takes time')} style={lift}><Stopwatch size={230} spin={1.4} /></Put>
      <Note x={1620} y={340} size={46} at={say('takes time')}>time</Note>
      {[0, 1, 2].map((i) => <Put key={i} x={1310 + i * 60} y={720} at={say('counts as', i * 0.15)} style={lift}><Coin size={170} /></Put>)}
      <Note x={1650} y={730} size={46} at={say('counts as', 0.3)}>tokens</Note>
    </>
  );
};

const SameAnswer: FC = () => {
  const say = useSay();
  return (
    <>
      {([['low', 330, 940, P.red, '200 tokens', '2.2 seconds', 'two hundred'], ['none', 720, 44, P.green, '', '0.9 seconds', 'wrote three']] as const).map(([n, y, w, c, l, t, b]) => (
        <div key={n}>
          <Slip x={270} y={y} size={90} tilt={n === 'low' ? -2 : 2} at={n === 'low' ? 0 : 6}>{n}</Slip>
          <Bar x={450} y={y} w={w} h={140} colour={c} label={l} at={say(b)} dur={n === 'low' ? 24 : 4} />
          <Note x={650} y={y + 130} size={42} at={say(b, 0.5)}>{t}</Note>
          <Put x={1610} y={y} at={say('answered coffee', n === 'low' ? 0 : 0.15)} style={lift}><Cup size={240} /></Put>
        </div>
      ))}
      <Note x={650} y={725} size={50} at={say('wrote three', 0.2)}>3 tokens</Note>
    </>
  );
};

const Levels: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={430} at={0} tilt={-1} style={lift}><Dial size={600} v={0.32} label="medium" /></Put>
      <Put x={1440} y={430} at={say('as medium', -0.4)} tilt={1} style={lift}><Dial size={600} v={0.7} label="medium" /></Put>
      <Note x={480} y={730} size={46} at={say('one provider')}>one provider</Note>
      <Note x={1440} y={730} size={46} at={say('at another')}>another provider</Note>
      <Strip x={960} y={890} size={58} tone="red" tilt={-1} at={say('at another', 0.3)}>not the same amount</Strip>
    </>
  );
};

const Moving: FC = () => {
  const say = useSay();
  return (
    <>
      <Slip x={390} y={500} size={110} tilt={-3} at={0}>latest</Slip>
      <Thread from={[640, 460]} to={[1080, 320]} bend={0.1} tone="cream" width={9} arrow at={say('always point')} outAt={say('start behaving')} />
      <Put x={1270} y={310} at={0} dimAt={say('start behaving')} style={lift}><Mid size={260} /></Put>
      <Note x={1550} y={310} size={46} at={0}>version 1</Note>
      <Thread from={[640, 540]} to={[1080, 710]} bend={-0.1} width={10} arrow at={say('start behaving')} />
      <Put x={1270} y={710} at={say('newest version')} style={lift}><ModelHead size={260} colour={P.marker} /></Put>
      <Note x={1550} y={710} size={46} at={say('newest version')}>version 2</Note>
      <Strip x={430} y={840} size={52} tone="red" tilt={1} at={say('you changed')}>you changed nothing</Strip>
    </>
  );
};

const Fixed: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={460} at={0} tilt={-2} style={lift}><Mid size={330} /></Put>
      <Put x={640} y={640} at={say('one fixed')} style={lift}><Lock size={210} /></Put>
      <Strip x={480} y={880} size={52} tone="green" tilt={-1} at={say('one fixed', 0.2)}>one fixed version</Strip>
      <Put x={1370} y={440} at={say('keep it')} style={lift}><CodeLaptop size={640} /></Put>
      <Slip x={1370} y={760} size={72} tilt={1.5} at={say('in one place')}>the name, in one place</Slip>
    </>
  );
};

const Temperature: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Slip x={480} y={380} w={640} size={84} tilt={-2} at={0}>low temperature</Slip>
        <Strip x={480} y={690} size={60} tone="cream" tilt={1} at={say('reliable')}>= reliable?</Strip>
        <Strike x={480} y={690} w={560} at={say('It makes')} />
      </Half>
      <Half side="right" kind="paper">
        {[0, 1, 2, 3].map((i) => (
          <div key={i}>
            <Put x={1370} y={200 + i * 185} at={say('more alike', i * 0.15)}><Bubble size={54}>It’s a tea.</Bubble></Put>
            <Mark x={1680} y={200 + i * 185} size={100} at={say('all be wrong', i * 0.12)} />
          </div>
        ))}
        <Strip x={1440} y={930} size={48} tone="red" tilt={-1} at={say('the same way')}>alike, and all wrong</Strip>
      </Half>
    </>
  );
};

const WhatHelps: FC = () => {
  const say = useSay();
  const items: [string, number, ReactNode, string][] = [
    ['instructions', say('clear instructions'), <Lines w={230} />, P.green], ['tools', say('good tools'), <Wrench size={90} />, P.marker],
    ['checks', say('checks in'), <CodeLaptop size={240} />, P.slate], ['tests', say('and tests'), <svg width={170} height={170} viewBox="0 0 24 24" fill="none" stroke={P.green} strokeWidth={4} strokeLinecap="round"><path d="M3 13l6 7L21 4" /></svg>, P.red],
  ];
  return (
    <>
      {items.map(([n, at, art, c], i) => <Put key={n} x={330 + i * 420} y={510} at={at} tilt={i % 2 ? 1.5 : -1.5} style={lift}><StepCard name={n} w={370} h={400} size={48} colour={c}>{art}</StepCard></Put>)}
      <Strip x={960} y={190} size={58} tone="green" tilt={-1} at={0}>what makes it reliable</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={370} y={450} at={-1} dimAt={say('No, you')} style={lift}><Big size={430} /></Put>
      <Put x={720} y={640} at={say('start in')} style={lift}><Mid size={300} /></Put>
      <Checklist x={1380} y={500} w={860} size={56} at={say('start in')} tilt={0.8} items={[
        { text: 'Start in the middle', ok: true, at: say('start in', 0.2) },
        { text: 'Test your own cases', ok: true, at: say('your own cases') },
        { text: 'Pick effort per job', ok: true, at: say('reasoning effort') },
      ]} />
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1590} y={700} at={6} tilt={3} style={lift}><Big size={320} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: CoffeeOrTea, push: true },
  { Scene: CateringPlan, ground: 'wood' },
  { Scene: TooMuch, still: 8.8 },
  { Scene: TwoSettings, ground: 'night' },
  { Scene: Sizes },
  { Scene: OwnCases, ground: 'wood', still: 9.4 },
  { Scene: Speed, ground: 'blueprint' },
  { Scene: PriceTools },
  { Scene: Middle, ground: 'map', still: 10 },
  { Scene: MixThem, ground: 'wood' },
  { Scene: Effort, ground: 'night' },
  { Scene: SameAnswer, still: 11.7 },
  { Scene: Levels, ground: 'blueprint' },
  { Scene: Moving, ground: 'dark' },
  { Scene: Fixed },
  { Scene: Temperature },
  { Scene: WhatHelps, ground: 'wood' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 2.4',
  title: 'Do you always need ==the biggest model?==',
  Art: () => <Put x={1530} y={580} tilt={3} style={lift}><Big size={470} /></Put>,
};
