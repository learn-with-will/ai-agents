// AI Agents 4.4, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red toolbox is the provider's ready-made tools and the motif. The provider is a server, your code a laptop.
import type { FC, ReactNode } from 'react';
import {
  ApiKey, Barrier, Bubble, CafeSet, Clipboard, CodeLaptop, Coin, EndCard, Eye, FACE, FileSheet, Globe, Guest, Half, KitchenScale, lift, Magnifier,
  Mark, Missing, ModelHead, Notebook, Note, P, Put, RowCard, Scone, Server, Slip, Staff, StepCard, Strike, Strip, Thread, Ticket,
  useOnLight, useSay, useScene, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

/** The motif: a toolbox somebody else keeps filled. */
const Toolbox: FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 400 288" style={{ display: 'block', overflow: 'visible' }}>
    <path d="M130 74V36q0-20 20-20h100q20 0 20 20v38" fill="none" stroke={P.slate} strokeWidth="22" />
    <path d="M26 74h348l22 62H4z" fill="#8a1f25" />
    <rect x="4" y="130" width="392" height="154" rx="10" fill={P.red} />
    <path d="M4 164h392" stroke="rgba(0,0,0,.2)" strokeWidth="6" />
    {[92, 268].map((x) => <rect key={x} x={x} y="116" width="40" height="56" rx="5" fill={P.marker} />)}
    <path d="M184 196v26q0 10 10 10v28h14v-28q10 0 10-10v-26l-12 12h-10z" fill={P.cream} />
  </svg>
);
/** A page the search found; `links` draws the sources at its foot. */
const Page: FC<{ w: number; name?: string; links?: boolean }> = ({ w, name = 'answer', links }) => (
  <FileSheet w={w} name={name} colour={P.slate}>
    <div style={{ padding: w * 0.09 }}>
      {[0.95, 0.7, 0.85].map((l) => <div key={l} style={{ width: `${l * 100}%`, height: w * 0.045, margin: `0 0 ${w * 0.075}px`, background: '#8f8a7a' }} />)}
      {links && [0, 1].map((i) => <div key={i} style={{ fontFamily: FACE.sans, fontWeight: 800, fontSize: Math.max(28, w * 0.1), lineHeight: 1.45, color: P.blue, textDecoration: 'underline' }}>{i ? 'source B' : 'source A'}</div>)}
    </div>
  </FileSheet>
);
const Broom = <svg width={130} height={190} viewBox="0 0 130 190"><rect x="59" y="0" width="12" height="104" fill={P.brown} /><path d="M38 98h54l24 86H14z" fill={P.marker} /><path d="M42 112h46M50 120l-10 62M65 120v62M80 120l10 62" stroke="#a87f2c" strokeWidth="6" /></svg>;
/** A switch that flips on at `at`. */
const Switch: FC<{ at: number }> = ({ at }) => {
  const on = useScene().frame >= at;
  return (
    <div style={{ width: 230, height: 116, borderRadius: 58, background: on ? P.leaf : P.stone, position: 'relative' }}>
      <div style={{ position: 'absolute', top: 12, left: on ? 126 : 12, width: 92, height: 92, borderRadius: '50%', background: P.cream }} />
    </div>
  );
};
/** The provider's side: a frame round whatever runs there. */
const Provider: FC<{ w: number; h: number; children?: ReactNode }> = ({ w, h, children }) => (
  <div style={{ width: w, height: h, boxSizing: 'border-box', border: `8px solid ${useOnLight() ? P.slate : P.cream}`, borderRadius: 24, background: 'rgba(244,241,231,.12)', position: 'relative' }}>{children}</div>
);

const Motif: FC = () => <Put x={1500} y={560} tilt={-3} style={lift}><Toolbox size={540} /></Put>;

const OatMilk: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1320} y={810} at={0} style={lift}><Staff size={360} /></Put>
      <Put x={1470} y={390} at={say('which oat milks')} tilt={-1}><Bubble size={56} w={700}>Which oat milk do baristas recommend?</Bubble></Put>
      <Put x={1690} y={760} at={say('on the web', -0.2)} style={lift}><Globe size={240} /></Put>
      <Note x={1690} y={980} size={42} at={say('on the web')}>on the web</Note>
    </>
  );
};

const WriteIt: FC = () => {
  const say = useSay();
  const x = [300, 740, 1180, 1620];
  const steps: [string, number, ReactNode][] = [
    ['search', say('find a search'), <Magnifier size={210} />], ['key', say('get a key'), <ApiKey size={250} />],
    ['fetch', say('fetch the pages'), <Globe size={190} />], ['clean up', say('clean them up'), Broom],
  ];
  return (
    <>
      <Strip x={960} y={190} size={60} tone="cream" tilt={-1} at={0}>write your own search</Strip>
      {steps.slice(1).map(([n, at], i) => <Thread key={n} from={[x[i] + 60, 372]} to={[x[i + 1] - 60, 372]} bend={0.16} at={at - 6} />)}
      {steps.map(([n, at, art], i) => <Put key={n} x={x[i]} y={600} at={at} tilt={i % 2 ? 1.5 : -1.5} style={lift}><StepCard name={n} w={380} h={420} size={54}>{art}</StepCard></Put>)}
    </>
  );
};

const SwitchOn: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={470} at={0}><Switch at={say('switch on', 0.3)} /></Put>
      <Thread from={[560, 470]} to={[830, 470]} bend={0.1} width={10} arrow at={say('switch on', 0.4)} />
      <Put x={1080} y={500} at={say('the provider already', -0.4)} style={lift}><Server size={380} /></Put>
      <Put x={1430} y={620} at={say('A built-in tool')} style={lift}><Toolbox size={400} /></Put>
      <Strip x={1330} y={890} size={64} tone="red" tilt={-1} at={say('A built-in tool')}>built-in tool</Strip>
      <Note x={420} y={690} size={46} at={say('switch on', 0.4)}>switched on</Note>
    </>
  );
};

const OwnTools: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={520} at={0} style={lift}><ModelHead size={380} /></Put>
      <Put x={1480} y={520} at={0} style={lift}><CodeLaptop size={500} /></Put>
      <Thread from={[660, 420]} to={[1200, 420]} bend={0.16} width={11} arrow at={say('the model asks')} />
      <Thread from={[1200, 640]} to={[660, 640]} bend={0.16} width={11} arrow at={say('runs the function', 0.2)} />
      <Put x={1690} y={650} at={say('your code runs')} tilt={14} style={lift}><Wrench size={120} /></Put>
      <Strip x={420} y={860} size={52} tone="ink" tilt={-1} at={say('the model asks')}>asks</Strip>
      <Strip x={1480} y={860} size={52} tone="red" tilt={1} at={say('your code runs')}>your code runs it</Strip>
    </>
  );
};

const NeverReaches: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={520} at={0} style={lift}><CodeLaptop size={430} /></Put>
      <Put x={1330} y={510} at={4} enter="fade"><Provider w={960} h={700} /></Put>
      <Note x={1330} y={160} size={48} at={6}>the provider</Note>
      <Put x={1080} y={450} at={8} style={lift}><ModelHead size={270} /></Put>
      <Put x={1550} y={430} at={8} style={lift}><Toolbox size={360} /></Put>
      <Thread from={[570, 440]} to={[830, 440]} bend={0.1} tone="cream" width={10} arrow at={say('You send')} />
      <Slip x={1080} y={730} size={62} tilt={-1.5} at={say('searching and')}>searching</Slip>
      <Slip x={1550} y={730} size={62} tilt={1.5} at={say('and reading')}>reading</Slip>
      <Strip x={330} y={830} size={48} tone="red" tilt={-1} at={say('same request', -0.3)}>one request</Strip>
    </>
  );
};

const Finished: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={460} at={0} style={lift}><CodeLaptop size={500} /></Put>
      <Thread from={[790, 430]} to={[660, 430]} bend={0} width={10} tone="cream" arrow at={say('finished answer', 0.2)} />
      <Put x={1010} y={450} at={say('finished answer', -0.3)} tilt={-1.5} style={lift}><Page w={380} links /></Put>
      <Strip x={1000} y={800} size={50} tone="cream" tilt={-1} at={say('its sources')}>with sources</Strip>
      <Put x={1550} y={450} at={say('no tool result')} tilt={2} style={lift}><RowCard head="Tool result" w={420} colour={P.green} rows={[{ k: 'Result' }, { k: 'Id' }]} /></Put>
      <Mark x={1550} y={450} size={330} at={say('for you to send')} />
      <Strip x={1550} y={800} size={50} tone="red" tilt={1} at={say('for you to send')}>nothing to send</Strip>
    </>
  );
};

const InTheBox: FC = () => {
  const say = useSay();
  const cards: [string, number, ReactNode][] = [['web search', say('Web search'), <Globe size={200} />], ['run code', say('runs code'), <CodeLaptop size={290} />], ['search files', say('the documents', -0.4), <Magnifier size={210} />]];
  return (
    <>
      <Put x={960} y={820} at={0} style={lift}><Toolbox size={480} /></Put>
      {cards.map(([n, at, art], i) => <Put key={n} x={380 + i * 580} y={360} at={at} tilt={[-2, 0.5, 2][i]} style={lift}><StepCard name={n} w={440} h={430} size={56} colour={P.red}>{art}</StepCard></Put>)}
    </>
  );
};

const Depends: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={400} at={0} style={lift}><Server size={290} /></Put>
      <Put x={330} y={770} at={say('depends on')} style={lift}><Toolbox size={330} /></Put>
      <Put x={860} y={400} at={5} style={lift}><Server size={290} colour={P.brown} /></Put>
      <Put x={860} y={770} at={say('depends on', 0.3)} style={lift}><Toolbox size={200} /></Put>
      <Put x={1500} y={400} at={say('a model that', -0.1)} style={lift}><CodeLaptop size={420} /></Put>
      <Put x={1640} y={490} at={say('a model that', 0.1)} style={lift}><ModelHead size={170} colour={P.green} /></Put>
      <Note x={1500} y={610} size={44} at={say('your own computer')}>your own computer</Note>
      <Put x={1500} y={800} at={say('write such', -0.2)}><Missing w={440} h={220} size={46} colour={P.slate}>write your own</Missing></Put>
    </>
  );
};

const Middle: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={430} at={0} style={lift}><Toolbox size={440} /></Put>
        <Strip x={480} y={780} size={54} tone="cream" tilt={-1} at={say('runs by itself', -0.3)}>runs by itself?</Strip>
        <Strike x={480} y={780} w={680} at={say('But some')} />
      </Half>
      <Half side="right" kind="paper">
        <Put x={1430} y={410} at={say('But some')} style={lift}><CodeLaptop size={480} /></Put>
        <Slip x={1230} y={670} size={58} tilt={-1.5} at={say('a shell')}>a shell</Slip>
        <Slip x={1590} y={670} size={58} tilt={1.5} at={say('a text editor')}>a text editor</Slip>
        <Strip x={1430} y={850} size={56} tone="red" tilt={1} at={say('by your code', -0.3)}>your code runs these</Strip>
      </Half>
    </>
  );
};

const Cost: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={500} at={say('Watch the cost', 0.8)} tilt={-2}><Bubble size={64}>One question</Bubble></Put>
      {[0, 1, 2].map((i) => {
        const at = say('several searches', i * 0.25 - 0.3);
        return (
          <div key={i}>
            <Thread from={[690, 490]} to={[1050, 230 + i * 260]} bend={[0.1, 0, -0.1][i]} tone="cream" width={9} arrow at={at} />
            <Put x={1200} y={240 + i * 260} at={at + 4} style={lift}><Magnifier size={210} colour={P.stone} /></Put>
            <Put x={1480} y={240 + i * 260} at={at + 10} style={lift}><Coin size={150} /></Put>
          </div>
        );
      })}
      <Put x={420} y={230} at={say('Watch the cost', 0.2)} style={lift}><Coin size={190} /></Put>
      <Strip x={420} y={800} size={54} tone="red" tilt={-1} at={say('on top of')}>on top of tokens</Strip>
    </>
  );
};

const PagesCount: FC = () => {
  const say = useSay();
  const { frame } = useScene();
  const at = say('the pages it');
  const n = Math.max(0, Math.min(7, Math.floor((frame - at) / 8)));
  return (
    <>
      <Put x={520} y={820} at={0} style={lift}><KitchenScale size={400} load={0.12 + n * 0.11} /></Put>
      {Array.from({ length: 7 }, (_, i) => <Put key={i} x={520 + (i % 2) * 14} y={620 - i * 58} at={at + i * 8} tilt={i % 2 ? 1 : -1}><div style={{ width: 330, height: 50, background: P.cream, borderTop: `14px solid ${P.slate}`, boxSizing: 'border-box', boxShadow: '0 5px 8px rgba(0,0,0,.4)' }} /></Put>)}
      <Put x={1390} y={330} at={say('the model reads')} style={lift}><ModelHead size={290} /></Put>
      <Note x={1390} y={530} size={46} at={say('as tokens')}>reads them all as tokens</Note>
      <Put x={1390} y={740} at={say('set a limit', -0.2)} style={lift}><Barrier size={400} /></Put>
      <Strip x={1390} y={955} size={52} tone="red" tilt={-1} at={say('set a limit')}>set a limit</Strip>
    </>
  );
};

const KeepLinks: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={520} at={0} tilt={-1.5} style={lift}><Page w={600} links /></Put>
      <Thread from={[1110, 660]} to={[830, 680]} bend={0.08} width={11} arrow at={say('Keep the links', 0.3)} />
      <Put x={1300} y={440} at={say('Readers need', -0.2)} style={lift}><Guest size={340} /></Put>
      <Put x={1620} y={380} at={say('to check it')}><Eye size={250} /></Put>
      <Note x={1620} y={510} size={46} at={say('to check it')}>checks it</Note>
      <Strip x={1400} y={840} size={56} tone="red" tilt={-1} at={say('may require')}>may be required</Strip>
    </>
  );
};

const UseIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={500} at={0} tilt={-2} style={lift}><Toolbox size={620} /></Put>
      <Mark x={830} y={690} ok size={230} at={say('use it')} />
      <Slip x={1370} y={390} size={86} tilt={-1.5} at={say('less code')}>less code</Slip>
      <Slip x={1370} y={620} size={74} tilt={1.5} at={say('keeps it working')}>kept working for you</Slip>
    </>
  );
};

const WriteOwn: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={430} at={say('the data is yours', -0.6)} tilt={-2} style={lift}><StepCard name="our stock" w={440} h={440} size={60} colour={P.red}><Scone size={310} /></StepCard></Put>
      <Strip x={450} y={810} size={56} tone="red" tilt={-1} at={say('the data is yours')}>your own data</Strip>
      <Put x={1120} y={450} at={0} style={lift}><CodeLaptop size={360} /></Put>
      {[P.blue, P.green, P.slate].map((c, i) => <Put key={c} x={1610} y={210 + i * 240} at={say('any provider', i * 0.2 - 0.5)} style={lift}><ModelHead size={185} colour={c} /></Put>)}
      <Thread from={[1310, 440]} to={[1490, 440]} bend={0.1} width={10} arrow at={say('any provider', -0.3)} />
      <Strip x={1400} y={900} size={56} tone="ink" tilt={1} at={say('any provider')}>any provider</Strip>
    </>
  );
};

const CheckCalls: FC = () => {
  const say = useSay();
  const tools: ReactNode[] = [<Clipboard size={110} colour={P.slate} />, <Scone size={190} />, <Ticket size={120} label="order" />];
  return (
    <>
      <Put x={360} y={320} at={0} tilt={-1} style={lift}><RowCard head="Tool call" w={420} colour={P.blue} rows={[{ k: 'Name' }, { k: 'Inputs' }]} /></Put>
      <Thread from={[600, 320]} to={[770, 320]} bend={0.1} tone="cream" width={9} arrow at={say('to check or', -0.2)} />
      <Put x={950} y={320} at={say('to check or')} style={lift}><Magnifier size={250} colour={P.marker} /></Put>
      <Thread from={[1130, 320]} to={[1310, 320]} bend={0.1} tone="cream" width={9} arrow at={say('log every call', -0.1)} />
      <Put x={1480} y={320} at={say('log every call')} tilt={3} style={lift}><Notebook size={240} label="Log" /></Put>
      {tools.map((t, i) => <Put key={i} x={480 + i * 330} y={780} at={say("café's order", i * 0.2)} tilt={i % 2 ? 1 : -1}><StepCard name={['menu', 'stock', 'order'][i]} w={270} h={290} size={44} colour={P.red}>{t}</StepCard></Put>)}
      <Strip x={1560} y={790} size={54} tone="red" tilt={-1} at={say('its own tools')}>all its own</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={430} at={-1} tilt={-2} style={lift}><Toolbox size={520} /></Put>
      <Strip x={480} y={760} size={58} tone="red" tilt={-1} at={say('Switch on')}>switch it on</Strip>
      <Put x={1400} y={430} at={-1} style={lift}><CodeLaptop size={480} /></Put>
      <Put x={1640} y={560} at={say('write your own')} tilt={16} style={lift}><Wrench size={130} /></Put>
      <Strip x={1400} y={760} size={58} tone="ink" tilt={1} at={say('write your own')}>write your own</Strip>
      <Note x={1400} y={900} size={46} at={say('for your data')}>your data, your checks</Note>
      <Note x={480} y={900} size={46} at={say('when it fits')}>when it fits</Note>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={700} at={6} tilt={-3} style={lift}><Toolbox size={380} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: OatMilk, push: true },
  { Scene: WriteIt, ground: 'wood', still: 7 },
  { Scene: SwitchOn, ground: 'night' },
  { Scene: OwnTools },
  { Scene: NeverReaches, ground: 'blueprint' },
  { Scene: Finished, ground: 'wood', still: 6.6 },
  { Scene: InTheBox },
  { Scene: Depends, ground: 'map' },
  { Scene: Middle },
  { Scene: Cost, ground: 'dark', still: 8.9 },
  { Scene: PagesCount },
  { Scene: KeepLinks, ground: 'blueprint' },
  { Scene: UseIt, ground: 'wood' },
  { Scene: WriteOwn },
  { Scene: CheckCalls, ground: 'night', still: 9.4 },
  { Scene: Answer, still: 9.2 },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 4.4',
  title: 'Do you have to write ==every tool?==',
  Art: () => <Put x={1500} y={560} tilt={-3} style={lift}><Toolbox size={540} /></Put>,
};
