// AI Agents 2.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red envelope is the request, and the motif.
import type { FC, ReactNode } from 'react';
import {
  Bar, Bubble, Bust, CafeSet, Carry, CodeLaptop, Coin, EndCard, FACE, Figure, FileSheet, Half, Laptop, lift, Magnifier, Mark, Marked, ModelHead, Note, P, Photo,
  Put, Scissors, Scone, Slip, StepCard, Strip, Thread, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

/** The motif: the request as a red envelope with a cream seal. */
const Request: FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size * 0.65} viewBox="0 0 200 130" style={{ display: 'block' }}>
    <rect width="200" height="130" fill={P.red} />
    <path d="M0 130l74-76M200 130l-74-76" stroke="#8a1f25" strokeWidth="4" />
    <path d="M0 0l100 76L200 0z" fill="#c2393c" stroke="#8a1f25" strokeWidth="4" strokeLinejoin="round" />
    <circle cx="100" cy="72" r="15" fill={P.cream} />
  </svg>
);
/** The counter sign. `cut` leaves only the first part of the text, torn off below it. */
const Sign: FC<{ w: number; cut?: boolean; blank?: boolean; text?: ReactNode }> = ({ w, cut, blank, text }) => (
  <div style={{ width: w, height: cut ? w * 0.52 : w * 0.78, boxSizing: 'border-box', background: '#fbf6e6', border: `${w * 0.022}px solid ${P.brown}`, borderBottomWidth: cut ? 0 : undefined, clipPath: cut ? 'polygon(0 0,100% 0,100% 84%,88% 96%,74% 82%,60% 97%,45% 84%,30% 98%,15% 85%,0 96%)' : undefined, padding: w * 0.07, textAlign: 'center', color: P.ink }}>
    {!blank && <div style={{ fontFamily: FACE.serif, fontWeight: 900, fontSize: w * 0.1, lineHeight: 1.1, color: P.redInk, whiteSpace: 'nowrap' }}>Today’s special</div>}
    {!blank && <div style={{ fontFamily: FACE.serif, fontWeight: 900, fontSize: w * 0.085, lineHeight: 1.25, marginTop: w * 0.06 }}>{text ?? (cut ? 'Pumpkin sc' : 'Pumpkin scone')}</div>}
    {!blank && !cut && !text && <div style={{ display: 'flex', justifyContent: 'center', marginTop: w * 0.06 }}><Scone size={w * 0.38} /></div>}
  </div>
);
const Lines: FC<{ c?: string; w?: number }> = ({ c = '#8f8a7a', w = 170 }) => <div>{[1, 0.75, 0.88].map((l) => <div key={l} style={{ width: w * l, height: 13, background: c, margin: '15px 0' }} />)}</div>;
const Thinking: FC<{ s?: number }> = ({ s = 150 }) => <svg width={s} height={s} viewBox="0 0 100 100"><path d="M50 8c30 0 40 18 40 36S74 82 50 82 18 66 18 48s14-24 30-24 24 10 24 22-8 18-20 18-14-6-14-14" fill="none" stroke={P.slate} strokeWidth="8" strokeLinecap="round" /></svg>;
const LocalModel: FC<{ size: number }> = ({ size }) => <Laptop size={size}><svg x="92" y="16" width="96" height="118" viewBox="0 0 200 210"><ModelHead size={200} /></svg></Laptop>;

const cards = {
  model: <StepCard name="model" w={330} h={330} size={44}><ModelHead size={170} /></StepCard>,
  instructions: <StepCard name="instructions" w={360} h={330} size={44} colour={P.green}><Lines w={230} /></StepCard>,
  message: <StepCard name="message" w={330} h={330} size={44} colour={P.red}><Scone size={210} /></StepCard>,
  text: <StepCard name="text" w={340} h={330} size={46} colour={P.red}><Lines c={P.ink} w={220} /></StepCard>,
  reasoning: <StepCard name="reasoning" w={340} h={330} size={46}><Thinking /></StepCard>,
  tool: <StepCard name="tool request" w={340} h={330} size={46} colour={P.marker}><Wrench size={80} /></StepCard>,
};

const Motif: FC = () => <Put x={1500} y={560} tilt={-7} style={lift}><Request size={500} /></Put>;

const ForCounter: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Photo x={1310} y={300} w={250} h={270} name="the owner" at={0} tilt={-3} art={<Bust size={200} colour={P.green} face="#a8744f" hair="#241a16" long />} />
      <Put x={1630} y={300} at={say('a sign')} tilt={2} style={lift}><Sign w={330} blank /></Put>
      <Put x={1630} y={300} at={say("today's special")} enter="fade" tilt={2}><Sign w={330} /></Put>
      <Put x={1310} y={780} at={say('one request')} tilt={-4} style={lift}><Request size={270} /></Put>
      <Thread from={[1465, 780]} to={[1560, 780]} bend={0.1} width={8} arrow at={say('to a model')} />
      <Put x={1690} y={770} at={say('to a model')} style={lift}><ModelHead size={210} /></Put>
    </>
  );
};

const Again: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={500} at={0} style={lift}><CodeLaptop size={420} /></Put>
      <Put x={1560} y={490} at={say('requests like')} style={lift}><ModelHead size={330} /></Put>
      <Carry from={[600, 400]} to={[1360, 400]} at={say('requests like')} dur={44} every={24} times={6} bend={0.12}><Request size={170} /></Carry>
      <Strip x={960} y={200} size={50} tone="red" tilt={-1} at={say('what goes in')}>what goes in</Strip>
      <Thread from={[1360, 640]} to={[620, 640]} bend={0.1} tone="cream" width={8} arrow at={say('comes back')} />
      <Strip x={960} y={830} size={50} tone="cream" tilt={1} at={say('comes back')}>what comes back</Strip>
    </>
  );
};

const NameFirst: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={560} at={0} tilt={-4} style={lift}><Request size={620} /></Put>
      <Put x={1370} y={460} at={say('The first')} tilt={2} style={lift}><StepCard name="model" w={460} h={480} size={58}><ModelHead size={260} /></StepCard></Put>
      <Thread from={[1120, 480]} to={[870, 520]} bend={-0.1} width={8} arrow at={say('name of the model')} />
      <Strip x={1370} y={850} size={50} tilt={-1} at={say('want to answer')}>who should answer</Strip>
    </>
  );
};

const Instructions: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={480} at={0} tilt={-1.5} style={lift}>
        <StepCard name="instructions" w={760} h={560} size={52} colour={P.green}>
          <div style={{ width: 640, fontFamily: FACE.type, fontSize: 54, lineHeight: 1.3, textAlign: 'center', color: P.ink }}>You write short, friendly signs for a café counter.</div>
        </StepCard>
      </Put>
      {[0, 1, 2].map((i) => <Put key={i} x={1370 + (i % 2) * 110} y={270 + i * 150} at={say('whole conversation', -0.3 + i * 0.2)} tilt={i - 1}><Bubble size={44} w={360} side={i % 2 ? 'right' : 'left'} tone={i % 2 ? 'blue' : 'cream'}>…</Bubble></Put>)}
      <Note x={1420} y={730} size={44} at={say('whole conversation', 0.4)}>the whole conversation</Note>
      <Strip x={1420} y={870} size={58} tone="red" tilt={-1} at={say('system prompt')}>system prompt</Strip>
    </>
  );
};

const Message: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={330} at={0} tilt={-2} style={lift}>{cards.model}</Put>
      <Put x={790} y={330} at={0} tilt={1.5} style={lift}>{cards.instructions}</Put>
      <Put x={1410} y={320} at={say("user's message")} tilt={-1}><Bubble w={700} size={54}>Today’s special is a pumpkin scone. Write the sign.</Bubble></Put>
      <Put x={960} y={800} at={say('write the sign', -0.6)} tilt={-3} style={lift}><Request size={430} /></Put>
      {[[400, 540, 730, 760], [800, 540, 880, 640], [1330, 520, 1190, 720]].map(([a, b, c, d], i) => <Thread key={i} from={[a, b]} to={[c, d]} bend={i ? -0.08 : -0.12} tone="cream" width={7} arrow at={say('write the sign', i * 0.15)} />)}
    </>
  );
};

const Names: FC = () => {
  const say = useSay();
  const rows = [['Gemini', 'system_instruction', 'input'], ['OpenAI', 'instructions', 'input'], ['Claude', 'system', 'messages']];
  return (
    <>
      <Strip x={910} y={180} size={46} tone="green" at={0}>instructions</Strip>
      <Strip x={1510} y={180} size={46} tone="red" at={0}>message</Strip>
      {rows.map(([n, a, b], i) => (
        <div key={n}>
          <Slip x={340} y={370 + i * 230} size={84} tilt={i - 1} at={say('Every provider', 0.1 + i * 0.25)}>{n}</Slip>
          {[[910, a], [1510, b]].map(([x, t]) => <Note key={x} x={x as number} y={375 + i * 230} size={50} at={say('its own names', i * 0.3)}>{t}</Note>)}
        </div>
      ))}
    </>
  );
};

const ListBack: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={300} y={520} at={0} style={lift}><ModelHead size={280} /></Put>
      <Thread from={[460, 520]} to={[630, 520]} bend={0.1} tone="cream" width={8} arrow at={say('comes back')} />
      <Put x={850} y={500} at={say('the text')} tilt={-1.5} style={lift}>{cards.text}</Put>
      <Put x={1235} y={500} at={say('reasoning')} tilt={1.5} style={lift}>{cards.reasoning}</Put>
      <Put x={1620} y={500} at={say('request to run')} tilt={-1} style={lift}>{cards.tool}</Put>
      <Strip x={1235} y={820} size={52} tone="cream" tilt={-1} at={say('one of the items')}>a list of items</Strip>
    </>
  );
};

const FirstItem: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={360} at={0} style={lift}><CodeLaptop size={430} /></Put>
      <Put x={1240} y={320} at={say('first item')} tilt={-1} style={lift}>{cards.reasoning}</Put>
      <Put x={1240} y={730} at={say('first item', 0.2)} tilt={1} style={lift}>{cards.text}</Put>
      <Thread from={[630, 330]} to={[1040, 320]} bend={0.08} width={9} arrow at={say('as the answer')} />
      <Mark x={835} y={325} at={say('breaks')} size={170} />
      <Strip x={1635} y={320} size={40} tone="red" tilt={1.5} at={say('may be reasoning')}>comes first</Strip>
      <Strip x={1635} y={730} size={40} tone="green" tilt={-1.5} at={say('may be reasoning', 0.4)}>the answer</Strip>
    </>
  );
};

const FindText: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={360} at={0} dimAt={say('finds the text')} tilt={-1} style={lift}>{cards.reasoning}</Put>
      <Put x={960} y={360} at={0} tilt={1} style={lift}>{cards.text}</Put>
      <Put x={1500} y={360} at={0} dimAt={say('finds the text')} tilt={-1} style={lift}>{cards.tool}</Put>
      <Put x={1000} y={350} at={say('finds the text')} style={lift}><Magnifier size={330} /></Put>
      <Slip x={540} y={740} size={64} tilt={-1.5} at={say('have a shortcut', -0.3)}>Gemini and OpenAI</Slip>
      <Note x={540} y={880} size={44} at={say('have a shortcut')}>output_text</Note>
      <Slip x={1400} y={740} size={64} tilt={1.5} at={say("With Claude's")}>Claude</Slip>
      <Note x={1400} y={880} size={44} at={say('keep the blocks')}>keep only the text blocks</Note>
    </>
  );
};

const HowEnded: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="paper">
        <Put x={480} y={430} at={0} tilt={-1.5} style={lift}><Sign w={600} /></Put>
        <Strip x={480} y={850} size={60} tone="green" tilt={-1} at={say('finished its')}>finished</Strip>
      </Half>
      <Half side="right" kind="dark">
        <Put x={1440} y={410} at={say('it was cut')} tilt={2} style={lift}><Sign w={600} cut /></Put>
        <Strip x={1440} y={850} size={60} tone="red" tilt={1} at={say('it was cut', 0.3)}>cut off</Strip>
        <Note x={1440} y={680} size={44} at={say('cap on length')}>hit the length cap</Note>
      </Half>
    </>
  );
};

const HalfAnswer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={720} y={500} at={0} tilt={-1.5} style={lift}><Sign w={860} text="Pumpkin scone with a warm" /></Put>
      <Put x={930} y={755} at={say('so check')} style={lift}><Magnifier size={330} colour={P.slate} /></Put>
      <Strip x={1520} y={360} size={56} tone="green" tilt={-1} at={say('look complete')}>looks fine…</Strip>
      <Strip x={1520} y={530} size={56} tone="red" tilt={1} at={say('how the reply ended')}>check first</Strip>
    </>
  );
};

const LocalReply: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={460} y={520} at={0} style={lift}><LocalModel size={600} /></Put>
      <Strip x={460} y={880} size={48} tone="cream" tilt={-1} at={say('twenty tokens')}>cap: 20 tokens</Strip>
      <Put x={1320} y={380} at={say('the reply came')} tilt={1}><Bubble w={640} size={90}>&nbsp;</Bubble></Put>
      <Strip x={1120} y={680} size={56} tone="green" tilt={-1} at={say('completed')}>completed</Strip>
      <Strip x={1560} y={680} size={56} tone="red" tilt={1.5} at={say('but empty')}>empty</Strip>
    </>
  );
};

const Tokens: FC = () => {
  const say = useSay();
  const bits = ['Today', "'s", 'spe', 'cial', 'is', 'a', 'pump', 'kin', 'sc', 'one'];
  const x = [230, 410, 555, 730, 875, 985, 1140, 1325, 1470, 1620];
  return (
    <>
      {bits.map((b, i) => <Slip key={i} x={x[i]} y={260} size={56} tilt={i % 2 ? 1.5 : -1.5} at={say('count of tokens', i * 0.11)}>{b}</Slip>)}
      <Note x={920} y={390} size={42} at={say('small pieces')}>tokens: small pieces of text</Note>
      <Put x={560} y={640} at={say('models read')} style={lift}><ModelHead size={210} /></Put>
      <Thread from={[230, 640]} to={[430, 640]} bend={0} width={9} arrow at={say('models read')} />
      <Strip x={440} y={850} size={56} tilt={-1} at={say('models read', 0.3)}>tokens in</Strip>
      <Put x={1310} y={640} at={say('and write')} style={lift}><ModelHead size={210} /></Put>
      <Thread from={[1440, 640]} to={[1640, 640]} bend={0} width={9} arrow at={say('and write')} />
      <Strip x={1430} y={850} size={56} tone="red" tilt={1} at={say('and write', 0.3)}>tokens out</Strip>
    </>
  );
};

const RealRun: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={440} at={0} tilt={-2} style={lift}><Sign w={680} text={<span style={{ fontSize: 36, lineHeight: 1.5, whiteSpace: "nowrap" }}>Spiced pumpkin scone<br />Sweet cinnamon, warm flavors.<br />Stop by and taste the autumn!</span>} /></Put>
      <Figure x={1360} y={400} to={382} at={say('three hundred')} dur={40} size={380} tone="marker" />
      <Strip x={1360} y={680} size={56} tone="red" tilt={-1} at={say('two tokens')}>tokens written</Strip>
      <Note x={500} y={810} size={46} at={say('about fifteen')}>about 15 words</Note>
    </>
  );
};

const ReasoningCounts: FC = () => {
  const say = useSay();
  return (
    <>
      <Bar x={160} y={400} w={1330} h={190} colour={P.blue} label="reasoning" at={say('Most of that')} dur={28} />
      <Bar x={1500} y={400} w={260} h={190} colour={P.red} label="sign" at={say('was reasoning', 0.5)} />
      <Note x={825} y={570} size={46} at={say("can't see")}>you can’t see this, but it counts</Note>
      {Array.from({ length: 7 }, (_, i) => <Put key={i} x={300 + i * 220} y={760} at={say('hosted providers', i * 0.14)} style={lift}><Coin size={140} /></Put>)}
      <Strip x={960} y={920} size={48} tone="cream" tilt={-1} at={say('both numbers')}>billed: tokens in + tokens out</Strip>
    </>
  );
};

const Cinnamon: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={700} y={500} at={0} tilt={-1} style={lift}><Sign w={900} text={<>Spiced pumpkin<br />scone<br /><Marked text="Sweet ==cinnamon,==" markAt={say('promised cinnamon')} /><br />warm flavors</>} /></Put>
      <Thread from={[1350, 470]} to={[1010, 610]} bend={-0.12} width={9} arrow at={say('nobody had', 0.2)} />
      <Strip x={1530} y={400} size={50} tone="red" tilt={1.5} at={say('nobody had')}>nobody said that</Strip>
      <Note x={1500} y={600} w={440} size={44} at={say('Chapter 3')}>chapter 3: clearer instructions</Note>
    </>
  );
};

const CapCuts: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={330} at={0} tilt={-1} style={lift}><Sign w={520} cut /></Put>
        <Put x={480} y={690} at={say('lowering the cap')} tilt={0} style={lift}><Scissors size={190} open={0.7} /></Put>
        <Strip x={480} y={920} size={50} tone="red" tilt={-1} at={say('only cuts')}>the cap just cuts</Strip>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1440} y={400} at={say('ask for one')} tilt={1}><Bubble w={680} size={66} tone="blue">One short sentence, please.</Bubble></Put>
        <Strip x={1440} y={920} size={50} tone="green" tilt={1} at={say('in your message')}>ask in the message</Strip>
        <Mark x={1440} y={700} ok size={170} at={say('in your message', 0.3)} />
      </Half>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={370} y={290} at={say('A model name')} tilt={-2} style={lift}>{cards.model}</Put>
      <Put x={770} y={290} at={say('your instructions')} tilt={1.5} style={lift}>{cards.instructions}</Put>
      <Put x={1160} y={290} at={say("the user's message")} tilt={-1.5} style={lift}>{cards.message}</Put>
      <Put x={765} y={770} at={-1} tilt={-4} style={lift}><Request size={500} /></Put>
      <Put x={1590} y={600} at={say('when the reply')} tilt={2} style={lift}><FileSheet w={320} name="reply" colour={P.green} /></Put>
      <Mark x={1600} y={690} ok size={210} at={say("it's finished")} />
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1500} y={740} at={6} tilt={-7} style={lift}><Request size={400} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: ForCounter, push: true },
  { Scene: Again, ground: 'dark', still: 7.9 },
  { Scene: NameFirst },
  { Scene: Instructions, ground: 'blueprint', still: 11.4 },
  { Scene: Message, ground: 'wood', still: 6.5 },
  { Scene: Names },
  { Scene: ListBack, ground: 'night' },
  { Scene: FirstItem },
  { Scene: FindText, ground: 'blueprint' },
  { Scene: HowEnded },
  { Scene: HalfAnswer, ground: 'wood' },
  { Scene: LocalReply, ground: 'dark' },
  { Scene: Tokens },
  { Scene: RealRun, ground: 'wood' },
  { Scene: ReasoningCounts, ground: 'night' },
  { Scene: Cinnamon },
  { Scene: CapCuts, still: 9.1 },
  { Scene: Answer, still: 10.6 },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 2.2',
  title: 'What goes into ==a request to a model?==',
  Art: () => <Put x={1510} y={620} tilt={-7} style={lift}><Request size={520} /></Put>,
};
