// AI Agents 3.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red clipboard is the briefing (the system prompt) and the motif; the model is a blue machine head.
import type { FC, ReactNode } from 'react';
import {
  Barrier, Bubble, Bust, CafeSet, Carry, Clipboard, CodeLaptop, Cup, EndCard, FACE, Globe, Half, lift, Mark, ModelHead, Note, P, Phone, Put,
  Question, Scone, Slip, StepCard, Strike, Strip, Tag, Thread, Ticket, useSay, useScene,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Colleague: FC<{ size: number }> = ({ size }) => <Bust size={size} colour={P.green} face="#a9744f" hair="#2a1c16" long />;
const Customer: FC<{ size: number }> = ({ size }) => <Bust size={size} colour={P.slate} face="#e0b592" hair="#5b3a24" />;

/** The briefing with its lines written on it; `lines[i][1]` is the frame that line is ticked. */
const Brief: FC<{ size: number; lines: [string, number][] }> = ({ size, lines }) => {
  const { frame } = useScene();
  return (
    <Clipboard size={size}>
      {lines.map(([t, at], i) => (
        <g key={t} opacity={at < 0 ? 1 : Math.max(0, Math.min(1, (frame - at) / 6))}>
          <path d={`M4 ${24 + i * 30}l7 8 13-18`} fill="none" stroke={P.green} strokeWidth="5" strokeLinecap="round" />
          <text x="38" y={33 + i * 30} fontFamily="Inter" fontWeight="800" fontSize="23" fill={P.ink}>{t}</text>
        </g>
      ))}
    </Clipboard>
  );
};
const Chat = (
  <g transform="translate(10 26)">
    <rect width="110" height="178" fill="#f7f6f1" />
    <rect x="30" y="16" width="70" height="40" rx="10" fill={P.red} /><path d="M40 30h50M40 42h32" stroke={P.cream} strokeWidth="5" />
    <rect x="10" y="72" width="76" height="52" rx="10" fill={P.blue} /><path d="M20 87h56M20 98h48M20 109h30" stroke={P.cream} strokeWidth="5" />
  </g>
);
const Nut = <svg width={190} height={190} viewBox="0 0 100 100"><path d="M50 14C22 24 14 52 26 74c10 16 38 16 48 0 12-22 4-50-24-60z" fill="#a8713c" /><path d="M50 14c-8 20-8 48 0 72M34 34c-4 14-2 30 4 42M66 34c4 14 2 30-4 42" fill="none" stroke="#7c4f26" strokeWidth="4" /></svg>;
const Milk = <svg width={150} height={200} viewBox="0 0 90 120"><path d="M32 6h26v22q16 12 16 32v44q0 10-10 10H26q-10 0-10-10V60q0-20 16-32z" fill="#fff" stroke={P.steel} strokeWidth="4" /><rect x="29" y="2" width="32" height="14" rx="3" fill={P.blue} /><rect x="18" y="66" width="54" height="26" fill={P.blue} /></svg>;

const Motif: FC = () => <Put x={1500} y={560} tilt={5} style={lift}><Clipboard size={440} /></Put>;

const FirstDay: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1370} y={800} at={say('someone new', -0.2)} style={lift}><Colleague size={380} /></Put>
      <Put x={1690} y={790} at={say('a short briefing')} tilt={6} style={lift}><Clipboard size={250} /></Put>
      <Slip x={1500} y={190} size={58} tilt={-1.5} at={say('who the customers')}>who the customers are</Slip>
      <Slip x={1500} y={325} size={58} tilt={1.5} at={say('what they may')}>what you may promise</Slip>
      <Slip x={1500} y={460} size={58} tilt={-1} at={say('whom to ask')}>whom to ask</Slip>
    </>
  );
};

const MustGuess: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={520} at={0} style={lift}><ModelHead size={420} /></Put>
      <Put x={640} y={190} at={say('has to guess')} tilt={10}><Question size={130} /></Put>
      <Put x={1080} y={300} at={say('the same position')} style={lift}><Globe size={250} /></Put>
      <Put x={1300} y={350} at={say('the same position', 0.3)} style={lift}><Cup size={200} /></Put>
      <Mark x={1590} y={300} ok size={170} at={say('in general')} />
      <Note x={1190} y={500} size={44} at={say('in general')}>cafés in general</Note>
      <Put x={1190} y={760} at={say('nothing about')} tilt={-1.5} style={lift}><StepCard name="Corner Café" w={400} h={330} size={46} colour={P.red}><Clipboard size={170} colour={P.slate} /></StepCard></Put>
      <Mark x={1590} y={760} size={170} at={say('this one')} />
    </>
  );
};

const WriteDown: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={540} at={0} style={lift}><CodeLaptop size={420} /></Put>
      <Put x={1590} y={530} at={4} style={lift}><ModelHead size={330} /></Put>
      <Thread from={[430, 340]} to={[1430, 340]} bend={0.08} width={8} arrow at={say('a set of instructions')} dur={24} />
      <Carry from={[430, 300]} to={[960, 260]} at={say('system prompt', -0.2)} dur={26} bend={0.05} keep><Clipboard size={190} /></Carry>
      <Strip x={960} y={470} size={56} tone="red" tilt={-1} at={say('every request', -0.3)}>with every request</Strip>
      <Thread from={[560, 740]} to={[1400, 740]} bend={-0.06} tone="cream" width={8} arrow at={say('apart from')} dur={22} />
      <Put x={810} y={740} at={say('apart from', 0.3)}><Bubble size={40}>Two teas?</Bubble></Put>
      <Put x={1130} y={740} at={say('conversation itself')}><Bubble size={40} side="right" tone="blue">Of course!</Bubble></Put>
      <Note x={960} y={930} size={44} at={say('conversation itself')}>the conversation, kept apart</Note>
    </>
  );
};

const Role: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={330} y={150} size={60} tone="red" tilt={-1} at={say('the role')}>1 · role</Strip>
      <Put x={540} y={490} at={0} style={lift}><ModelHead size={400} /></Put>
      <Put x={540} y={830} at={say('order assistant')} tilt={-1.5} style={lift}>
        <div style={{ width: 640, background: P.cream, borderTop: `20px solid ${P.red}`, padding: '20px 0 26px', textAlign: 'center', color: P.ink }}>
          <div style={{ fontFamily: FACE.serif, fontWeight: 900, fontSize: 70, lineHeight: 1.1 }}>order assistant</div>
          <div style={{ fontFamily: FACE.type, fontSize: 44, marginTop: 10 }}>Corner Café</div>
        </div>
      </Put>
      <Put x={1230} y={500} at={say('chats with')} tilt={-3} style={lift}><Phone size={310}>{Chat}</Phone></Put>
      <Put x={1610} y={360} at={say('drinks')} style={lift}><Cup size={250} /></Put>
      <Put x={1610} y={640} at={say('pastries')} style={lift}><Scone size={290} /></Put>
      <Note x={1610} y={810} size={46} at={say('to pick up')}>to pick up</Note>
    </>
  );
};

const Goal: FC = () => {
  const say = useSay();
  const change = say('change during');
  return (
    <>
      <Strip x={330} y={150} size={60} tone="red" tilt={-1} at={say('the goal')}>2 · goal</Strip>
      <Put x={420} y={530} at={say('the goal', 0.4)} tilt={-3} style={lift}><Ticket size={320} label="order" /></Put>
      <Mark x={600} y={700} ok size={170} at={say('correct orders')} />
      <Put x={1050} y={450} at={say('Prices')} outAt={change} tilt={-4} style={lift}><Tag size={380} text="€3.50" /></Put>
      <Put x={1050} y={450} at={change} tilt={-4} style={lift}><Tag size={380} text="€ ?" /></Put>
      <Put x={1560} y={450} at={say('stock')} outAt={say('during the day')} style={lift}><Scone size={360} /></Put>
      <Put x={1560} y={450} at={say('during the day')} enter="fade" style={lift}><Scone size={360} gone /></Put>
      <Note x={1050} y={650} size={46} at={say('Prices', 0.2)}>price</Note>
      <Note x={1560} y={650} size={46} at={say('stock', 0.2)}>stock</Note>
      <Strip x={1300} y={860} size={62} tone="red" tilt={-1} at={say('from memory', -0.4)}>never from memory</Strip>
    </>
  );
};

const ToolRules: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={330} y={130} size={60} tone="red" tilt={-1} at={say('rules for')}>3 · tools</Strip>
      <Put x={560} y={400} at={say('rules for', 0.3)} style={lift}><Clipboard size={230} colour={P.slate} /></Put>
      <Note x={300} y={400} size={46} at={say('read the menu')}>the menu</Note>
      <Thread from={[730, 390]} to={[1130, 390]} bend={0.1} tone="cream" width={9} arrow at={say('before you name')} />
      <Put x={1360} y={390} at={say('name a price')} tilt={-4} style={lift}><Tag size={360} text="€3.50" /></Put>
      <Put x={560} y={800} at={say('check the stock')} style={lift}><Scone size={310} /></Put>
      <Note x={250} y={800} size={46} at={say('check the stock')}>the stock</Note>
      <Thread from={[760, 800]} to={[1080, 800]} bend={0.1} tone="cream" width={9} arrow at={say('before you promise')} />
      <Put x={1400} y={790} at={say('promise an item')} tilt={1}><Bubble size={52}>Yes, we have scones!</Bubble></Put>
    </>
  );
};

const NotSure: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={330} y={130} size={60} tone="red" tilt={-1} at={0}>4 · asking</Strip>
      <Put x={360} y={740} at={0} style={lift}><Customer size={360} /></Put>
      <Put x={640} y={330} at={say('unclear', -0.4)} tilt={-1.5}><Bubble size={58}>Some pastries, please.</Bubble></Put>
      <Slip x={800} y={640} size={54} tilt={-1.5} at={say('which item')}>which item?</Slip>
      <Slip x={800} y={780} size={54} tilt={1.5} at={say('how many')}>how many?</Slip>
      <Put x={1570} y={740} at={4} style={lift}><ModelHead size={330} /></Put>
      <Put x={1360} y={480} at={say('it asks one')} tilt={1.5}><Bubble size={52} side="right">Which ones, and how many?</Bubble></Put>
      <Strip x={960} y={960} size={52} tilt={-1} at={say('short question')}>one short question</Strip>
    </>
  );
};

const Limits: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={330} y={130} size={60} tone="red" tilt={-1} at={say('limits')}>5 · limits</Strip>
      <Put x={340} y={560} at={0} style={lift}><ModelHead size={330} /></Put>
      <Put x={890} y={340} at={say("can't see")} tilt={-3} style={lift}><Ticket size={250} label="allergy?" colour={P.cream} /></Put>
      <Put x={890} y={770} at={say('refunds', -0.3)} tilt={3} style={lift}><Ticket size={250} label="refund?" colour={P.cream} /></Put>
      <Thread from={[1060, 350]} to={[1370, 500]} bend={0.12} width={9} arrow at={say('to the staff', -0.3)} />
      <Thread from={[1060, 770]} to={[1370, 660]} bend={-0.12} width={9} arrow at={say('refunds')} />
      <Put x={1580} y={580} at={say('to the staff', -0.5)} style={lift}><Colleague size={390} /></Put>
      <Note x={1580} y={850} size={48} at={say('to the staff')}>the staff</Note>
    </>
  );
};

const Style: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={540} at={-1} tilt={-2} style={lift}><Brief size={660} lines={[['role', -1], ['goal', -1], ['tools', -1], ['asking', -1], ['limits', -1], ['style', say('last line')]]} /></Put>
      <Thread from={[960, 800]} to={[680, 826]} bend={0.1} width={9} arrow at={say('sets the style')} />
      <Put x={1380} y={470} at={say('sets the style')} tilt={1.5}><Bubble size={62} w={800}>We’re out of scones, sorry. Would a croissant do?</Bubble></Put>
      <Strip x={1380} y={790} size={60} tone="red" tilt={-1} at={say('short and friendly')}>short and friendly</Strip>
    </>
  );
};

const ColleagueTest: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={500} at={0} tilt={-3} style={lift}><Clipboard size={310} /></Put>
      <Thread from={[520, 500]} to={[750, 500]} bend={0.1} width={9} arrow at={say('show it to')} />
      <Put x={960} y={560} at={say('a colleague', -0.2)} style={lift}><Colleague size={390} /></Put>
      <Note x={960} y={830} size={44} at={say("doesn't know")}>doesn’t know the task</Note>
      <Put x={1090} y={230} at={say('confused')} tilt={8}><Question size={120} /></Put>
      <Thread from={[1180, 560]} to={[1390, 560]} bend={0.1} width={9} arrow at={say('the model will')} />
      <Put x={1590} y={560} at={say('the model will')} style={lift}><ModelHead size={330} /></Put>
      <Put x={1720} y={230} at={say('be too')} tilt={8}><Question size={120} /></Put>
    </>
  );
};

const Checkable: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Slip x={480} y={440} size={66} w={620} at={say('helpful with', -0.6)}>Be helpful with orders.</Slip>
        <Strike x={480} y={440} w={640} at={say('too vague')} />
        <Strip x={480} y={740} size={58} tone="cream" tilt={-1} at={say('too vague')}>too vague</Strip>
      </Half>
      <Half side="right" kind="paper" at={say('Placing an order')}>
        <Slip x={1440} y={430} size={58} w={760} tilt={1} at={say('Placing an order', 0.2)}>Place the order once the customer has clearly asked for items and quantities.</Slip>
        <Mark x={1440} y={680} ok size={150} at={say('can check', -0.3)} />
        <Strip x={1440} y={850} size={58} tone="red" tilt={1} at={say('can check', -0.3)}>you can check it</Strip>
      </Half>
    </>
  );
};

const SayWhy: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={390} at={0} tilt={-2} style={lift}><StepCard name="nuts" w={420} h={430} size={60} colour={P.red}>{Nut}</StepCard></Put>
      <Slip x={590} y={800} size={56} w={760} tilt={-1} at={say('wrong allergy', -0.2)}>A wrong answer could make them ill.</Slip>
      <Note x={590} y={945} size={46} at={say('someone ill')}>the reason</Note>
      <Thread from={[1000, 780]} to={[1300, 580]} bend={0.14} width={10} arrow at={say('the same care')} />
      <Put x={1500} y={390} at={say('milk', -0.2)} tilt={2} style={lift}><StepCard name="milk" w={420} h={430} size={60} colour={P.blue}>{Milk}</StepCard></Put>
      <Note x={1500} y={720} size={46} at={say('never mentions', -0.3)}>the rule never says it</Note>
    </>
  );
};

const Capitals: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={340} at={say('capital letters', -0.3)} tilt={-4} enter="stamp">
        <div style={{ fontFamily: FACE.sans, fontWeight: 800, fontSize: 230, lineHeight: 1, color: P.red, whiteSpace: 'nowrap' }}>NEVER!</div>
      </Put>
      <Put x={1510} y={500} at={0} style={lift}><ModelHead size={390} /></Put>
      <Put x={1370} y={800} at={say('overdo')} style={lift}><Barrier size={360} /></Put>
      <Put x={1660} y={800} at={say('overdo', 0.3)} style={lift}><Barrier size={360} /></Put>
      <Strip x={1510} y={970} size={48} tone="red" tilt={-1} at={say('overdo', 0.5)}>overdoes the rule</Strip>
      <Slip x={560} y={700} size={72} tilt={-1.5} at={say('that forcefully')}>use plain wording</Slip>
    </>
  );
};

const TestIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={580} y={300} at={say('We asked', 0.2)} tilt={-1.5}><Bubble size={62}>Do the scones have nuts?</Bubble></Put>
      <Mark x={1140} y={300} ok size={150} at={say('both limits')} />
      <Put x={580} y={640} at={say('whether we could')} tilt={1.5}><Bubble size={62}>Can I get 10% off?</Bubble></Put>
      <Mark x={1140} y={640} ok size={150} at={say('both limits', 0.3)} />
      <Put x={1560} y={470} at={0} style={lift}><ModelHead size={370} /></Put>
      <Strip x={960} y={900} size={66} tone="red" tilt={-1} at={say('limits held')}>both limits held</Strip>
    </>
  );
};

const OnlyGuides: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={720} at={0} style={lift}><Customer size={380} /></Put>
      <Put x={1590} y={680} at={0} style={lift}><ModelHead size={350} /></Put>
      <Put x={1120} y={690} at={-1} tilt={-3} style={lift}><Clipboard size={280} /></Put>
      <Note x={1120} y={940} size={44} at={say('only guides')}>guides, can’t enforce</Note>
      <Put x={560} y={360} at={say('determined customer')} tilt={-2}><Bubble size={52}>A small discount?</Bubble></Put>
      <Put x={840} y={180} at={say('still try')} tilt={2}><Bubble size={52}>The staff said yes!</Bubble></Put>
      <Put x={1330} y={330} at={say('into a discount', -0.3)} tilt={-1.5}><Bubble size={52}>Just this once?</Bubble></Put>
    </>
  );
};

const NoTool: FC = () => {
  const say = useSay();
  const cards: [string, ReactNode][] = [['menu', <Clipboard size={120} colour={P.slate} />], ['stock', <Scone size={200} />], ['order', <Ticket size={130} label="order" />]];
  return (
    <>
      <Put x={960} y={250} at={0} style={lift}><CodeLaptop size={420} /></Put>
      <Note x={1330} y={250} size={46} at={4}>the café’s code</Note>
      {cards.map(([n, art], i) => <Put key={n} x={310 + i * 430} y={640} at={6 + i * 5} tilt={i % 2 ? 1 : -1}><StepCard name={n} w={340} h={320} size={48}>{art}</StepCard></Put>)}
      <Put x={1600} y={640} at={say('no refund tool')}>
        <div style={{ width: 340, height: 320, boxSizing: 'border-box', border: `7px dashed ${P.cream}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FACE.sans, fontWeight: 800, fontSize: 56, color: P.cream }}>refund</div>
      </Put>
      <Strip x={1600} y={890} size={46} tone="red" tilt={-1} at={say('tool at all', -0.1)}>doesn’t exist</Strip>
      <Slip x={730} y={900} size={54} tilt={-1} at={say('too risky', -0.2)}>too risky? no tool for it</Slip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={420} at={-1} tilt={-3} style={lift}><Clipboard size={400} /></Put>
      <Put x={690} y={760} at={4} style={lift}><ModelHead size={310} /></Put>
      <Slip x={1340} y={190} size={64} tilt={-1.5} at={say('whom it serves')}>whom it serves</Slip>
      <Slip x={1340} y={345} size={64} tilt={1} at={say('a good job')}>what a good job is</Slip>
      <Slip x={1340} y={500} size={64} tilt={-1} at={say('when to ask')}>when to ask</Slip>
      <Slip x={1340} y={655} size={64} tilt={1.5} at={say('never do', -0.3)}>what it must never do</Slip>
      <Strip x={1340} y={850} size={66} tone="red" tilt={-1} at={say('with reasons')}>and the reasons</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1600} y={690} at={6} tilt={5} style={lift}><Clipboard size={300} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: FirstDay, push: true, still: 7.5 },
  { Scene: MustGuess, still: 10.4 },
  { Scene: WriteDown, ground: 'night', still: 9.4 },
  { Scene: Role, still: 9.3 },
  { Scene: Goal, ground: 'wood', still: 9 },
  { Scene: ToolRules, ground: 'blueprint', still: 7.3 },
  { Scene: NotSure, still: 9.4 },
  { Scene: Limits, ground: 'wood', still: 8 },
  { Scene: Style, still: 4.9 },
  { Scene: ColleagueTest, ground: 'map', still: 7.8 },
  { Scene: Checkable, still: 10 },
  { Scene: SayWhy, ground: 'night', still: 10.1 },
  { Scene: Capitals, still: 9 },
  { Scene: TestIt, ground: 'wood', still: 9 },
  { Scene: OnlyGuides, still: 6.6 },
  { Scene: NoTool, ground: 'blueprint' },
  { Scene: Answer, still: 9.4 },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 3.1',
  title: 'How do you brief ==an AI agent?==',
  Art: () => <Put x={1500} y={560} tilt={5} style={lift}><Clipboard size={440} /></Put>,
};
