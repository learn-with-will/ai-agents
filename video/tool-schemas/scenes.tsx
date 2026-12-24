// AI Agents 4.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red order form is the schema, drawn as a form to fill in, and the motif.
import type { FC, ReactNode } from 'react';
import {
  Bubble, CafeSet, Clipboard, CodeLaptop, Croissant, EndCard, FACE, Figure, Half, lift, Lock, Magnifier, Mark, ModelHead, Note, P, Put,
  RowCard, Scone, Slip, StepCard, Strike, Strip, TerminalWindow, Thread, Ticket, useSay, useScene,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

/** The motif: an order form with a box for the item and one for the quantity. */
const Form: FC<{ w: number; item?: ReactNode; quantity?: ReactNode }> = ({ w, item, quantity }) => {
  const s = w / 500;
  const field = (k: string, v: ReactNode) => (
    <div style={{ padding: `${20 * s}px ${36 * s}px 0` }}>
      <div style={{ fontFamily: FACE.sans, fontWeight: 800, fontSize: Math.max(28, 36 * s), color: P.redInk }}>{k}</div>
      <div style={{ height: 92 * s, marginTop: 8 * s, border: `${5 * s}px solid ${P.ink}`, background: '#fff', boxSizing: 'border-box', padding: `0 ${18 * s}px`, display: 'flex', alignItems: 'center', fontFamily: FACE.type, fontSize: 52 * s, color: P.ink, whiteSpace: 'nowrap' }}>{v}</div>
    </div>
  );
  return (
    <div style={{ width: w, background: P.cream, paddingBottom: 38 * s }}>
      <div style={{ background: P.red, color: P.cream, fontFamily: FACE.serif, fontWeight: 900, fontSize: 60 * s, lineHeight: 1, padding: `${20 * s}px ${36 * s}px ${26 * s}px` }}>Order</div>
      {field('item', item)}
      {field('quantity', quantity)}
    </div>
  );
};
/** Text that appears in a box at `at`. */
const Ink: FC<{ at: number; children: ReactNode }> = ({ at, children }) => <span style={{ opacity: useScene().frame >= at ? 1 : 0 }}>{children}</span>;
const OrderArt = <Ticket size={130} label="order" />;

const Motif: FC = () => <Put x={1500} y={550} tilt={4} style={lift}><Form w={520} /></Put>;

const TwoMore: FC = () => {
  const say = useSay();
  const card = (n: string, art: ReactNode) => <StepCard name={n} w={300} h={290} size={46} colour={P.red}>{art}</StepCard>;
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1320} y={290} at={say('read the menu')} tilt={-2} style={lift}>{card('menu', <Clipboard size={120} colour={P.slate} />)}</Put>
      <Mark x={1480} y={400} ok size={100} at={say('read the menu', 0.4)} />
      <Put x={1320} y={690} at={say('check the stock')} tilt={1.5} style={lift}>{card('stock', <Scone size={200} />)}</Put>
      <Put x={1650} y={690} at={say('place an order')} tilt={-1.5} style={lift}>{card('order', OrderArt)}</Put>
    </>
  );
};

const NeedInputs: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={300} at={0} tilt={-1} style={lift}><StepCard name="stock" w={380} h={340} size={50}><Scone size={260} /></StepCard></Put>
      <Thread from={[640, 300]} to={[820, 300]} bend={0} tone="cream" width={9} at={say('takes an item')} />
      <Slip x={1010} y={300} size={80} tilt={-1} at={say('takes an item')}>item</Slip>
      <Put x={420} y={750} at={4} tilt={1} style={lift}><StepCard name="order" w={380} h={340} size={50}>{OrderArt}</StepCard></Put>
      <Thread from={[640, 750]} to={[820, 750]} bend={0} tone="cream" width={9} at={say('an order takes', 0.4)} />
      <Slip x={1010} y={750} size={80} tilt={1} at={say('an order takes', 0.6)}>item</Slip>
      <Slip x={1420} y={750} size={80} tilt={-1.5} tone="red" at={say('a quantity')}>quantity</Slip>
    </>
  );
};

const WholeNumber: FC = () => {
  const say = useSay();
  const big = (t: string) => <div style={{ width: 340, height: 210, background: P.cream, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FACE.mono, fontWeight: 700, fontSize: 92, color: P.ink }}>{t}</div>;
  return (
    <>
      <Put x={420} y={500} at={0} style={lift}><CodeLaptop size={500} /></Put>
      <Note x={420} y={760} size={46} at={5}>quantity: a whole number</Note>
      <Put x={1230} y={230} at={say('whole number')} tilt={-1} style={lift}>{big('2')}</Put>
      <Mark x={1540} y={230} ok size={150} at={say('whole number', 0.3)} />
      <Put x={1230} y={530} at={say('the word two')} tilt={1} style={lift}>{big('"two"')}</Put>
      <Mark x={1540} y={530} size={150} at={say('the word two', 0.3)} />
      <Put x={1230} y={830} at={say('no quantity')} tilt={-1} style={lift}>{big('')}</Put>
      <Mark x={1540} y={830} size={150} at={say('no quantity', 0.3)} />
    </>
  );
};

const AForm: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={620} y={530} at={say('something like a form', -0.3)} tilt={-2} style={lift}><Form w={600} /></Put>
      <Put x={1520} y={370} at={0} style={lift}><ModelHead size={340} /></Put>
      <Slip x={1450} y={720} size={88} tilt={1} at={say('JSON Schema')}>JSON Schema</Slip>
      <Note x={1450} y={870} size={44} at={say('a standard format')}>a standard format</Note>
    </>
  );
};

const FormSays: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={600} y={530} at={0} tilt={-1} style={lift}><Form w={620} /></Put>
      <Thread from={[1130, 460]} to={[925, 465]} bend={0} tone="cream" width={9} arrow at={say('is text')} />
      <Slip x={1330} y={455} size={78} tilt={-1} at={say('is text')}>text</Slip>
      <Thread from={[1130, 700]} to={[925, 695]} bend={0} tone="cream" width={9} arrow at={say('is a whole')} />
      <Slip x={1410} y={700} size={78} tilt={1} at={say('is a whole')}>whole number</Slip>
      <Strip x={1370} y={920} size={62} tone="red" tilt={-1} at={say('both are required')}>both required</Strip>
    </>
  );
};

const Describe: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={620} y={600} at={0} tilt={-1} style={lift}>
        <div style={{ width: 900, background: P.cream, borderTop: `24px solid ${P.red}`, padding: '36px 50px 56px', boxSizing: 'border-box' }}>
          <div style={{ fontFamily: FACE.sans, fontWeight: 800, fontSize: 64, color: P.redInk }}>item</div>
          <div style={{ height: 150, marginTop: 14, border: `8px solid ${P.ink}`, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 34px', fontFamily: FACE.type, fontSize: 88, color: P.ink }}><Ink at={say('a good value', -0.3)}>latte</Ink></div>
        </div>
      </Put>
      <Slip x={640} y={245} size={58} w={720} tilt={1} at={say('short description')}>“A menu item, for example latte.”</Slip>
      <Put x={1540} y={560} at={say('The model reads', -0.2)} style={lift}><ModelHead size={360} /></Put>
      <Thread from={[1330, 400]} to={[1110, 280]} bend={0.1} width={9} arrow at={say('The model reads')} />
      <Mark x={900} y={650} ok size={110} at={say('a good value')} />
    </>
  );
};

const Hint: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={540} at={-1} tilt={-2} style={lift}><Form w={540} item="latte" /></Put>
      <Slip x={790} y={850} size={84} tilt={-12} tone="red" at={say('get it wrong', -0.4)}>two?</Slip>
      <Put x={1440} y={450} at={0} style={lift}><ModelHead size={360} /></Put>
      <Strip x={1440} y={790} size={66} tone="cream" tilt={1} at={say('strong hint')}>a strong hint</Strip>
    </>
  );
};

const Strict: FC = () => {
  const say = useSay();
  const lock = say('strict mode');
  return (
    <>
      <Put x={500} y={500} at={0} tilt={-1} style={lift}><Form w={500} item="latte" quantity="2" /></Put>
      <Put x={745} y={720} at={lock} style={lift}><Lock size={190} /></Put>
      <Strip x={500} y={920} size={62} tone="red" tilt={-1} at={lock}>strict mode</Strip>
      {[P.blue, P.slate, P.stone].map((c, i) => (
        <Put key={c} x={1420} y={210 + i * 310} at={say("They don't", i * 0.2 - 0.2)} style={lift}><ModelHead size={210} colour={c} /></Put>
      ))}
      {[0, 1].map((i) => <Put key={i} x={1660} y={225 + i * 310} at={say("don't all", 0.3 + i * 0.2)} style={lift}><Lock size={110} /></Put>)}
      <Mark x={1660} y={840} size={130} at={say('offer it')} />
    </>
  );
};

const Shape: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={390} at={0} style={lift}><Lock size={230} /></Put>
        <Slip x={480} y={740} size={82} tilt={-1.5} at={say('the inputs')}>correct inputs?</Slip>
        <Strike x={480} y={740} w={720} at={say('all you know')} />
      </Half>
      <Half side="right" kind="paper">
        <Put x={1430} y={430} at={say('all you know')} tilt={1} style={lift}><Form w={440} /></Put>
        <Strip x={1430} y={850} size={58} tone="red" tilt={-1} at={say('right shape')}>only the right shape</Strip>
      </Half>
    </>
  );
};

const FourHundred: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={520} at={-1} tilt={-1} style={lift}><Form w={620} item={<Ink at={say('four hundred', -0.1)}>lattes</Ink>} quantity={<Ink at={say('four hundred')}>400</Ink>} /></Put>
      <Strip x={1370} y={190} size={60} tone="green" tilt={-1} at={say('fits the form')}>fits the form</Strip>
      <Mark x={970} y={460} size={120} at={say('is called lattes')} />
      <Slip x={1400} y={460} size={66} tilt={-1} at={say('nothing on the')}>not on the menu</Slip>
      <Mark x={970} y={700} size={120} at={say("doesn't have")} />
      <Slip x={1400} y={700} size={66} tilt={1} at={say("doesn't have")}>not 400 of anything</Slip>
    </>
  );
};

const CodeChecks: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={470} y={500} at={0} style={lift}><CodeLaptop size={560} /></Put>
      <Put x={690} y={630} at={say('has to check', -0.3)} tilt={-6} style={lift}><Magnifier size={260} colour={P.marker} /></Put>
      <Put x={1390} y={340} at={say('the item exists')} tilt={-1}><Bubble size={70}>Is it on the menu?</Bubble></Put>
      <Put x={1390} y={690} at={say('enough of it')} tilt={1}><Bubble size={70}>Is enough left?</Bubble></Put>
    </>
  );
};

const Dispatcher: FC = () => {
  const say = useSay();
  const pick = say('picks the right');
  const names: [string, ReactNode][] = [['menu', <Clipboard size={78} colour={P.slate} />], ['stock', <Scone size={135} />], ['order', <Ticket size={86} label="order" />]];
  return (
    <>
      <Put x={280} y={530} at={0} tilt={-1} style={lift}><RowCard head="Tool call" w={350} colour={P.blue} rows={[{ k: 'Name', v: 'stock', mark: true }, { k: 'Inputs', v: 'scone' }]} /></Put>
      <Thread from={[470, 530]} to={[600, 530]} bend={0} width={9} arrow at={say('lands in')} />
      <Put x={880} y={530} at={say('one function')} style={lift}>
        <div style={{ width: 480, height: 250, background: P.slate, borderTop: `22px solid ${P.red}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FACE.serif, fontWeight: 900, fontSize: 76, color: P.cream }}>dispatcher</div>
      </Put>
      {names.map(([n, art], i) => <Put key={n} x={1580} y={210 + i * 320} at={say('looks at', i * 0.15 - 0.3)} style={lift}><StepCard name={n} w={280} h={260} size={42} colour={i === 1 ? P.red : P.slate}>{art}</StepCard></Put>)}
      <Thread from={[1140, 530]} to={[1420, 530]} bend={0} width={12} arrow at={pick} />
      <Strip x={880} y={800} size={48} tone="red" tilt={-1} at={say("tool's name", -0.2)}>goes by the name</Strip>
    </>
  );
};

const Twenty: FC = () => {
  const say = useSay();
  return (
    <>
      <Figure x={340} y={290} to={20} at={say('twenty')} dur={14} size={280} tone="cream" />
      <Note x={340} y={490} size={46} at={say('twenty', 0.2)}>ordered</Note>
      {Array.from({ length: 12 }, (_, i) => <Put key={i} x={760 + (i % 4) * 270} y={210 + Math.floor(i / 4) * 160} at={say('there are twelve', i * 0.05)} tilt={i % 2 ? 4 : -4} style={lift}><Croissant size={200} /></Put>)}
      <Note x={1165} y={655} size={46} at={say('there are twelve', 0.6)}>12 in stock</Note>
      <Put x={960} y={850} at={say('writes back')} tilt={-1} style={lift}>
        <div style={{ width: 1000, background: P.cream, borderLeft: `40px solid ${P.green}`, boxSizing: 'border-box', padding: '40px 50px', fontFamily: FACE.type, fontSize: 68, color: P.ink }}>Only 12 croissant left.</div>
      </Put>
    </>
  );
};

const UsableAnswer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={390} at={0} style={lift}><CodeLaptop size={420} colour={P.stone} /></Put>
      <Mark x={360} y={350} size={230} at={say('raised an error')} />
      <Note x={360} y={620} size={46} at={say('raised an error')}>an error</Note>
      <Put x={900} y={390} at={say('As plain text')} tilt={-1} style={lift}><div style={{ width: 420, background: P.cream, borderLeft: `28px solid ${P.green}`, boxSizing: 'border-box', padding: '34px 30px', fontFamily: FACE.type, fontSize: 48, lineHeight: 1.25, color: P.ink }}>Only 12 croissant left.</div></Put>
      <Thread from={[1130, 390]} to={[1310, 390]} bend={0.1} width={10} arrow at={say('the model can use', -0.2)} />
      <Put x={1520} y={390} at={say('the model can use')} style={lift}><ModelHead size={330} /></Put>
      <Put x={1250} y={800} at={say('customer finds')} tilt={-1}><Bubble size={62} side="right" tone="blue">We have 12 left. Shall I order those?</Bubble></Put>
    </>
  );
};

const NoModel: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={740} y={520} at={0} tilt={-0.6} style={lift}>
        <TerminalWindow w={1100} h={520} title="try_tools.py" size={58}>
          <Ink at={say('Ask your function')}>{'check stock: mocha\n'}</Ink>
          <Ink at={say('it should tell')}><span style={{ color: P.marker }}>{"\n'mocha' is not\non the menu."}</span></Ink>
        </TerminalWindow>
      </Put>
      <Put x={1580} y={480} at={0} dimAt={say('without a model')} style={lift}><ModelHead size={300} /></Put>
      <Strip x={1580} y={760} size={48} tone="red" tilt={1} at={say('without a model')}>not needed</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={430} at={-1} tilt={-1} style={lift}><Form w={440} item={<Ink at={say('what to send')}>latte</Ink>} quantity={<Ink at={say('what to send', 0.3)}>2</Ink>} /></Put>
      <Put x={350} y={430} at={-1} style={lift}><ModelHead size={320} /></Put>
      <Put x={1570} y={430} at={-1} style={lift}><CodeLaptop size={420} /></Put>
      <Thread from={[540, 420]} to={[715, 420]} bend={0.1} width={9} arrow at={say('what to send', -0.3)} />
      <Thread from={[1200, 420]} to={[1345, 420]} bend={0.1} width={9} arrow at={say('your code checks', -0.3)} />
      <Strip x={350} y={840} size={48} tilt={-1} at={say('The schema tells')}>what to send</Strip>
      <Put x={1190} y={620} at={say('strict mode')} style={lift}><Lock size={120} /></Put>
      <Strip x={960} y={840} size={48} tilt={1} at={say('strict mode')}>held to the shape</Strip>
      <Strip x={1560} y={840} size={48} tone="red" tilt={-1} at={say('your code checks')}>values checked</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1590} y={670} at={6} tilt={4} style={lift}><Form w={360} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: TwoMore, push: true, still: 8.9 },
  { Scene: NeedInputs, ground: 'wood', still: 7.3 },
  { Scene: WholeNumber, still: 9.6 },
  { Scene: AForm, ground: 'night', still: 9 },
  { Scene: FormSays, ground: 'blueprint', still: 6.8 },
  { Scene: Describe, still: 9.6 },
  { Scene: Hint, ground: 'dark', still: 4 },
  { Scene: Strict, ground: 'wood', still: 8.3 },
  { Scene: Shape, still: 7 },
  { Scene: FourHundred, still: 9.2 },
  { Scene: CodeChecks, ground: 'blueprint' },
  { Scene: Dispatcher, ground: 'map', still: 8.3 },
  { Scene: Twenty, ground: 'wood', still: 7 },
  { Scene: UsableAnswer, still: 8.6 },
  { Scene: NoModel, ground: 'dark', still: 7.8 },
  { Scene: Answer, still: 9.8 },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 4.2',
  title: 'How does a tool get ==the right inputs?==',
  Art: () => <Put x={1500} y={550} tilt={4} style={lift}><Form w={520} /></Put>,
};
