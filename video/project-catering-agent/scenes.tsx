// AI Agents 14.5, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red lunch box is the motif: the catering order. Red clipboard = the plan, red calculator = a check in code, green wrap = the vegan main.
import type { FC } from 'react';
import {
  Barrier, Binder, Bubble, CafeSet, Calculator, Clock, CodeLaptop, CookieCutter, EndCard, Entry, Envelope, Guest, Lemonade, lift, LoopArrow, LunchBox, Magnifier, Mark, Memo, Missing, ModelHead, Notebook,
  OrderPad, P, PlanBoard, Put, Ring, RowCard, Sandwich, Shop, SpecialsBoard, Staff, Stamp, StepCard, Strip, Thread, useSay, Wrap,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={600} tilt={-3} style={lift}><LunchBox size={530} /></Put>;

const Request: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1560} y={810} at={0} style={lift}><Guest size={400} /></Put>
      <Put x={680} y={610} at={6} tilt={-1}><Memo w={900} size={64} colour={P.red} lines={[{ text: 'Lunch for 40, Friday', at: say('lunch for forty') }, { text: '10 of them vegan', at: say('ten of them'), mark: true }, { text: 'a main, a lemonade each', at: say('with a main') }, { text: 'delivery, please', at: say('delivery please') }]} /></Put>
    </>
  );
};

const AnHour: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={520} at={0} style={lift}><Staff size={410} /></Put>
      <Put x={720} y={280} at={say('an hour', -0.1)} style={lift}><Clock size={250} spin={8} /></Put>
      <Strip x={720} y={490} size={56} tone="red" tilt={-1} at={say('an hour', 0.2)}>an hour</Strip>
      <Put x={1000} y={730} at={say('catering menu', -0.1)} tilt={-2} style={lift}><SpecialsBoard size={260} /></Put>
      <Put x={1320} y={730} at={say('the stock list', -0.1)} tilt={1}><RowCard head="Stock" w={270} colour={P.green} rows={[{ k: 'wraps' }, { k: 'fruit' }]} /></Put>
      <Put x={1630} y={730} at={say('a calculator', -0.1)} tilt={2} style={lift}><Calculator size={230} text="…" /></Put>
    </>
  );
};

const Parts: FC = () => {
  const say = useSay();
  return (
    <>
      {([['search', "There's the search", <Magnifier key="a" size={170} />], ['planner', 'the planner', <PlanBoard key="b" w={170} size={26} lines={[{ text: 'menu', tickAt: -1 }, { text: 'stock' }]} />], ['loop', 'the loop', <LoopArrow key="c" size={180} spin={1.2} />], ['quote check', 'the quote check', <Calculator key="d" size={140} text="ok" />]] as const).map(([t, p, art], i) => (
        <div key={t}>
          <Put x={300 + i * 440} y={290} at={i === 0 ? say(p, -0.3) : say(p, -0.1)} tilt={[-2, 1, -1, 2][i]}><StepCard name={t} w={340} h={320} size={48}>{art}</StepCard></Put>
          <Thread from={[300 + i * 440, 480]} to={[960 + (i - 1.5) * 110, 610]} bend={0} tone="cream" width={13} arrow at={say('joins them', i * 0.12 - 0.2)} />
        </div>
      ))}
      <Put x={960} y={780} at={0} style={lift}><CodeLaptop size={460} /></Put>
      <Strip x={1440} y={820} size={58} tone="red" tilt={1} at={say('one new file')}>one new file</Strip>
    </>
  );
};

const AgentJob: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={270} y={300} at={0} style={lift}><ModelHead size={280} /></Put>
      <Thread from={[430, 300]} to={[600, 300]} bend={0} width={13} arrow at={say('catering notes', -0.3)} />
      <Put x={770} y={320} at={say('catering notes', -0.2)} tilt={-2} style={lift}><Binder size={270} label="Notes" /></Put>
      <Thread from={[930, 320]} to={[1110, 320]} bend={0} width={13} arrow at={say('writes a plan', -0.2)} />
      <Put x={1370} y={320} at={say('writes a plan', -0.1)} tilt={1.5} style={lift}><PlanBoard w={440} size={46} lines={[{ text: 'notes', tickAt: say('writes a plan', 0.3) }, { text: 'menu', tickAt: say('the menu and') }, { text: 'stock', tickAt: say("Friday's stock") }]} /></Put>
      <Put x={420} y={780} at={say('the menu and', -0.1)}><Entry w={440} h={130} size={56} colour={P.blue}>menu</Entry></Put>
      <Put x={920} y={780} at={say("Friday's stock", -0.1)}><Entry w={440} h={130} size={56} colour={P.blue}>Friday's stock</Entry></Put>
      <Thread from={[1155, 780]} to={[1290, 780]} bend={0} width={13} arrow at={say('proposes a quote', -0.2)} />
      <Strip x={1570} y={780} size={76} tone="red" tilt={-1} at={say('proposes a quote')}>a quote</Strip>
    </>
  );
};

const CantOrder: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={420} at={0} style={lift}><Magnifier size={300} colour={P.stone} /></Put>
      <Mark x={330} y={740} ok size={160} at={say('can read')} />
      <Put x={760} y={430} at={say('and plan', -0.2)} style={lift}><PlanBoard w={350} size={44} lines={[{ text: 'notes' }, { text: 'menu' }, { text: 'stock' }]} /></Put>
      <Mark x={760} y={740} ok size={160} at={say('and plan', 0.2)} />
      <Put x={1190} y={430} at={say('that orders', -0.1)} tilt={-2} style={lift}><OrderPad w={300} /></Put>
      <Mark x={1190} y={440} size={280} at={say('that orders', 0.3)} />
      <Put x={1600} y={440} at={say('writes to a', -0.1)} tilt={3} style={lift}><Envelope size={340} /></Put>
      <Mark x={1600} y={440} size={250} at={say('writes to a', 0.3)} />
      <Strip x={1400} y={800} size={60} tone="red" tilt={-1} at={say('to a supplier')}>no such tool</Strip>
    </>
  );
};

const IntoData: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={330} at={0} tilt={-2}><Memo w={500} size={46} colour={P.blue} lines={[{ text: 'For your lunch' }, { text: 'we suggest …' }]} /></Put>
      <Put x={360} y={600} at={say("only the customer's", -0.1)} tilt={1.5}><Memo w={440} size={50} colour={P.red} lines={[{ text: 'the request' }]} /></Put>
      <Thread from={[650, 440]} to={[750, 440]} bend={0} width={15} arrow at={say('turns its answer', -0.1)} />
      <Put x={930} y={440} at={say('turns its answer')} style={lift}><CookieCutter size={310} /></Put>
      <Thread from={[1110, 440]} to={[1230, 440]} bend={0} width={15} arrow at={say('into data', -0.1)} />
      <Put x={1500} y={440} at={say('into data')} tilt={1}><RowCard head="Quote" w={460} colour={P.green} rows={[{ k: 'guests', v: '40' }, { k: 'vegan', v: '10' }]} /></Put>
      <Put x={870} y={840} at={say('cheaper than', 0.2)} tilt={-3} style={lift}><Notebook size={190} label="History" colour={P.slate} /></Put>
      <Mark x={870} y={840} size={190} at={say('whole history')} />
      <Strip x={1300} y={850} size={56} tone="red" tilt={-1} at={say('cheaper than', -0.1)}>cheaper</Strip>
    </>
  );
};

const NoPrice: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={510} at={0} tilt={-1}><RowCard head="Quote" w={620} colour={P.green} rows={[{ k: 'guests', v: '40' }, { k: 'vegan guests', v: '10' }, { k: 'lines', v: 'item, quantity' }, { k: 'notes' }]} /></Put>
      <Put x={1360} y={320} at={say('for prices', -0.1)}><Missing w={560} h={180} size={70} colour={P.red}>no prices</Missing></Put>
      <Put x={1360} y={560} at={say('or a total', -0.1)}><Missing w={560} h={180} size={70} colour={P.red}>no total</Missing></Put>
      <Strip x={1370} y={820} size={46} tone="ink" tilt={-1} at={say('get to calculate')}>the model does no sums</Strip>
    </>
  );
};

const Sums: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={510} at={0} style={lift}><Calculator size={500} text="…" /></Put>
      {([['adds up the prices', 'adds up'], ["finds what's short", "finds what's"], ['checks the quote', 'runs the check']] as const).map(([t, p], i) => <Strip key={t} x={1330} y={300 + i * 210} size={64} tone={i === 2 ? 'red' : 'cream'} tilt={i % 2 ? 1 : -1} at={say(p, -0.1)}>{t}</Strip>)}
    </>
  );
};

const Draft: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={460} at={0} tilt={-1}><RowCard head="Supplier order" w={640} colour={P.slate} rows={[{ k: 'item', v: 'vegan wrap' }, { k: 'missing', v: '4' }]} /></Put>
      <Stamp x={620} y={770} at={say('a draft order')} size={96}>draft</Stamp>
      <Put x={1120} y={530} at={say('Nothing is sent', -0.1)} style={lift}><Barrier size={300} /></Put>
      <Put x={1560} y={470} at={say('because the owner')} style={lift}><Staff size={400} /></Put>
      <Strip x={1470} y={840} size={50} tone="red" tilt={1} at={say('to approve it')}>the owner approves</Strip>
    </>
  );
};

const SixWraps: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={320} at={0}><Entry w={560} h={130} size={56} colour={P.blue}>search the notes</Entry></Put>
      <Put x={420} y={490} at={say('checked the stock')}><Entry w={560} h={130} size={50} colour={P.blue}>vegan wrap, Friday?</Entry></Put>
      <Put x={420} y={660} at={say('and found that')}><Entry w={560} h={130} size={56} colour={P.green}>6 portions</Entry></Put>
      {Array.from({ length: 10 }, (_, i) => <Put key={i} x={920 + (i % 5) * 200} y={330 + Math.floor(i / 5) * 330} at={i < 6 ? say('six vegan', i * 0.1 - 0.2) : say('ready on Friday', (i - 6) * 0.1)} style={lift}><Wrap size={150} ghost={i > 5} /></Put>)}
      <Strip x={1320} y={900} size={62} tone="red" tilt={-1} at={say('ready on Friday')}>only 6 of 10</Strip>
    </>
  );
};

const Total: FC = () => {
  const say = useSay();
  return (
    <>
      {([['10 × €6.50', 'ten wraps', <Wrap key="a" size={120} />], ['30 × €6.00', 'thirty chicken', <Sandwich key="b" size={220} />], ['40 × €2.50', 'forty lemonades', <Lemonade key="c" size={110} />]] as const).map(([t, p, art], i) => (
        <div key={t}>
          <Put x={300} y={260 + i * 260} at={i === 0 ? 0 : say(p, -0.2)} style={lift}>{art}</Put>
          <Strip x={720} y={260 + i * 260} size={70} tone="cream" tilt={i % 2 ? 1 : -1} at={say(p)}>{t}</Strip>
        </div>
      ))}
      <Thread from={[1000, 520]} to={[1180, 520]} bend={0} width={16} arrow at={say('and the code')} />
      <Put x={1470} y={500} at={say('and the code', 0.1)} style={lift}><Calculator size={420} text="345.00" /></Put>
      <Strip x={1470} y={890} size={64} tone="red" tilt={-1} at={say('adds that up', 0.4)}>€345.00</Strip>
    </>
  );
};

const FourShort: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={330} at={0} tilt={-1}><Memo w={680} size={56} colour={P.red} lines={[{ text: 'Problems:' }, { text: 'Only 6 vegan wrap', at: say('the shortage', -0.2), mark: true }, { text: 'on Friday.', at: say('the shortage', -0.2), mark: true }]} /></Put>
      {[0, 1, 2, 3].map((i) => <Put key={i} x={240 + i * 170} y={760} at={say('four missing', i * 0.12 - 0.2)} style={lift}><Wrap size={130} ghost /></Put>)}
      <Thread from={[870, 760]} to={[1130, 620]} bend={0.1} width={16} arrow at={say('go into the draft', -0.1)} />
      <Put x={1470} y={520} at={say('go into the draft')} tilt={1.5}><RowCard head="Draft" w={580} colour={P.slate} rows={[{ k: 'item', v: 'vegan wrap' }, { k: 'quantity', v: '4', mark: true }]} /></Put>
    </>
  );
};

const NotConfirmed: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={620} at={0} style={lift}><ModelHead size={360} /></Put>
      <Put x={620} y={270} at={say('delivery is confirmed', -0.2)} tilt={-1}><Bubble size={60}>Delivery is confirmed.</Bubble></Put>
      <Mark x={1110} y={280} size={180} at={say('and nobody has')} />
      <Strip x={960} y={720} size={72} tone="red" tilt={-1} at={say('confirmed anything', -0.1)}>says who?</Strip>
      <Put x={1550} y={530} at={say('but a person', -0.1)} style={lift}><Staff size={420} /></Put>
      <Strip x={1530} y={880} size={54} tone="ink" tilt={1} at={say('read the answer')}>reads it first</Strip>
    </>
  );
};

const TwoKm: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={680} y={520} at={0} style={lift}><Shop size={250} sign="Café" /></Put>
      <Ring x={680} y={520} r={360} ry={360} width={12} at={say('within two', -0.4)} />
      <Strip x={680} y={760} size={64} tone="red" tilt={-1} at={say('two kilometres')}>2 km</Strip>
      <Put x={1470} y={570} at={say('nobody asked')} style={lift}><Guest size={330} /></Put>
      <Put x={1500} y={260} at={say('where the customer', -0.1)} tilt={-1}><Bubble size={62}>Where am I?</Bubble></Put>
      <Strip x={1470} y={870} size={56} tone="ink" tilt={1} at={say('customer is', -0.1)}>nobody asked</Strip>
    </>
  );
};

const OwnWay: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={330} at={0} tilt={-1}><RowCard head="The model wrote" w={620} colour={P.blue} rows={[{ k: 'item', v: 'Vegan wraps', at: say('its own way', -0.4), mark: true }]} /></Put>
      <Put x={1420} y={330} at={say('the check knew', -0.2)} tilt={1}><RowCard head="The check knows" w={620} colour={P.red} rows={[{ k: 'item', v: 'vegan wrap' }]} /></Put>
      <Mark x={950} y={340} size={220} at={say('no such item', -0.1)} />
      <Strip x={950} y={760} size={92} tone="red" tilt={-1} at={say('no mains at all', -0.1)}>no mains at all</Strip>
    </>
  );
};

const OnlyNames: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={470} at={0} style={lift}><CookieCutter size={420} /></Put>
      <Put x={1120} y={500} at={say('the names on', -0.4)} tilt={-1}><Memo w={680} size={60} colour={P.green} lines={['vegan wrap', 'chicken sandwich', 'cheese sandwich', 'fruit cup', 'lemonade'].map((text, i) => ({ text, at: say('the names on', i * 0.15 - 0.2) }))} /></Put>
      <Mark x={1590} y={450} ok size={230} at={say('the right ones', -0.1)} />
      <Strip x={400} y={830} size={50} tone="red" tilt={-1} at={say('only accepts')}>only these names</Strip>
    </>
  );
};

const TryTwo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={400} at={say('two requests', -0.4)} tilt={-2}><Memo w={640} size={64} colour={P.blue} lines={[{ text: 'Lunch for 5', at: say('Lunch for five', -0.2) }, { text: 'tomorrow', at: say('Lunch for five', 0.2) }]} /></Put>
      <Strip x={520} y={700} size={58} tone="red" tilt={-1} at={say('too small')}>too small, too late</Strip>
      <Put x={1390} y={400} at={say('two requests', 0)} tilt={2}><Memo w={640} size={64} colour={P.blue} lines={[{ text: 'Lunch for 40,', at: say('forty vegans', -0.2) }, { text: 'all vegan', at: say('forty vegans', 0.2) }]} /></Put>
      <Strip x={1390} y={700} size={58} tone="red" tilt={1} at={say('far more wraps')}>too few wraps</Strip>
      <Put x={955} y={880} at={0} style={lift}><ModelHead size={230} /></Put>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={300} at={0} tilt={-2} style={lift}><LunchBox size={460} /></Put>
      {([['proposes', 'the agent only', <ModelHead key="a" size={250} />], ['checks', 'your code calculates', <Calculator key="b" size={200} text="345.00" />], ['decides', 'a person decides', <Staff key="c" size={250} />]] as const).map(([t, p, art], i) => (
        <div key={t}>
          <Put x={400 + i * 560} y={690} at={say(p, -0.1)} style={lift}>{art}</Put>
          <Strip x={400 + i * 560} y={905} size={60} tone={i === 2 ? 'red' : 'ink'} tilt={i % 2 ? 1 : -1} at={say(p, 0.3)}>{t}</Strip>
        </div>
      ))}
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1540} y={760} at={6} tilt={-3} style={lift}><LunchBox size={400} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Request, push: true },
  { Scene: AnHour, ground: 'wood' },
  { Scene: Parts, ground: 'blueprint' },
  { Scene: AgentJob },
  { Scene: CantOrder, ground: 'night' },
  { Scene: IntoData, ground: 'wood' },
  { Scene: NoPrice },
  { Scene: Sums, ground: 'blueprint' },
  { Scene: Draft },
  { Scene: SixWraps, ground: 'night' },
  { Scene: Total, ground: 'wood' },
  { Scene: FourShort, ground: 'dark' },
  { Scene: NotConfirmed },
  { Scene: TwoKm, ground: 'map' },
  { Scene: OwnWay, ground: 'night' },
  { Scene: OnlyNames, ground: 'wood' },
  { Scene: TryTwo },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 14.5',
  title: 'Can an agent quote ==lunch for forty?==',
  Art: () => <Motif />,
};
