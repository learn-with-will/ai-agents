// AI Agents 3.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red example card (message, steps, reply) is the motif; the briefing from 3.1 is a clipboard.
import type { FC, ReactNode } from 'react';
import {
  Bubble, CafeSet, Clipboard, Croissant, Cup, EndCard, Eye, FACE, Guest, Half, KitchenScale, lift, Mark, Missing, ModelHead, Muffin, Note, P, Put,
  Question, RowCard, Scone, Slip, Staff, StepCard, Strike, Strip, Tag, Thread, Ticket, useSay, useScene, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

/** The motif. */
const Example: FC<{ w: number }> = ({ w }) => <RowCard head="Example" w={w} rows={[{ k: 'Customer' }, { k: 'Steps' }, { k: 'Reply' }]} />;

const Motif: FC = () => <Put x={1500} y={550} tilt={4} style={lift}><Example w={500} /></Put>;

const Sweet: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1330} y={830} at={0} style={lift}><Guest size={330} /></Put>
      <Put x={1460} y={500} at={say('something sweet', -0.3)} tilt={-1}><Bubble size={52} w={640}>Something sweet with my coffee?</Bubble></Put>
      <Note x={1460} y={130} size={44} at={say('Your rule')}>your rule</Note>
      <Slip x={1460} y={260} size={56} w={700} tilt={1} at={say('Your rule', 0.3)}>If it’s unclear, ask one short question.</Slip>
    </>
  );
};

const Gaps: FC = () => {
  const say = useSay();
  return (
    <>
      <Slip x={960} y={300} size={86} tilt={0} at={-1}>If it’s unclear, ask one short question.</Slip>
      <Thread from={[560, 610]} to={[560, 390]} bend={0.1} width={9} arrow at={say('count as unclear')} />
      <Strip x={560} y={670} size={62} tone="red" tilt={-1.5} at={say('count as unclear')}>is this unclear?</Strip>
      <Thread from={[1340, 610]} to={[1220, 390]} bend={0.1} width={9} arrow at={say('how short')} />
      <Strip x={1360} y={670} size={62} tone="red" tilt={1.5} at={say('how short')}>how short?</Strip>
      <Slip x={960} y={890} size={80} tilt={-1} at={say('leave gaps')}>rules leave gaps</Slip>
    </>
  );
};

const Watching: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={280} y={330} at={0} style={lift}><Guest size={280} colour={P.blue} /></Put>
      <Note x={280} y={510} size={42} at={4}>new staff</Note>
      <Put x={570} y={330} at={say('by watching', -0.3)}><Eye size={170} /></Put>
      <Thread from={[680, 340]} to={[880, 460]} bend={0.1} tone="cream" width={8} arrow at={say('a colleague', -0.2)} />
      <Put x={1080} y={560} at={say('a colleague', -0.4)} style={lift}><Staff size={360} /></Put>
      <Put x={1330} y={620} at={say('serve a few')} style={lift}><Cup size={170} /></Put>
      <Put x={1600} y={560} at={say('customers')} style={lift}><Guest size={320} /></Put>
      <Put x={280} y={790} at={say('for a model', -0.8)} style={lift}><ModelHead size={250} /></Put>
      <Put x={570} y={790} at={say('for a model', -0.3)}><Eye size={170} /></Put>
      <Thread from={[680, 780]} to={[880, 670]} bend={-0.1} tone="cream" width={8} arrow at={say('for a model')} />
    </>
  );
};

const FewShot: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={500} at={0} tilt={-2} style={lift}><Clipboard size={410} colour={P.slate} /></Put>
      <Note x={400} y={820} size={46} at={5}>the prompt</Note>
      {[0, 1, 2].map((i) => <Put key={i} x={860 + i * 370} y={440} at={say('a few examples', i * 0.45)} tilt={[-2, 1.5, -1][i]} style={lift}><Example w={320} /></Put>)}
      <Strip x={1230} y={800} size={78} tone="red" tilt={-1} at={say('few-shot')}>few-shot prompt</Strip>
    </>
  );
};

const OnTheCard: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={720} y={530} at={0} tilt={-1} style={lift}>
        <RowCard head="Example" w={820} rows={[
          { k: 'Customer', v: 'Three teas, please.', at: say("customer's message", -0.3) },
          { k: 'Steps', v: 'Check the stock, then order.', at: say('the steps') },
          { k: 'Reply', v: 'Three teas are ordered. See you soon!', at: say('a reply in') },
        ]} />
      </Put>
      <Put x={1560} y={440} at={0} style={lift}><ModelHead size={330} /></Put>
      <Strip x={1540} y={760} size={48} tone="red" tilt={-1} at={say('length and tone')}>length and tone</Strip>
    </>
  );
};

const Decisions: FC = () => {
  const say = useSay();
  const at = say('take a different');
  const names = ['order', 'ask first', 'hand over', 'offer another'];
  return (
    <>
      <Put x={330} y={540} at={0} style={lift}><Guest size={330} /></Put>
      <Strip x={400} y={860} size={40} tone="cream" tilt={-1} at={say('show a decision')}>what happens next?</Strip>
      {names.map((n, i) => (
        <div key={n}>
          <Thread from={[540, 520]} to={[1090, 190 + i * 235]} bend={[0.12, 0.05, -0.05, -0.12][i]} tone="cream" width={8} arrow at={at + i * 9} />
          <Put x={1380} y={190 + i * 235} at={at + i * 9 + 6} tilt={i % 2 ? 1 : -1} style={lift}>
            <div style={{ width: 520, background: P.cream, borderLeft: `36px solid ${P.red}`, boxSizing: 'border-box', padding: '30px 0 38px', textAlign: 'center', fontFamily: FACE.serif, fontWeight: 900, fontSize: 62, lineHeight: 1.1, color: P.ink }}>{n}</div>
          </Put>
        </div>
      ))}
    </>
  );
};

/** One branch: what the customer says, what the agent looks at, and what it does. */
const Row: FC<{ y: number; text: string; at: number; look: ReactNode; lookAt: number; act: ReactNode; actAt: number; x2?: number }> = ({ y, text, at, look, lookAt, act, actAt, x2 = 1010 }) => (
  <>
    <Put x={430} y={y} at={at} tilt={-1}><Bubble size={54}>{text}</Bubble></Put>
    <Thread from={[780, y]} to={[x2 - 170, y]} bend={0.1} width={9} arrow at={lookAt - 5} />
    <Put x={x2} y={y} at={lookAt} style={lift}>{look}</Put>
    <Thread from={[x2 + 170, y]} to={[1330, y]} bend={0.1} width={9} arrow at={actAt - 5} />
    <Put x={1560} y={y} at={actAt} tilt={1} style={lift}>{act}</Put>
  </>
);

const OrderOrAsk: FC = () => {
  const say = useSay();
  return (
    <>
      <Row y={300} text="Three teas, please." at={0} lookAt={say('checks the stock')} look={<StepCard name="stock" w={270} h={280} size={44}><Cup size={150} /></StepCard>} actAt={say('orders them')} act={<Ticket size={240} label="order" sub="3 teas" />} />
      <Row y={770} text="Something sweet?" at={say('something sweet', -0.2)} lookAt={say('reads the menu')} look={<StepCard name="menu" w={270} h={300} size={44}><Clipboard size={120} colour={P.slate} /></StepCard>} actAt={say('asks which')} act={<Bubble size={54} tone="blue">Which one?</Bubble>} />
    </>
  );
};

const HandOrOffer: FC = () => {
  const say = useSay();
  return (
    <>
      <Row y={300} text="Is it nut-free?" at={0} lookAt={say('No tool', 0.2)} look={<Wrench size={120} ghost />} actAt={say('to the staff')} act={<Staff size={320} />} />
      <Row y={780} text="A mocha, please." at={say('want a mocha', -0.2)} lookAt={say('it offers', -0.3)} look={<Slip x={0} y={0} size={66}>mocha</Slip>} actAt={say('a latte')} act={<div style={{ display: 'flex', gap: 24 }}><Cup size={190} /><Cup size={190} colour={P.blue} /></div>} />
      <Strike x={1010} y={780} w={250} at={say('it offers')} />
      <Note x={1560} y={950} size={44} at={say('a latte', 0.2)}>latte or flat white?</Note>
    </>
  );
};

const OnlyText: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={450} at={0} tilt={-2} style={lift}><RowCard head="Example" w={620} rows={[{ k: 'Customer' }, { k: 'Steps', v: 'check the stock…', mark: true }, { k: 'Reply' }]} /></Put>
      <Strip x={480} y={880} size={58} tone="cream" tilt={-1} at={say('only text')}>only text</Strip>
      <Put x={1130} y={480} at={say('needs the stock', -0.4)} style={lift}><ModelHead size={300} /></Put>
      <Thread from={[1310, 460]} to={[1500, 460]} bend={0.1} width={10} arrow at={say('to make a real')} />
      <Put x={1620} y={460} at={say('to make a real', 0.2)} tilt={20} style={lift}><Wrench size={150} /></Put>
      <Strip x={1380} y={880} size={58} tone="red" tilt={1} at={say('real tool call')}>a real tool call</Strip>
    </>
  );
};

/** A prompt as one page: rules, an example, then the chat. `framed` marks off the example. */
const Page: FC<{ framed?: boolean }> = ({ framed }) => (
  <div style={{ width: 560, height: 780, background: P.cream, padding: '44px 50px', boxSizing: 'border-box' }}>
    {[0, 1, 2].map((b) => (
      <div key={b} style={{ position: 'relative', height: 218, marginBottom: 14, boxSizing: 'border-box', padding: '10px 24px', border: `10px solid ${framed && b === 1 ? P.red : 'transparent'}` }}>
        {[0.86, 0.62, 0.76, 0.5].map((l) => <div key={l} style={{ width: `${l * 100}%`, height: 16, margin: '27px 0 0', background: b === 1 && framed ? P.redInk : '#a9a390', opacity: b === 1 && framed ? 0.55 : 1 }} />)}
      </div>
    ))}
  </div>
);
const MarkOff: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={520} at={0} outAt={say('start and end')} tilt={-1} style={lift}><Page /></Put>
      <Put x={420} y={520} at={say('start and end')} enter="fade" tilt={-1} style={lift}><Page framed /></Put>
      <Strip x={860} y={500} size={50} tone="red" tilt={-1} at={say('start and end', 0.2)}>example</Strip>
      <Put x={1390} y={520} at={say('Otherwise')} tilt={1} style={lift}><Page /></Put>
      <Slip x={1390} y={400} size={62} tilt={-2} at={say('an instruction', -0.2)}>an instruction?</Slip>
      <Slip x={1390} y={680} size={62} tilt={2} at={say('the real chat', -0.3)}>the real chat?</Slip>
    </>
  );
};

const OldPrice: FC = () => {
  const say = useSay();
  const change = say('changes', -0.3);
  return (
    <>
      <Put x={380} y={430} at={0} tilt={-2} style={lift}><RowCard head="Example" w={500} rows={[{ k: 'Customer', v: 'Three teas, please.' }, { k: 'Steps' }, { k: 'Reply', v: '€6.60 in total.' }]} /></Put>
      <Put x={980} y={360} at={say('the price of tea')} outAt={change} tilt={-4} style={lift}><Tag size={380} text="€2.20" /></Put>
      <Put x={980} y={360} at={change} tilt={-4} style={lift}><Tag size={380} text="€ ?" /></Put>
      <Note x={980} y={540} size={46} at={say('the price of tea', 0.2)}>one tea today</Note>
      <Strip x={380} y={860} size={56} tone="red" tilt={-1} at={say('the old one')}>out of date</Strip>
      <Put x={1560} y={680} at={say('the model may')} style={lift}><ModelHead size={330} /></Put>
      <Put x={1430} y={360} at={say('repeat it', -0.2)} tilt={1.5}><Bubble size={56} side="right" tone="blue">€6.60 in total!</Bubble></Put>
    </>
  );
};

const Habits: FC = () => {
  const say = useSay();
  const croissants = say('everybody');
  return (
    <>
      {[0, 1, 2].map((i) => <Put key={i} x={270 + i * 370} y={390} at={say('every example', i * 0.2 - 0.2)} tilt={[-2, 1, -1][i]} style={lift}><RowCard head="Example" w={330} rows={[{ k: 'Customer' }, { k: 'Reply', v: 'A croissant?', mark: true }]} /></Put>)}
      <Put x={1560} y={430} at={0} style={lift}><ModelHead size={340} /></Put>
      <Thread from={[1200, 390]} to={[1360, 390]} bend={0.1} width={9} arrow at={say('offering', 0.4)} />
      {Array.from({ length: 6 }, (_, i) => <Put key={i} x={260 + i * 280} y={820} at={croissants + i * 5} tilt={i % 2 ? 8 : -8} style={lift}><Croissant size={210} /></Put>)}
    </>
  );
};

const EasyCases: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2, 3].map((i) => <Put key={i} x={300 + i * 440} y={330} at={i * 4} tilt={i % 2 ? 1 : -1} style={lift}><StepCard name="an order" w={330} h={360} size={46} colour={P.red}><Ticket size={150} label="order" /></StepCard></Put>)}
      <Put x={660} y={780} at={say('vague request', -0.3)}><Missing w={520} h={230} size={58}>the vague request</Missing></Put>
      <Put x={1260} y={780} at={say('allergy question', -0.3)}><Missing w={520} h={230} size={58}>the allergy question</Missing></Put>
    </>
  );
};

const TooMany: FC = () => {
  const say = useSay();
  const { frame } = useScene();
  const at = say('each example');
  const n = Math.max(0, Math.min(9, Math.floor((frame - at) / 7)));
  return (
    <>
      <Put x={560} y={810} at={0} style={lift}><KitchenScale size={420} load={0.1 + n * 0.09} /></Put>
      {Array.from({ length: 9 }, (_, i) => <Put key={i} x={560 + (i % 2) * 12} y={608 - i * 50} at={at + i * 7} tilt={i % 2 ? 1 : -1}><div style={{ width: 340, height: 42, background: P.cream, borderLeft: `40px solid ${P.red}`, boxSizing: 'border-box', boxShadow: '0 5px 8px rgba(0,0,0,.4)' }} /></Put>)}
      <Strip x={1330} y={330} size={60} tone="red" tilt={-1} at={say('request longer', -0.3)}>longer requests</Strip>
      <Put x={1330} y={620} at={say('with too many')} style={lift}><ModelHead size={300} /></Put>
      <Slip x={1330} y={880} size={62} tilt={1} at={say('copy them')}>copies too closely</Slip>
    </>
  );
};

const PickFew: FC = () => {
  const say = useSay();
  const art: [string, ReactNode][] = [['order', <Ticket size={130} label="order" />], ['ask', <Question size={110} />], ['hand over', <Staff size={190} />], ['offer', <Cup size={180} />]];
  return (
    <>
      <Put x={960} y={280} at={say('three to five', -0.2)} enter="fade"><div style={{ fontFamily: FACE.serif, fontWeight: 900, fontSize: 300, lineHeight: 1, color: P.marker, fontVariantNumeric: 'lining-nums' }}>3 to 5</div></Put>
      {art.map(([n, a], i) => <Put key={n} x={330 + i * 420} y={720} at={i === 0 ? 0 : say('that each show', i * 0.3 - 0.3)} tilt={i % 2 ? 1 : -1} style={lift}><StepCard name={n} w={350} h={360} size={50} colour={P.red}>{a}</StepCard></Put>)}
    </>
  );
};

const Without: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Strip x={450} y={130} size={54} tone="cream" tilt={-1} at={say('the same vague')}>without examples</Strip>
        <Put x={480} y={390} at={say('the model offered')} tilt={-1}><Bubble size={54} w={680}>A croissant, muffin, or something else?</Bubble></Put>
        <Put x={440} y={720} at={say('a muffin')} style={lift}><Muffin size={270} /></Put>
        <Mark x={700} y={720} size={190} at={say("doesn't sell", -0.3)} />
      </Half>
      <Half side="right" kind="paper">
        <Strip x={1400} y={130} size={54} tone="red" tilt={1} at={say('the same vague', 0.6)}>with examples</Strip>
        <Put x={1440} y={540} at={say('without them', -0.5)} tilt={2} style={lift}><Example w={420} /></Put>
      </Half>
      <Put x={960} y={940} at={6}><Bubble size={50}>Something to eat with my latte?</Bubble></Put>
    </>
  );
};

const OneRun: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={580} at={0} style={lift}><ModelHead size={330} /></Put>
      <Put x={1030} y={230} at={say('asked which')} tilt={-1}><Bubble size={58} tone="blue">Which pastry or snack would you like?</Bubble></Put>
      <Mark x={1710} y={230} ok size={130} at={say("they'd like")} />
      <Strip x={420} y={870} size={54} tone="cream" tilt={-1} at={say('One run')}>one run</Strip>
      {[0, 1, 2].map((i) => <Put key={i} x={880 + i * 350} y={640} at={say('repeat it', i * 0.25 - 0.2)} tilt={i % 2 ? 1.5 : -1.5} style={lift}><StepCard name="again" w={290} h={300} size={48} colour={P.marker}><Question size={90} /></StepCard></Put>)}
      <Strip x={1230} y={910} size={60} tone="red" tilt={1} at={say('before you decide')}>then decide</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={460} at={-1} tilt={-2} style={lift}><Clipboard size={380} colour={P.slate} /></Put>
      <Put x={960} y={460} at={-1} tilt={3} style={lift}><Example w={410} /></Put>
      <Put x={1570} y={480} at={-1} style={lift}><ModelHead size={350} /></Put>
      <Strip x={380} y={810} size={52} tilt={-1} at={say('Your rules')}>cover the job</Strip>
      <Strip x={1010} y={810} size={48} tone="red" tilt={1} at={say('varied examples')}>show how to decide</Strip>
      <Thread from={[1200, 450]} to={[1370, 450]} bend={0.1} width={9} arrow at={say('show it how')} />
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1590} y={680} at={6} tilt={4} style={lift}><Example w={340} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Sweet, push: true },
  { Scene: Gaps, still: 6.4 },
  { Scene: Watching, ground: 'wood', still: 6.2 },
  { Scene: FewShot, ground: 'night', still: 7.4 },
  { Scene: OnTheCard, still: 7.9 },
  { Scene: Decisions, ground: 'blueprint', still: 7.2 },
  { Scene: OrderOrAsk, ground: 'wood', still: 9.6 },
  { Scene: HandOrOffer, ground: 'map', still: 8.9 },
  { Scene: OnlyText, ground: 'dark', still: 7.6 },
  { Scene: MarkOff, still: 9.4 },
  { Scene: OldPrice, ground: 'night', still: 10.4 },
  { Scene: Habits, still: 8 },
  { Scene: EasyCases, ground: 'wood', still: 7.2 },
  { Scene: TooMany, still: 9 },
  { Scene: PickFew, ground: 'blueprint', still: 5.8 },
  { Scene: Without, still: 9.9 },
  { Scene: OneRun, ground: 'wood', still: 7.6 },
  { Scene: Answer, still: 9.7 },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 3.2',
  title: 'Why show an agent ==examples?==',
  Art: () => <Put x={1500} y={550} tilt={4} style={lift}><Example w={500} /></Put>,
};
