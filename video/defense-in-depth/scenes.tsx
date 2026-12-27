// AI Agents 16.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red padlock is the motif: one safeguard. Four of them = the four places to check. Red hook = a hidden attack, small green head = the screening model.
import type { FC, ReactNode } from 'react';
import {
  Address, Barrier, Bubble, CafeSet, Calculator, Clipping, EndCard, Guest, Half, Hook, lift, Lock, LoopArrow, Magnifier, Mark, Memo, Missing, ModelHead, NotebookPage, Notebook, OrderPad, P, Phone, Put,
  Review, Safeguard, Strike, Strip, Thread, FACE, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Hooked: FC<{ w?: number; h?: number }> = ({ w = 380, h = 250 }) => (
  <div style={{ position: 'relative' }}>
    <Review w={w} size={w / 11.5} name={w < 360 ? '' : undefined} lines={[{ text: null }, { text: null }, { text: null }]} />
    <div style={{ position: 'absolute', right: -h * 0.16, bottom: -h * 0.3, transform: 'rotate(8deg)', ...lift }}><Hook size={h} /></div>
  </div>
);

/** Where we are: a padlock with the name of the place. */
const Place: FC<{ name: string }> = ({ name }) => (
  <>
    <Put x={290} y={410} at={0} style={lift}><Lock size={290} colour={P.red} /></Put>
    <Strip x={300} y={720} size={56} tone="red" tilt={-1} at={5}>{name}</Strip>
  </>
);

const Motif: FC = () => <Put x={1500} y={570} tilt={4} style={lift}><Lock size={430} colour={P.red} /></Put>;

const Plenty: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1500} y={790} at={0} style={lift}><ModelHead size={350} /></Put>
      <Strip x={1480} y={150} size={60} tone="cream" tilt={-1.5} at={say('step limits', -0.1)}>step limits</Strip>
      <Strip x={1480} y={262} size={60} tone="cream" tilt={1.5} at={say('checked orders', -0.1)}>checked orders</Strip>
      <Strip x={1480} y={374} size={60} tone="cream" tilt={-1} at={say('a screen for', -0.1)}>review screen</Strip>
      <Strip x={1480} y={486} size={60} tone="cream" tilt={1} at={say('a check on links', -0.1)}>link check</Strip>
      <Strip x={690} y={890} size={62} tone="red" tilt={-1} at={say('for one problem', -0.1)}>each for one problem</Strip>
    </>
  );
};

const Pile: FC = () => {
  const say = useSay();
  const card = (t: string) => <Memo w={390} size={48} colour={P.slate} lines={[{ text: t }]} />;
  return (
    <>
      <Put x={420} y={400} at={0} tilt={-9} scale={1.2}>{card('step limits')}</Put>
      <Put x={620} y={520} at={3} tilt={7} scale={1.2}>{card('link check')}</Put>
      <Put x={400} y={670} at={6} tilt={-3} scale={1.2}>{card('orders')}</Put>
      <Put x={1130} y={450} at={say('covered twice', -0.5)} tilt={-3}><Safeguard size={150} /></Put>
      <Put x={1330} y={450} at={say('covered twice', -0.3)} tilt={3}><Safeguard size={150} /></Put>
      <Strip x={1230} y={650} size={50} tone="cream" at={say('covered twice')}>twice</Strip>
      <Put x={1640} y={440} at={say("isn't covered", -0.2)}><Missing w={190} h={230} size={90}>?</Missing></Put>
      <Strip x={1640} y={650} size={50} tone="red" at={say("isn't covered")}>not at all</Strip>
    </>
  );
};

const MeetsNext: FC = () => {
  const say = useSay();
  const go = say('gets past one', -0.1);
  return (
    <>
      <Put x={640} y={480} at={0} style={lift}><Lock size={220} colour={P.red} open /></Put>
      <Put x={1130} y={480} at={say('several independent', -0.2)} style={lift}><Lock size={250} colour={P.red} /></Put>
      <Put x={1560} y={480} at={say('several independent', 0.1)} style={lift}><Lock size={250} colour={P.red} /></Put>
      <Put x={270} y={480} at={0} moveAt={go} to={[885, 480]} style={lift}><Hook size={260} colour={P.cream} /></Put>
      <Strip x={600} y={790} size={54} tone="cream" tilt={-1} at={go}>gets past one</Strip>
      <Strip x={1270} y={790} size={54} tone="red" tilt={1} at={say('meets the next', -0.1)}>meets the next</Strip>
    </>
  );
};

const FourPlaces: FC = () => {
  const say = useSay();
  const t = say('four places', -0.2);
  const spots: [number, string, ReactNode][] = [
    [300, 'input', <Bubble key="b" size={46}>2 lattes?</Bubble>],
    [750, 'tools', <ModelHead key="m" size={230} />],
    [1190, 'output', <Bubble key="r" size={46} tone="blue">3 minutes!</Bubble>],
    [1610, 'monitoring', <Notebook key="n" size={190} label="Log" />],
  ];
  return (
    <>
      {spots.map(([x, name, art], i) => (
        <div key={name}>
          <Put x={x} y={320} at={i ? say("customer's message", i * 0.35) : 0} style={lift}>{art}</Put>
          {i < 3 && <Thread from={[x + 175, 320]} to={[spots[i + 1][0] - 190, 320]} bend={0} width={12} arrow at={say("customer's message", i * 0.35 + 0.1)} />}
          <Put x={x} y={730} at={t + i * 6}><Safeguard size={170} name={name} text={50} /></Put>
        </div>
      ))}
    </>
  );
};

const Input: FC = () => {
  const say = useSay();
  return (
    <>
      <Place name="input" />
      <Put x={820} y={370} at={say('trying to steer', -0.6)} tilt={-2}><Hooked w={480} h={320} /></Put>
      <Put x={1550} y={390} at={say('A small model', -0.1)} style={lift}><ModelHead size={300} colour={P.green} /></Put>
      <Put x={1235} y={440} at={say('screens the', -0.1)} tilt={8} style={lift}><Magnifier size={230} colour={P.stone} /></Put>
      <Strip x={1540} y={690} size={48} tone="green" tilt={1} at={say('A small model', 0.1)}>a small model</Strip>
      <Strip x={820} y={720} size={62} tone="ink" tilt={-1} at={say('gets a label', -0.1)}>untrusted</Strip>
    </>
  );
};

const Misses: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={470} at={0} style={lift}><Lock size={300} colour={P.red} /></Put>
      <Put x={330} y={330} at={3} style={lift}><Hook size={260} colour={P.stone} /></Put>
      <Put x={560} y={600} at={6} style={lift}><Hook size={260} colour={P.stone} /></Put>
      <Put x={560} y={330} at={9} moveAt={say('always miss', -0.2)} to={[1500, 440]} style={lift}><Hook size={260} /></Put>
      <Strip x={1500} y={740} size={66} tone="red" tilt={-1} at={say('miss something', -0.1)}>one got past</Strip>
    </>
  );
};

const Tools: FC = () => {
  const say = useSay();
  return (
    <>
      <Place name="tools" />
      <Put x={800} y={440} at={8} style={lift}><ModelHead size={340} /></Put>
      <Put x={1410} y={400} at={say("What's the worst", -0.2)} tilt={1}><Memo w={700} size={64} colour={P.red} lines={[{ text: "What's the worst" }, { text: 'it could do?', mark: true }]} /></Put>
      <Strip x={1410} y={730} size={78} tone="red" tilt={-1} at={say('You decide', -0.1)}>you decide</Strip>
    </>
  );
};

const NoTool: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={390} y={480} at={0} tilt={-1}><Memo w={580} size={58} colour={P.slate} lines={[{ text: 'You choose' }, { text: 'its tools', at: say('its tools', -0.1) }, { text: 'how much', at: say('how much', -0.1) }, { text: 'how many steps', at: say('how many steps', -0.1) }]} /></Put>
      <Put x={1050} y={430} at={say('Even a model', -0.1)} style={lift}><ModelHead size={330} /></Put>
      <Put x={1190} y={590} at={say('been fooled', -0.2)} tilt={8} style={lift}><Hook size={230} /></Put>
      <Put x={1580} y={430} at={say("can't use", -0.1)}><Missing w={340} h={340} size={56}>no refund tool</Missing></Put>
      <Strip x={1330} y={820} size={62} tone="red" tilt={-1} at={say("it doesn't have", -0.2)}>can't use it</Strip>
    </>
  );
};

const Output: FC = () => {
  const say = useSay();
  return (
    <>
      <Place name="output" />
      <Put x={800} y={440} at={say('Before an order', -0.2)} tilt={-2} style={lift}><OrderPad w={380} lines={[{ text: '2 lattes' }, { text: '1 scone' }]} /></Put>
      <Strip x={1200} y={330} size={64} tone="ink" tilt={-1} at={say('the menu', -0.1)}>menu</Strip>
      <Mark x={1405} y={330} ok size={90} at={say('the menu', 0.2)} />
      <Strip x={1200} y={500} size={64} tone="ink" tilt={1} at={say('the stock', -0.1)}>stock</Strip>
      <Mark x={1420} y={500} ok size={90} at={say('the stock', 0.2)} />
      <Put x={1650} y={440} at={say('works out', -0.1)} tilt={3} style={lift}><Calculator size={280} text="9.80" /></Put>
      <Strip x={1200} y={760} size={54} tone="red" tilt={-1} at={say('works out', 0.1)}>checked by code</Strip>
    </>
  );
};

const Links: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={330} at={0} tilt={-1}><Bubble size={56}>Here's your badge …</Bubble></Put>
      <Put x={480} y={540} at={say('an unknown link', -0.2)} tilt={-0.6}><Address host="reviews-cdn.example" size={52} /></Put>
      <Put x={1140} y={460} at={say('stops any', 0)} style={lift}><Barrier size={400} /></Put>
      <Put x={1610} y={450} at={4} style={lift}><Guest size={350} /></Put>
      <Strip x={1140} y={780} size={64} tone="red" tilt={-1} at={say('an unknown link', 0.3)}>stopped</Strip>
    </>
  );
};

const Monitoring: FC = () => {
  const say = useSay();
  const t = say('record every step', -0.1);
  return (
    <>
      <Place name="monitoring" />
      <Put x={1200} y={480} at={8} tilt={1}>
        <NotebookPage w={940} h={620}>
          <div style={{ position: 'absolute', left: 40, top: 26, right: 30 }}>
            {['message arrives', 'reads the menu', 'checks the stock', 'reply goes out'].map((s, i) => <LogLine key={s} text={s} at={t + i * 9} mark={i === 2 ? say('let through', -0.2) : undefined} />)}
          </div>
        </NotebookPage>
      </Put>
    </>
  );
};
const LogLine: FC<{ text: string; at: number; mark?: number }> = ({ text, at, mark }) => (
  <div style={{ position: 'relative', height: 122 }}>
    {mark != null && <Put x={0} y={8} at={mark} anchor="corner" enter="fade"><div style={{ width: 760, height: 88, background: P.marker }} /></Put>}
    <Put x={14} y={20} at={at} anchor="corner" enter="fade"><div style={{ fontFamily: FACE.type, fontSize: 64, lineHeight: 1.1, color: P.ink, whiteSpace: 'nowrap' }}>{text}</div></Put>
  </div>
);

const KnownRisks: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2, 3].map((i) => <Put key={i} x={260 + (i % 2) * 280} y={330 + Math.floor(i / 2) * 340} at={i * 3}><Safeguard size={170} /></Put>)}
      <Clipping x={1260} y={470} w={840} masthead="OWASP" headline="The most important risks for agents" at={say('published lists', -0.3)} tilt={2} />
      <Strip x={1260} y={810} size={58} tone="red" tilt={-1} at={say('most important risks', -0.1)}>use it as a checklist</Strip>
    </>
  );
};

const TakeInjection: FC = () => {
  const say = useSay();
  const fails = say('the screen fails', -0.1);
  return (
    <>
      <Put x={270} y={480} at={0} style={lift}><Hook size={430} /></Put>
      <Put x={720} y={480} at={say('has a screen', -0.1)} outAt={fails}><Safeguard size={230} name="screen" text={56} /></Put>
      <Put x={720} y={480} at={fails} enter="fade" tilt={-7}><Safeguard size={230} name="screen" text={56} open colour={P.stone} /></Put>
      <Put x={1160} y={480} at={say('few tools', -0.1)}><Safeguard size={230} name="few tools" text={56} /></Put>
      <Put x={1600} y={480} at={say('a check on', -0.1)}><Safeguard size={230} name="reply check" text={56} /></Put>
      <Strip x={1380} y={820} size={64} tone="red" tilt={-1} at={say('two more', -0.1)}>still two more</Strip>
    </>
  );
};

const AtLeastTwo: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={380} y={330} size={70} tone="ink" at={0}>one risk</Strip>
      <Put x={920} y={330} at={say('at least two', -0.2)} style={lift}><Lock size={190} colour={P.red} /></Put>
      <Put x={1260} y={330} at={say('at least two', 0.1)} style={lift}><Lock size={190} colour={P.red} /></Put>
      <Mark x={1600} y={330} ok size={170} at={say('different places', 0)} />
      <Strip x={380} y={740} size={70} tone="ink" at={say('When a risk', -0.1)}>another</Strip>
      <Put x={920} y={740} at={say('has only one', -0.2)} style={lift}><Lock size={190} colour={P.red} /></Put>
      <Put x={1260} y={740} at={say('has only one', 0.2)}><Missing w={210} h={260} colour={P.ink} /></Put>
      <Strip x={1590} y={740} size={58} tone="red" tilt={-1} at={say('to add the next', -0.1)}>add here</Strip>
    </>
  );
};

const Overkill: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={380} at={0} style={lift}><ModelHead size={300} colour={P.green} /></Put>
        <Strip x={480} y={720} size={56} tone="cream" tilt={-1} at={say('the rest overkill', -0.1)}>the rest is overkill</Strip>
        <Strike x={480} y={720} w={780} at={say('But the other', 0)} />
      </Half>
      <Half side="right" kind="paper" at={say('But the other', -0.1)}>
        <Put x={1240} y={380} at={say('But the other', 0)}><Safeguard size={210} name="few tools" text={48} /></Put>
        <Put x={1640} y={380} at={say('But the other', 0.2)}><Safeguard size={210} name="reply check" text={48} /></Put>
        <Strip x={1440} y={760} size={56} tone="red" tilt={1} at={say('the screen is wrong', -0.2)}>the screen was wrong</Strip>
      </Half>
    </>
  );
};

const NewFeature: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={500} at={0} tilt={-3} style={lift}><Phone size={330}><rect x="18" y="50" width="94" height="58" rx="9" fill={P.green} /><text x="65" y="76" textAnchor="middle" fontFamily={FACE.sans} fontWeight="800" fontSize="15" fill={P.cream}>Your order</text><text x="65" y="96" textAnchor="middle" fontFamily={FACE.sans} fontWeight="800" fontSize="15" fill={P.cream}>is ready!</text></Phone></Put>
      {Array.from({ length: 8 }, (_, i) => <Put key={i} x={900 + (i % 4) * 250} y={330 + Math.floor(i / 4) * 270} at={i === 0 ? say('customers when', -0.1) : say('how many people', -0.4) + i * 3} style={lift}><Guest size={200} colour={i % 3 === 1 ? P.brown : i % 3 === 2 ? P.green : P.slate} /></Put>)}
      <Strip x={1270} y={860} size={62} tone="red" tilt={-1} at={say('the worst it could', -0.1)}>what's the worst?</Strip>
    </>
  );
};

const LookAgain: FC = () => {
  const say = useSay();
  return (
    <>
      {['input', 'tools', 'output', 'monitoring'].map((n, i) => <Put key={n} x={270 + i * 330} y={390} at={say('all four places', i * 0.12 - 0.4)}><Safeguard size={170} name={n} text={46} /></Put>)}
      <Put x={1630} y={400} at={say('again whenever', -0.1)} style={lift}><LoopArrow size={260} spin={1.2} /></Put>
      <Put x={400} y={800} at={say('add a tool', -0.1)} tilt={35} style={lift}><Wrench size={120} colour={P.marker} /></Put>
      <Strip x={680} y={800} size={56} tone="cream" tilt={-1} at={say('add a tool', 0.1)}>new tool</Strip>
      <Strip x={1290} y={800} size={56} tone="red" tilt={1} at={say('the worst case', -0.2)}>new worst case</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  const four = [['comes in', 'what comes in'], ['may do', 'the agent may do'], ['goes out', 'what goes out'], ['happened', 'what happened']] as const;
  return (
    <>
      <Put x={960} y={400} at={0} outAt={say('Check what', 0.1)} style={lift}><Lock size={330} colour={P.red} /></Put>
      <Strip x={960} y={760} size={72} tone="ink" tilt={-1} at={say('each one can', -0.1)} outAt={say('Check what', 0.1)}>can fail</Strip>
      {four.map(([n, p], i) => <Put key={n} x={300 + i * 440} y={490} at={say(p, -0.15)}><Safeguard size={270} name={n} text={62} /></Put>)}
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1580} y={600} at={6} tilt={4} style={lift}><Lock size={320} colour={P.red} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Plenty, push: true },
  { Scene: Pile, ground: 'wood' },
  { Scene: MeetsNext, ground: 'night' },
  { Scene: FourPlaces },
  { Scene: Input },
  { Scene: Misses, ground: 'dark' },
  { Scene: Tools, ground: 'blueprint' },
  { Scene: NoTool, ground: 'wood' },
  { Scene: Output },
  { Scene: Links, ground: 'map' },
  { Scene: Monitoring, ground: 'blueprint' },
  { Scene: KnownRisks, ground: 'wood' },
  { Scene: TakeInjection },
  { Scene: AtLeastTwo, ground: 'map' },
  { Scene: Overkill, ground: 'dark' },
  { Scene: NewFeature, ground: 'night' },
  { Scene: LookAgain, ground: 'blueprint' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 16.1',
  title: 'Is one safeguard ==enough for an agent?==',
  Art: () => <Motif />,
};
