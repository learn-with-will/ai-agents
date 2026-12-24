// AI Agents 1.3, paper style. One entry per scene in script.md.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
// The model is a blue machine head, your code a laptop; the red price tag on the agent is the motif.
import type { FC, ReactNode } from 'react';
import {
  Bar, BrowserWindow, Bubble, Bust, CafeSet, Cake, Checklist, CityNightSet, Clipboard, CodeLaptop, Coin, Cup, EndCard, Envelope, FACE, FileSheet,
  Half, ModelHead, Note, NodeTree, P, Phone, Photo, Put, Scatter, Scone, Slip, StepCard, Stopwatch, Strike, Strip, Tag, Tap, Thread, Ticket, useScene,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const lift = { filter: 'drop-shadow(0 9px 12px rgba(30,20,12,.42))' };
const Order: FC<{ size: number }> = ({ size }) => <Ticket size={size} label="order" />;

/** The motif: a red price tag that says `AI agent`. */
const PriceTag: FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={(size * 110) / 220} viewBox="0 0 220 110" style={{ display: 'block', overflow: 'visible' }}>
    <path d="M36 0h184v110H36L0 55z" fill={P.red} />
    <circle cx="38" cy="55" r="9" fill={P.cream} />
    <path d="M38 55Q10 10-24 18" fill="none" stroke={P.manilaDark} strokeWidth="4" />
    <text x="132" y="48" textAnchor="middle" fontFamily='"Playfair Display"' fontWeight="900" fontSize="34" fill={P.cream}>AI agent</text>
    <text x="132" y="88" textAnchor="middle" fontFamily='"Special Elite"' fontSize="30" fill={P.cream}>price: ?</text>
  </svg>
);
/** The nightly sales report. */
const Report: FC<{ size: number }> = ({ size }) => (
  <Clipboard size={size} colour={P.slate}>
    <text x="80" y="38" textAnchor="middle" fontFamily='"Playfair Display"' fontWeight="900" fontSize="27" fill={P.ink}>Sales</text>
    {[70, 96, 122].map((y, i) => <g key={y}><rect x="12" y={y} width={[74, 58, 66][i]} height="9" fill="#a9a390" /><rect x="112" y={y} width="36" height="9" fill={P.ink} /></g>)}
    <path d="M12 148h136" stroke={P.ink} strokeWidth="4" />
    <rect x="12" y="160" width="50" height="13" fill={P.ink} /><rect x="98" y="160" width="50" height="13" fill={P.red} />
  </Clipboard>
);
const Chat = (
  <g transform="translate(10 26)">
    <rect width="110" height="178" fill="#f7f6f1" />
    <rect x="30" y="16" width="70" height="40" rx="10" fill={P.red} /><path d="M40 30h50M40 42h32" stroke={P.cream} strokeWidth="5" />
    <rect x="10" y="72" width="76" height="52" rx="10" fill={P.blue} /><path d="M20 87h56M20 98h48M20 109h30" stroke={P.cream} strokeWidth="5" />
  </g>
);
const Tick: FC<{ x: number; y: number; at: number; ok?: boolean; size?: number }> = ({ x, y, at, ok, size = 120 }) => (
  <Put x={x} y={y} at={at} enter="stamp"><svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={ok ? '#7f9c5b' : P.red} strokeWidth={4} strokeLinecap="round"><path d={ok ? 'M3 13l6 7L21 4' : 'M4 4l16 16M20 4L4 20'} /></svg></Put>
);
/** The number of the question we are on. */
const Num: FC<{ n: number; x?: number; y?: number }> = ({ n, x = 220, y = 230 }) => (
  <Put x={x} y={y} at={0} enter="fade"><div style={{ width: 190, height: 190, borderRadius: '50%', background: P.red, color: P.cream, fontFamily: FACE.serif, fontWeight: 900, fontSize: 130, lineHeight: '178px', textAlign: 'center' }}>{n}</div></Put>
);

const Motif: FC = () => <Put x={1500} y={540} tilt={-6} style={lift}><PriceTag size={520} /></Put>;

const GoodAssistant: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1390} y={690} at={6} style={lift}><ModelHead size={280} /></Put>
      <Put x={1360} y={180} at={cue(0, 1.6)} tilt={-2}><Bubble size={44}>Two lattes, please.</Bubble></Put>
      <Put x={1510} y={360} at={cue(0, 2.3)} tilt={1.5}><Bubble size={44}>Something sweet?</Bubble></Put>
      <Photo x={1680} y={700} w={260} h={270} name="the owner" at={cue(2, 0.1)} tilt={3} art={<Bust size={210} colour={P.green} face="#a8744f" hair="#241a16" long />} />
    </>
  );
};

const SecondAgent: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <CityNightSet />
      <Put x={620} y={500} at={cue(0, 1.3)} tilt={-3} style={lift}><Report size={430} /></Put>
      <Strip x={620} y={870} size={48} tone="cream" tilt={1} at={cue(0, 2.8)}>nightly sales report</Strip>
      <Put x={1330} y={520} at={cue(1, 1.2)} tilt={-6} style={lift}><PriceTag size={520} /></Put>
    </>
  );
};

const Tokens: FC = () => {
  const { cue } = useScene();
  const bits = ['Two', 'lat', 'tes', 'and', 'a', 'sc', 'one'];
  const x = [330, 530, 720, 910, 1070, 1210, 1390];
  return (
    <>
      {bits.map((b, i) => <Slip key={i} x={x[i]} y={210} size={64} tilt={i % 2 ? 1.5 : -1.5} at={cue(0, 0.9 + i * 0.13)}>{b}</Slip>)}
      <Note x={840} y={350} size={42} at={cue(0, 2.4)}>tokens: small pieces of text</Note>
      <Put x={1630} y={240} at={cue(0, 4)} style={lift}><Coin size={170} /></Put>
      <Strip x={400} y={570} size={50} at={cue(1, 0.3)}>single call</Strip>
      <Put x={790} y={570} at={cue(1, 0.8)} style={lift}><Envelope size={230} /></Put>
      <Strip x={400} y={830} size={50} tone="red" at={cue(1, 2.1)}>agent</Strip>
      {[0, 1, 2].map((i) => <Put key={i} x={790 + i * 300} y={830} at={cue(1, 2.6 + i * 0.35)} style={lift}><Envelope size={230} /></Put>)}
    </>
  );
};

const Repeats: FC = () => {
  const { cue } = useScene();
  const starts = [cue(0, 0.9), cue(1, 1.2), cue(2, 0.2)];
  return (
    <>
      <Note x={960} y={150} size={44} at={0}>what each request carries</Note>
      {starts.map((at, r) => (
        <div key={r}>
          <Note x={420 + r * 540} y={900} size={42} at={at}>{`request ${r + 1}`}</Note>
          {Array.from({ length: r + 1 }, (_, k) => (
            <Put key={k} x={420 + r * 540} y={770 - k * 170} at={at + k * 5} style={lift}>
              <div style={{ width: 400, height: 150, lineHeight: '150px', textAlign: 'center', fontFamily: FACE.sans, fontWeight: 800, fontSize: 44, background: k === r ? P.red : '#c3cbd3', color: k === r ? P.cream : P.slate }}>{k === r ? 'new' : 'repeated'}</div>
            </Put>
          ))}
        </div>
      ))}
    </>
  );
};

const Time: FC = () => {
  const { cue } = useScene();
  const x = [420, 850, 1280];
  return (
    <>
      <Put x={270} y={290} at={0} tilt={-4} style={lift}><Stopwatch size={230} spin={1.6} /></Put>
      {x.map((n, i) => <Bar key={n} x={n} y={460 + i * 130} w={410} h={105} colour={[P.slate, P.blue, P.red][i]} label={`step ${i + 1}`} at={cue(1, 0.2 + i * 0.95)} dur={24} />)}
      <Thread from={[430, 885]} to={[1690, 885]} bend={0} width={8} arrow tone="ink" at={cue(2, 0)} />
      <Strip x={1060} y={960} size={50} tone="red" tilt={-1} at={cue(2, 0.6)}>the customer waits</Strip>
    </>
  );
};

const ChatOrCheckout: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Half side="left" kind="paper">
        <Put x={480} y={430} at={0} tilt={-2} style={lift}><Phone size={290}>{Chat}</Phone></Put>
        <Strip x={480} y={850} size={60} tone="green" tilt={-1} at={cue(0, 0.8)}>fine in a chat</Strip>
      </Half>
      <Half side="right" kind="dark">
        <Put x={1440} y={430} at={cue(1, 0.2)} style={lift}>
          <BrowserWindow size={640}>
            <text x="30" y="44" fontFamily='"Playfair Display"' fontWeight="900" fontSize="30" fill={P.ink}>Checkout</text>
            {[66, 92].map((y, i) => <rect key={y} x="30" y={y} width={[230, 170][i]} height="10" fill="#93a19f" />)}
            <rect x="30" y="130" width="340" height="56" rx="8" fill={P.green} /><text x="200" y="169" textAnchor="middle" fontFamily="Inter" fontWeight="800" fontSize="30" fill={P.cream}>Pay now</text>
          </BrowserWindow>
        </Put>
        <Strip x={1440} y={850} size={60} tone="red" tilt={1} at={cue(1, 2.9)}>maybe not here</Strip>
      </Half>
    </>
  );
};

const TodayTomorrow: FC = () => {
  const { cue } = useScene();
  const row = (n: number, y: number, at: number, c: string) => Array.from({ length: n }, (_, i) => (
    <Put key={`${y}${i}`} x={680 + i * 240} y={y} at={at + i * 5} tilt={i % 2 ? 2 : -2}><StepCard name={`step ${i + 1}`} w={205} size={46} colour={c}><div style={{ width: 90, height: 90, borderRadius: '50%', background: c }} /></StepCard></Put>
  ));
  return (
    <>
      <Slip x={310} y={310} size={74} tilt={-2} at={0}>today</Slip>
      {row(3, 310, cue(1, 1.2), P.blue)}
      <Slip x={310} y={740} size={74} tilt={1.5} at={cue(0, 1)}>tomorrow</Slip>
      {row(5, 740, cue(1, 2.5), P.red)}
    </>
  );
};

const TwoAsTen: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Scatter count={10} at={cue(0, 2.8)} over={34} seed="ten-cups" size={[150, 190]} keepOut={[[470, 330, 980, 380], [1620, 0, 300, 160], [0, 0, 1920, 60], [0, 1000, 1920, 80]]} render={(_, s) => <Cup size={s} />} />
      <Slip x={680} y={520} size={170} tilt={-2} at={0}>two</Slip>
      <Strike x={680} y={520} w={430} at={cue(0, 1.3)} />
      <Slip x={1230} y={520} size={170} tilt={2} tone="red" at={cue(0, 1.5)}>ten</Slip>
    </>
  );
};

const Judgment: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Put x={420} y={530} at={0} tilt={-5} style={lift}><PriceTag size={440} /></Put>
      <Slip x={1240} y={210} size={76} tilt={-1.5} at={cue(1, 1.7)}>needs judgment</Slip>
      <Put x={960} y={560} at={cue(2, 0.2)} style={lift}><Scone size={280} gone /></Put>
      <Strip x={960} y={700} size={42} tone="red" tilt={-1} at={cue(2, 1.8)}>sold out</Strip>
      <Thread from={[1130, 560]} to={[1330, 450]} bend={0.1} tone="cream" width={7} dashed at={cue(2, 0.9)} />
      <Thread from={[1130, 590]} to={[1330, 760]} bend={-0.1} tone="cream" width={7} dashed at={cue(2, 1.1)} />
      <Put x={1500} y={450} at={cue(2, 0.9)} style={lift}><Cake size={250} /></Put>
      <Put x={1500} y={790} at={cue(2, 1.1)} style={lift}><Cup size={210} /></Put>
      <Note x={1500} y={960} size={42} at={cue(2, 1.4)}>what to suggest?</Note>
    </>
  );
};

const MoreSigns: FC = () => {
  const { cue } = useScene();
  const leaf = [170, 330, 490, 650, 810];
  return (
    <>
      <NodeTree size={34} nodes={[
        { label: 'if', x: 490, y: 200, at: 0, colour: P.slate },
        ...leaf.map((x, i) => ({ label: 'if', x, y: 390, parent: 0, at: 5 + i * 5 })),
        ...leaf.map((x, i) => ({ label: 'if', x, y: 580, parent: i + 1, at: 25 + i * 5, colour: i % 2 ? P.red : P.green })),
      ]} />
      <Strip x={490} y={780} size={42} tilt={-1} at={cue(0, 1.7)}>rules hard to maintain</Strip>
      <Put x={1390} y={390} at={cue(1, 1.6)} tilt={1.5}><Bubble w={760} size={60}>Something sweet to go with my coffee</Bubble></Put>
      <Strip x={1390} y={780} size={50} tone="red" tilt={1} at={cue(1, 0.8)}>plain language</Strip>
    </>
  );
};

const QuestionOne: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Num n={1} />
      <Put x={760} y={520} at={cue(0, 0.8)} tilt={-2} style={lift}>
        <FileSheet w={500} name="the steps">
          <div style={{ padding: '20px 44px' }}>{[0, 1, 2].map((i) => <WrittenLine key={i} i={i} at={cue(1, 0.3 + i * 0.6)} />)}</div>
        </FileSheet>
      </Put>
      <Thread from={[1050, 520]} to={[1240, 520]} bend={0.1} tone="cream" width={8} arrow at={cue(2, 0)} />
      <Strip x={1510} y={440} size={54} tone="green" tilt={-1} at={cue(2, 0.7)}>a workflow</Strip>
      <Note x={1510} y={535} size={42} at={cue(2, 1)}>or</Note>
      <Strip x={1510} y={630} size={54} tone="green" tilt={1} at={cue(2, 1.3)}>plain code</Strip>
    </>
  );
};
const WrittenLine: FC<{ i: number; at: number }> = ({ i, at }) => {
  const { frame } = useScene();
  const p = Math.max(0, Math.min(1, (frame - at) / 12));
  return <div style={{ height: 22, width: `${[82, 64, 74][i] * p}%`, background: i === 1 ? P.red : P.slate, margin: '34px 0' }} />;
};

const QuestionTwo: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Num n={2} />
      <Put x={220} y={530} at={cue(0, 1)} style={lift}><Coin size={170} /></Put>
      <Put x={220} y={780} at={cue(0, 2.3)} style={lift}><Stopwatch size={175} /></Put>
      {[0, 1, 2, 3, 4].map((i) => <Put key={i} x={560 + i * 190} y={340} at={cue(1, 0.1 + i * 0.12)} tilt={i % 2 ? 4 : -4} style={lift}><Order size={170} /></Put>)}
      <Note x={940} y={500} size={42} at={cue(1, 0.6)}>orders, all day</Note>
      <Tick x={1610} y={340} at={cue(1, 1.2)} ok size={170} />
      <Put x={940} y={740} at={cue(1, 1.9)} tilt={-3} style={lift}><Tag size={330} text="label" /></Put>
      <Note x={940} y={900} size={42} at={cue(1, 2.6)}>one label, once a month</Note>
      <Tick x={1610} y={760} at={cue(1, 3.6)} size={170} />
    </>
  );
};

const QuestionThree: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Num n={3} />
      <Put x={760} y={510} at={cue(0, 0.8)} tilt={-2} style={lift}><Phone size={330}>{Chat}</Phone></Put>
      <Tap x={800} y={690} at={cue(1, 0.2)} press={[cue(1, 0.9), cue(1, 1.6)]} size={210} />
      <Note x={350} y={660} w={330} size={42} at={cue(1, 0.5)}>try it by hand first</Note>
      <Put x={1400} y={430} at={cue(0, 0.3)} style={lift}><ModelHead size={340} /></Put>
      <Strip x={1400} y={760} size={50} tone="red" tilt={1} at={cue(1, 3.6)}>a loop won’t fix it</Strip>
    </>
  );
};

const QuestionFour: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Num n={4} />
      <Put x={620} y={460} at={cue(0, 0.6)} tilt={3} style={lift}><Order size={280} /></Put>
      <Strip x={620} y={800} size={48} tone="green" tilt={-1} at={cue(1, 1)}>customer confirms</Strip>
      <Thread from={[1330, 470]} to={[1660, 330]} bend={0.1} width={8} arrow at={cue(2, 1.1)} />
      <Put x={1190} y={480} at={cue(2, 0.1)} style={lift}><ModelHead size={280} /></Put>
      {[0, 1, 2].map((i) => <Put key={i} x={1480 + i * 105} y={560 - i * 10} at={cue(2, 0.9 + i * 0.2)} style={lift}><Coin size={95} /></Put>)}
      <Strip x={1370} y={800} size={48} tone="red" tilt={1} at={cue(2, 1.6)}>pays on its own</Strip>
    </>
  );
};

const FourYes: FC = () => {
  const { cue } = useScene();
  const items = ['Steps depend on the order', 'Worth the cost', 'The model can do it', 'Mistakes get caught'];
  return (
    <>
      <Checklist x={690} y={480} w={960} size={56} at={0} items={items.map((text, i) => ({ text, ok: true, at: cue(0, 0.5 + i * 0.45) }))} />
      <Strip x={690} y={830} size={48} tone="green" tilt={-1} at={cue(0, 2.5)}>the order assistant</Strip>
      <Put x={1510} y={500} at={cue(1, 0.3)} tilt={4} style={lift}><Report size={380} /></Put>
      <Strip x={1510} y={830} size={48} tone="red" tilt={1} at={cue(1, 1.2)}>and this one?</Strip>
    </>
  );
};

const PlainCode: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Put x={360} y={490} at={0} tilt={-3} style={lift}><Report size={350} /></Put>
      <Put x={960} y={440} at={cue(0, 2)} dimAt={cue(1, 0.6)} style={lift}><ModelHead size={280} /></Put>
      <Strike x={960} y={450} w={380} at={cue(1, 0.3)} tilt={-35} />
      <Note x={960} y={690} size={42} at={cue(0, 2.4)}>a job for a model?</Note>
      <Put x={1520} y={460} at={cue(1, 1)} style={lift}><CodeLaptop size={470} /></Put>
      <Note x={1520} y={690} size={42} at={cue(1, 1.6)}>it’s arithmetic</Note>
      <Strip x={1450} y={850} size={60} tone="green" tilt={-1.5} at={cue(2, 0.9)}>exact, and free</Strip>
    </>
  );
};

const OneCall: FC = () => {
  const { cue } = useScene();
  const items: [number, ReactNode, string, number][] = [
    [340, <CodeLaptop size={430} />, 'the numbers', 0],
    [960, <ModelHead size={300} />, 'one call', cue(0, 0.5)],
  ];
  return (
    <>
      <Thread from={[570, 470]} to={[800, 470]} bend={0.12} tone="cream" width={8} arrow at={cue(0, 1.2)} />
      <Thread from={[1120, 470]} to={[1310, 470]} bend={0.12} tone="cream" width={8} arrow at={cue(1, 0)} />
      {items.map(([x, art, name, at]) => <div key={name}><Put x={x} y={490} at={at} style={lift}>{art}</Put><Note x={x} y={760} size={42} at={at + 6}>{name}</Note></div>)}
      <Photo x={1540} y={470} w={400} h={400} name="the owner" at={cue(1, 0.2)} tilt={2} art={<Bust size={300} colour={P.green} face="#a8744f" hair="#241a16" long />} />
      <Strip x={1480} y={850} size={46} tone="red" tilt={-1} at={cue(1, 0.7)}>a friendly sentence</Strip>
    </>
  );
};

const Answer: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Put x={450} y={620} at={-1} style={lift}><ModelHead size={330} /></Put>
      <Put x={480} y={260} at={-1} tilt={-6} style={lift}><PriceTag size={430} /></Put>
      <Checklist x={1290} y={520} w={980} size={58} at={cue(0, 2.2)} tilt={0.8} items={[
        { text: 'The steps can’t be planned', ok: true, at: cue(1, 0.2) },
        { text: 'The result is worth the cost', ok: true, at: cue(1, 1.6) },
        { text: 'The model can do the job', ok: true, at: cue(2, 0) },
        { text: 'Mistakes can be caught', ok: true, at: cue(2, 1.4) },
      ]} />
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1550} y={740} at={6} tilt={-6} style={lift}><PriceTag size={400} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: GoodAssistant, push: true },
  { Scene: SecondAgent, push: true, ground: 'night' },
  { Scene: Tokens, still: 10.1 },
  { Scene: Repeats, ground: 'blueprint' },
  { Scene: Time },
  { Scene: ChatOrCheckout },
  { Scene: TodayTomorrow, ground: 'wood', still: 7.2 },
  { Scene: TwoAsTen },
  { Scene: Judgment, ground: 'night' },
  { Scene: MoreSigns },
  { Scene: QuestionOne, ground: 'blueprint' },
  { Scene: QuestionTwo, ground: 'wood', still: 8.7 },
  { Scene: QuestionThree },
  { Scene: QuestionFour, ground: 'dark' },
  { Scene: FourYes },
  { Scene: PlainCode, ground: 'wood' },
  { Scene: OneCall, ground: 'blueprint' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 1.3',
  title: 'When is an AI agent ==worth it?==',
  Art: () => <Put x={1500} y={540} tilt={-6} style={lift}><PriceTag size={520} /></Put>,
};
