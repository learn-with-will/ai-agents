// AI Agents 13.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red signpost is the motif: the router, one board per route. Small head = the small model that sorts, big head = the one that writes.
import type { FC, ReactNode } from 'react';
import {
  Binder, Bubble, CafeSet, CodeLaptop, CookieCutter, Cup, EndCard, Entry, FACE, Guest, Half, lift, Mark, Memo, ModelHead, P, Phone, Put,
  RouteSign, RowCard, Staff, Stopwatch, Strip, Thread, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const BOARDS = [{ text: 'order' }, { text: 'complaint', left: true }, { text: 'question' }, { text: 'other', left: true }];
const LABEL = { order: P.blue, complaint: P.red, question: P.green, other: P.slate };
type Name = keyof typeof LABEL;
/** A label the sorter ties to a message. */
const Label: FC<{ name: Name; size?: number }> = ({ name, size = 64 }) => (
  <div style={{ background: LABEL[name], color: P.cream, fontFamily: FACE.serif, fontWeight: 900, fontSize: size, lineHeight: 1, padding: `${size * 0.3}px ${size * 0.6}px ${size * 0.42}px ${size * 0.9}px`, clipPath: 'polygon(9% 0, 100% 0, 100% 100%, 9% 100%, 0 50%)', whiteSpace: 'nowrap' }}>{name}</div>
);
const Dot: FC<{ children: ReactNode; colour: string; size: number }> = ({ children, colour, size }) => (
  <div style={{ width: size, height: size, borderRadius: '50%', background: colour, opacity: 0.86, display: 'flex', alignItems: 'center', justifyContent: 'center', color: P.cream, fontFamily: FACE.serif, fontWeight: 900, fontSize: size * 0.13 }}>{children}</div>
);

const Motif: FC = () => <Put x={1500} y={560} style={lift}><RouteSign size={540} boards={BOARDS.map((b) => ({ ...b }))} /></Put>;

const OneForm: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1660} y={790} at={0} style={lift}><Guest size={420} /></Put>
      <Put x={1240} y={690} at={say('the same form')} tilt={-3} style={lift}>
        <Phone size={300}><rect x="20" y="44" width="90" height="16" fill={P.slate} /><rect x="20" y="70" width="90" height="70" fill="#fff" stroke={P.slate} strokeWidth="3" /><rect x="20" y="152" width="90" height="24" rx="4" fill={P.red} /></Phone>
      </Put>
      <Put x={560} y={620} at={say('One person')} tilt={-1}><Bubble size={62} side="right">Two flat whites<br />for 9am, please.</Bubble></Put>
    </>
  );
};

const TwoMore: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={700} at={0} style={lift}><Staff size={420} colour={P.brown} /></Put>
      <Put x={560} y={270} at={say('a cold latte', -0.2)} tilt={-1}><Bubble size={56}>My latte was cold and<br />nobody said sorry.</Bubble></Put>
      <Put x={1560} y={740} at={say('And somebody')} style={lift}><Guest size={420} colour={P.leaf} /></Put>
      <Put x={1320} y={400} at={say('to know if', -0.2)} tilt={1}><Bubble size={56} side="right">Are you open<br />on Boxing Day?</Bubble></Put>
    </>
  );
};

const Needs: FC = () => {
  const say = useSay();
  const rows: [Name, number, number, ReactNode, string][] = [
    ['order', 0, say('the order assistant', -0.2), <Put key="a" x={1040} y={245} at={say('the order assistant', -0.2)} tilt={62} style={lift}><Wrench size={80} /></Put>, 'its tools'],
    ['complaint', say('The complaint'), say('an apology'), <Put key="b" x={1040} y={520} at={say('an apology')} style={lift}><Cup size={190} /></Put>, 'an apology'],
    ['question', say('and the question'), say('needs facts', -0.1), <Put key="c" x={1040} y={800} at={say('needs facts', -0.1)} style={lift}><Binder size={175} /></Put>, 'facts'],
  ];
  return (
    <>
      {rows.map(([n, at, to, art, t], i) => (
        <div key={n}>
          <Put x={420} y={245 + i * 278} at={at} style={lift}><Label name={n} size={84} /></Put>
          <Thread from={[725, 245 + i * 278]} to={[865, 245 + i * 278]} bend={0} tone="cream" width={15} arrow at={to} />
          {art}
          <Strip x={1480} y={245 + i * 278} size={66} tone="cream" tilt={i % 2 ? 1 : -1} at={to + 6}>{t}</Strip>
        </div>
      ))}
    </>
  );
};

const OnePrompt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={600} y={500} at={0} tilt={-1.5} style={lift}><Memo w={760} size={54} lines={[
        { text: 'For orders, use …' }, { text: 'For complaints, say …', at: say('all three', -0.4) }, { text: 'For questions, find …', at: say('all three') },
        { text: 'But never …', at: say('it gets long', -0.2) }, { text: 'Unless the guest …', at: say('it gets long', 0.1) }, { text: 'And always …', at: say('it gets long', 0.4) }]} /></Put>
      <Strip x={1500} y={300} size={52} tone="cream" tilt={-1} at={say('improve one')}>one part better</Strip>
      <Mark x={1105} y={290} ok size={170} at={say('improve one')} />
      <Strip x={1470} y={640} size={52} tone="red" tilt={1} at={say('another one worse', -0.3)}>another worse</Strip>
      <Mark x={1105} y={640} size={170} at={say('another one worse', -0.3)} />
    </>
  );
};

const JustSort: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={330} at={0} tilt={-2} style={lift}><Memo w={440} size={50} colour={P.stone} lines={[{ text: 'My latte' }, { text: 'was cold …' }]} /></Put>
      <Put x={360} y={690} at={say('nothing but', -0.2)} style={lift}><ModelHead size={230} /></Put>
      <Thread from={[360, 440]} to={[360, 545]} bend={0} tone="cream" width={14} arrow at={say('nothing but', -0.2)} />
      <Thread from={[500, 690]} to={[620, 690]} bend={0} tone="cream" width={14} arrow at={say('a label on', -0.3)} />
      <Put x={850} y={690} at={say('a label on', -0.1)} tilt={-2} style={lift}><Label name="complaint" size={72} /></Put>
      <Thread from={[1080, 660]} to={[1190, 560]} bend={0.1} tone="cream" width={14} arrow at={say('your code sends')} />
      <Put x={1500} y={530} at={say('your code sends')} style={lift}><RouteSign size={500} boards={BOARDS.map((b) => ({ ...b, colour: b.text === 'complaint' ? P.red : P.slate }))} /></Put>
    </>
  );
};

const SmallModel: FC = () => {
  const say = useSay();
  return (
    <>
      {Array.from({ length: 5 }, (_, i) => <Put key={i} x={330 + (i % 2) * 40} y={250 + i * 130} at={i === 0 ? 0 : say('every single', i * 0.16 - 0.4)} tilt={[-2, 1.5, -1, 2, -1.5][i]} style={lift}><Entry w={400} h={110} size={52}>message</Entry></Put>)}
      <Thread from={[610, 510]} to={[770, 510]} bend={0} width={15} arrow at={say('so that')} />
      <Put x={930} y={510} at={say('a small, fast', -0.6)} style={lift}><ModelHead size={240} /></Put>
      <Put x={1220} y={500} at={say('a small, fast', 0.3)} style={lift}><Stopwatch size={210} spin={8} /></Put>
      <Strip x={1070} y={760} size={64} tone="red" tilt={-1} at={say('a small, fast')}>small and fast</Strip>
      <Put x={1610} y={470} at={0} style={{ opacity: 0.35 }}><ModelHead size={400} colour={P.stone} /></Put>
    </>
  );
};

const FourLabels: FC = () => {
  const say = useSay();
  return (
    <>
      {(['order', 'complaint', 'question', 'other'] as Name[]).map((n, i) => <Put key={n} x={[430, 960, 430, 960][i]} y={[340, 340, 580, 580][i]} at={say(['order,', 'complaint,', 'question and', 'and other'][i], i === 3 ? 0.2 : 0)} tilt={[-1.5, 1, 1.5, -1][i]} style={lift}><Label name={n} size={86} /></Put>)}
      <Put x={1520} y={450} at={say('Structured outputs')} style={lift}><CookieCutter size={400} /></Put>
      <Strip x={1520} y={770} size={50} tone="ink" tilt={-1} at={say('Structured outputs', 0.3)}>only these four</Strip>
      <Strip x={690} y={150} size={54} tone="ink" tilt={-1} at={0}>a fixed list</Strip>
    </>
  );
};

const Define: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1430} y={400} at={say('say what each', -0.2)} tilt={1} style={lift}><RowCard head="labels" w={640} colour={P.red} rows={[{ k: 'question', v: 'asks for information', at: say('label means', -0.2) }, { k: 'other', v: 'anything else', at: say('label means', 0.3) }]} /></Put>
      <Put x={400} y={440} at={say('Without definitions', 0.1)} style={lift}><Dot size={480} colour={P.green}><span style={{ marginRight: 160 }}>question</span></Dot></Put>
      <Put x={720} y={440} at={say('question and', 0.3)} style={lift}><Dot size={480} colour={P.steel}><span style={{ marginLeft: 130 }}>other</span></Dot></Put>
      <Strip x={560} y={800} size={60} tone="cream" tilt={-1} at={say('would overlap')}>they overlap</Strip>
      <Strip x={1430} y={800} size={60} tone="red" tilt={1} at={say('a different result')}>results vary</Strip>
    </>
  );
};

const OneFunction: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={260} at={0} tilt={-1.5} style={lift}><Label name="complaint" size={76} /></Put>
      <Thread from={[400, 350]} to={[400, 460]} bend={0} tone="cream" width={14} arrow at={say('its own function')} />
      <Put x={400} y={620} at={say('its own function')} style={lift}><CodeLaptop size={420} /></Put>
      <Thread from={[640, 620]} to={[790, 620]} bend={0} tone="cream" width={14} arrow at={say('a larger model', -0.2)} />
      <Put x={1030} y={620} at={say('a larger model')} style={lift}><ModelHead size={420} /></Put>
      <Put x={1430} y={300} at={say('writing a good', -0.2)} tilt={1}><Bubble size={56}>We're sorry your<br />latte was cold.</Bubble></Put>
      <Strip x={1510} y={850} size={56} tone="red" tilt={-1} at={say('harder than')}>writing is harder</Strip>
    </>
  );
};

const ImproveOne: FC = () => {
  const say = useSay();
  return (
    <>
      {(['order', 'complaint', 'question'] as Name[]).map((n, i) => (
        <Put key={n} x={400 + i * 560} y={450} at={0} tilt={[-1.5, 1, -1][i]} dimAt={i === 1 ? undefined : say('without touching')} style={lift}>
          <RowCard head={n} w={440} colour={LABEL[n]} rows={[{ k: 'prompt' }, { k: 'rules' }, { k: 'answer' }]} />
        </Put>
      ))}
      <Put x={1190} y={600} at={say('you can work')} tilt={-28} style={lift}><Wrench size={150} colour={P.marker} /></Put>
      <Strip x={960} y={880} size={64} tone="red" tilt={-1} at={say('without touching', 0.2)}>the rest stays as it is</Strip>
    </>
  );
};

const TriedIt: FC = () => {
  const say = useSay();
  return (
    <>
      {([['Two flat whites …', 'order', 'the flat whites', 'as an order'], ['… on Boxing Day?', 'question', 'Boxing Day', 'as a question'], ['asdfgh', 'other', 'random letters', 'in other']] as const).map(([t, n, p, q], i) => {
        const to = i === 1 ? say(q) : i === 0 ? say(q) : say(q, -0.2);
        return (
          <div key={n}>
            <Put x={560} y={250 + i * 270} at={i === 0 ? say('When we tried', 0.1) : say(p)} tilt={i % 2 ? 1 : -1} style={lift}><Entry w={700} h={150} size={68}>{t}</Entry></Put>
            <Thread from={[950, 250 + i * 270]} to={[1120, 250 + i * 270]} bend={0} width={15} arrow at={to} />
            <Put x={1430} y={250 + i * 270} at={to + 5} tilt={i % 2 ? -1 : 1} style={lift}><Label name={n} size={88} /></Put>
          </div>
        );
      })}
    </>
  );
};

const TwoThings: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={430} at={0} tilt={-1.5} style={lift}><Memo w={780} size={60} lines={[{ text: 'Do you sell' }, { text: 'gift cards?' }, { text: 'Also my tea', at: say('said the tea', -0.2) }, { text: 'was cold!', at: say('said the tea', 0.1) }]} /></Put>
      <Thread from={[980, 340]} to={[1130, 300]} bend={0.1} tone="cream" width={14} arrow at={say('the label question')} />
      <Put x={1440} y={280} at={say('the label question', 0.2)} tilt={1.5} style={lift}><Label name="question" size={84} /></Put>
      <Put x={1430} y={650} at={say('so nobody')} style={lift}><Cup size={300} colour={P.marker} /></Put>
      <Mark x={1680} y={560} size={170} at={say('deal with', -0.2)} />
      <Strip x={610} y={810} size={60} tone="red" tilt={-1} at={say('deal with')}>nobody sees this part</Strip>
    </>
  );
};

const Mixed: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={270} at={0} tilt={-1} style={lift}><Memo w={900} size={56} lines={[{ text: 'Do you sell gift cards?' }, { text: 'Also my tea was cold!' }]} /></Put>
      <Strip x={480} y={500} size={54} tone="ink" tilt={-1} at={say('several labels', -0.2)}>two labels</Strip>
      <Put x={480} y={640} at={say('several labels')} tilt={-1} style={lift}><Label name="question" size={68} /></Put>
      <Put x={480} y={790} at={say('several labels', 0.3)} tilt={1} style={lift}><Label name="complaint" size={68} /></Put>
      <Strip x={960} y={690} size={60} tone="cream" tilt={0} at={say('or tell')}>or</Strip>
      <Strip x={1430} y={500} size={54} tone="ink" tilt={1} at={say('or tell', 0.2)}>one always wins</Strip>
      <Put x={1430} y={700} at={say('a complaint always')} tilt={-1} style={lift}><Label name="complaint" size={104} /></Put>
    </>
  );
};

const Invented: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={620} at={0} style={lift}><ModelHead size={420} /></Put>
      <Put x={400} y={230} at={say('reach the right', -0.3)} tilt={-1.5} style={lift}><Label name="complaint" size={72} /></Put>
      <Mark x={690} y={220} ok size={130} at={say('the right place')} />
      <Put x={1250} y={470} at={say('But the reply')} tilt={1} style={lift}><Memo w={900} size={58} colour={P.stone} lines={[{ text: "We're sorry." }, { text: "Our barista didn't", at: say('the barista', -0.2), mark: true }, { text: 'check the temperature.', at: say('the barista', -0.2), mark: true }]} /></Put>
      <Strip x={1250} y={800} size={76} tone="red" tilt={-1} at={say("couldn't know", -0.2)}>invented</Strip>
    </>
  );
};

const OneRule: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={700} y={490} at={0} tilt={-1} style={lift}><RowCard head="complaint" w={760} colour={P.red} rows={[{ k: 'apologise', v: 'and name the problem' }, { k: 'no promises', v: 'of refunds' }, { k: 'new', v: "only reasons you know", at: say("don't give"), mark: true }]} /></Put>
      <Put x={1480} y={450} at={say('one branch', -0.2)} style={lift}><RouteSign size={440} boards={BOARDS.map((b) => ({ ...b, colour: b.text === 'complaint' ? P.red : P.slate }))} /></Put>
    </>
  );
};

const NoModel: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Strip x={480} y={180} size={52} tone="cream" tilt={-1} at={0}>you might think</Strip>
        <Put x={480} y={500} at={0} style={lift}><ModelHead size={330} /></Put>
        <Strip x={480} y={830} size={54} tone="cream" tilt={1} at={say('need a model')}>always a model</Strip>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1440} y={400} at={say('the form has')} tilt={1} style={lift}><RowCard head="What is this about?" w={640} colour={P.slate} rows={[{ k: 'an order' }, { k: 'a complaint', mark: true }, { k: 'a question' }]} /></Put>
        <Strip x={1440} y={840} size={58} tone="red" tilt={-1} at={say('plain code')}>plain code sorts it</Strip>
      </Half>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={500} at={0} style={lift}><RouteSign size={520} boards={BOARDS.map((b) => ({ ...b }))} /></Put>
      <Put x={360} y={420} at={say('A small model')} style={lift}><ModelHead size={260} /></Put>
      <Strip x={360} y={650} size={52} tone="ink" tilt={-1} at={say('gives it a label')}>gives the label</Strip>
      <Put x={1560} y={300} at={say('your code picks')} style={lift}><CodeLaptop size={320} /></Put>
      <Strip x={1560} y={470} size={48} tone="ink" tilt={1} at={say('the route')}>picks the route</Strip>
      <Put x={1560} y={740} at={say('fits nowhere')} style={lift}><Staff size={300} /></Put>
      <Strip x={1560} y={950} size={48} tone="red" tilt={-1} at={say('to a person')}>takes the rest</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={640} at={6} style={lift}><RouteSign size={380} boards={BOARDS.map((b) => ({ ...b }))} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: OneForm, push: true },
  { Scene: TwoMore },
  { Scene: Needs, ground: 'wood' },
  { Scene: OnePrompt, ground: 'dark' },
  { Scene: JustSort, ground: 'night' },
  { Scene: SmallModel, ground: 'map' },
  { Scene: FourLabels },
  { Scene: Define, ground: 'blueprint' },
  { Scene: OneFunction, ground: 'night' },
  { Scene: ImproveOne, ground: 'wood' },
  { Scene: TriedIt },
  { Scene: TwoThings, ground: 'dark' },
  { Scene: Mixed, ground: 'map' },
  { Scene: Invented },
  { Scene: OneRule, ground: 'blueprint' },
  { Scene: NoModel },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 13.2',
  title: 'How does each message ==reach the right place?==',
  Art: () => <Motif />,
};
