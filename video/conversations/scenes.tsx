// AI Agents 2.3, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red notebook is the conversation history, and the motif.
import type { FC, ReactNode } from 'react';
import {
  Bubble, Bust, CafeSet, CodeLaptop, EndCard, Envelope, Eye, Half, Laptop, lift, Mark, ModelHead, Note, Notebook, NotebookPage, P, Photo, Put,
  Server, Slip, StepCard, Strip, Tag, Thread, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Customer: FC<{ size: number }> = ({ size }) => <Bust size={size} colour={P.blue} face="#dcae88" hair="#5b3a24" />;
const Other: FC<{ size: number }> = ({ size }) => <Bust size={size} colour={P.green} face="#a8744f" hair="#241a16" long />;
const LocalModel: FC<{ size: number }> = ({ size }) => <Laptop size={size}><svg x="92" y="16" width="96" height="118" viewBox="0 0 200 210"><ModelHead size={200} /></svg></Laptop>;
/** One line of the history. */
const Entry: FC<{ w?: number; tone?: 'user' | 'model'; size?: number; children: ReactNode }> = ({ w = 620, tone = 'user', size = 44, children }) => (
  <div style={{ width: w, boxSizing: 'border-box', background: tone === 'user' ? P.cream : P.blue, color: tone === 'user' ? P.ink : P.cream, borderLeft: `16px solid ${tone === 'user' ? P.red : P.ink}`, fontFamily: 'Inter', fontWeight: 700, fontSize: size, lineHeight: 1.2, padding: '26px 26px', boxShadow: '0 5px 10px rgba(30,22,14,.3)' }}>{children}</div>
);
const Lines: FC<{ c?: string; w?: number }> = ({ c = '#8f8a7a', w = 200 }) => <div>{[1, 0.75, 0.88].map((l) => <div key={l} style={{ width: w * l, height: 13, background: c, margin: '15px 0' }} />)}</div>;
const Thinking = <svg width={150} height={150} viewBox="0 0 100 100"><path d="M50 8c30 0 40 18 40 36S74 82 50 82 18 66 18 48s14-24 30-24 24 10 24 22-8 18-20 18-14-6-14-14" fill="none" stroke={P.slate} strokeWidth="8" strokeLinecap="round" /></svg>;

const Motif: FC = () => <Put x={1500} y={540} tilt={6} style={lift}><Notebook size={450} /></Put>;

const OneLatte: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Photo x={1290} y={800} w={240} h={250} name="a customer" at={0} tilt={-3} art={<Customer size={190} />} />
      <Put x={1690} y={790} at={say('assistant')} style={lift}><ModelHead size={210} /></Put>
      <Put x={1470} y={190} at={say('oat milk')} tilt={-1}><Bubble size={42}>Do you have oat milk?</Bubble></Put>
      <Put x={1640} y={340} at={say('hears that')} tilt={1}><Bubble size={42} side="right" tone="blue">Yes!</Bubble></Put>
      <Put x={1480} y={530} at={say('one latte')} tilt={-1}><Bubble size={42} w={560}>Great, one latte with it then. How much?</Bubble></Put>
    </>
  );
};

const WhatIsIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="paper">
        <Put x={480} y={590} at={0} style={lift}><Customer size={380} /></Put>
        <Put x={500} y={230} at={say('remember the')} tilt={-1.5}><Bubble size={56}>it = oat milk</Bubble></Put>
        <Mark x={800} y={620} ok size={150} at={say('know what')} />
        <Strip x={480} y={920} size={50} tilt={-1} at={say('remember the')}>remembers</Strip>
      </Half>
      <Half side="right" kind="night">
        <Put x={1420} y={590} at={say('A model')} style={lift}><ModelHead size={350} /></Put>
        <Put x={1450} y={230} at={say("doesn't")} tilt={1.5}><Bubble size={56}>it = ?</Bubble></Put>
        <Strip x={1440} y={920} size={50} tone="red" tilt={1} at={say('keeps nothing')}>keeps nothing</Strip>
      </Half>
    </>
  );
};

const NeverHeard: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={600} at={0} tilt={-3} style={lift}><Envelope size={560} /></Put>
      <Slip x={500} y={350} size={66} tilt={2} at={say('holds only')}>one latte with it then</Slip>
      <Thread from={[820, 560]} to={[1160, 530]} bend={0.12} tone="cream" width={8} arrow at={say('the second question')} />
      <Put x={1400} y={560} at={say('the model has')} style={lift}><ModelHead size={360} /></Put>
      <Strip x={1400} y={880} size={62} tone="red" tilt={-1.5} at={say('never heard')}>latte with what?</Strip>
    </>
  );
};

const History: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={500} at={0} style={lift}><CodeLaptop size={440} /></Put>
      <Put x={930} y={470} at={say('keeps a list')} tilt={-3} style={lift}><Notebook size={400} /></Put>
      <Slip x={930} y={860} size={74} tilt={1} at={say('conversation history')}>conversation history</Slip>
      <Thread from={[1160, 460]} to={[1390, 460]} bend={0.12} width={9} arrow at={say('sends it')} />
      <Put x={1570} y={470} at={say('sends it', 0.2)} style={lift}><ModelHead size={310} /></Put>
    </>
  );
};

const ThreeEntries: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={610} y={530} at={0} style={lift}><NotebookPage w={900} h={840} /></Put>
      <Put x={640} y={260} at={say('the first question')}><Entry w={720} size={50}>Do you have oat milk?</Entry></Put>
      <Put x={640} y={480} at={say("the model's reply")}><Entry w={720} size={50} tone="model">Yes, we do!</Entry></Put>
      <Put x={640} y={730} at={say('the new question')}><Entry w={720} size={50}>Great, one latte with it then. How much?</Entry></Put>
      <Put x={1510} y={430} at={say('The model reads')} style={lift}><ModelHead size={330} /></Put>
      <Thread from={[1090, 740]} to={[1370, 560]} bend={-0.12} tone="cream" width={9} arrow at={say('answers the last')} />
      <Strip x={1500} y={760} size={48} tone="red" tilt={-1} at={say('answers the last')}>answers this one</Strip>
    </>
  );
};

const WhoSaid: FC = () => {
  const say = useSay();
  const rows: [string, 'user' | 'model', string][] = [['Do you have oat milk?', 'user', 'user'], ['Yes, we do!', 'model', 'assistant'], ['One latte with it, then.', 'user', 'user']];
  return (
    <>
      {rows.map(([t, who, role], i) => (
        <div key={i}>
          <Put x={960} y={240 + i * 290} at={i * 4}><Entry w={800} size={54} tone={who}>{t}</Entry></Put>
          <Put x={350} y={235 + i * 290} at={who === 'user' ? say('to the person', i * 0.1) : say('to the model')} style={lift}>{who === 'user' ? <Customer size={190} /> : <ModelHead size={190} />}</Put>
          <Note x={1580} y={240 + i * 290} size={48} at={who === 'user' ? say('to the person', 0.2 + i * 0.1) : say('to the model', 0.2)}>{role}</Note>
        </div>
      ))}
    </>
  );
};

const Loop: FC = () => {
  const say = useSay();
  const c: [string, number, number, number, ReactNode, string][] = [
    ['add the question', 480, 330, say('adds the question'), <Customer size={170} />, P.red],
    ['send it all', 1440, 330, say('sends all'), <Notebook size={130} />, P.slate],
    ['add the reply', 960, 800, say('adds the reply'), <ModelHead size={160} />, P.blue],
  ];
  return (
    <>
      <Thread from={[720, 300]} to={[1200, 300]} bend={0.1} width={9} arrow at={say('sends all', -0.2)} />
      <Thread from={[1440, 540]} to={[1210, 800]} bend={0.15} width={9} arrow at={say('adds the reply', -0.2)} />
      <Thread from={[710, 800]} to={[480, 540]} bend={0.15} width={9} arrow at={say('comes back')} />
      {c.map(([n, x, y, at, art, col]) => <Put key={n} x={x} y={y} at={at} tilt={x === 960 ? 1 : -1} style={lift}><StepCard name={n} w={430} h={340} size={44} colour={col}>{art}</StepCard></Put>)}
      <Slip x={960} y={480} size={64} tilt={-1.5} at={0}>a small loop</Slip>
    </>
  );
};

const WholeReply: FC = () => {
  const say = useSay();
  const items: [string, number, ReactNode, string][] = [
    ['text', say('its text'), <Lines w={220} c={P.ink} />, P.red], ['reasoning', say('hold reasoning'), Thinking, P.slate], ['tool call', say('tool calls'), <Wrench size={72} />, P.marker],
  ];
  return (
    <>
      {items.map(([n, at, art, col], i) => <Put key={n} x={350 + i * 370} y={400} at={at} tilt={i - 1} style={lift}><StepCard name={n} w={330} h={340} size={46} colour={col}>{art}</StepCard></Put>)}
      <Put x={1560} y={440} at={0} tilt={4} style={lift}><Notebook size={360} /></Put>
      <Thread from={[340, 650]} to={[1370, 660]} bend={-0.14} tone="cream" width={9} arrow at={say('hosted providers')} />
      <Strip x={860} y={920} size={56} tone="red" tilt={-1} at={say('as they came')}>keep it all, unchanged</Strip>
    </>
  );
};

const Again: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2].map((i) => (
        <div key={i}>
          <Put x={400 + i * 560} y={330} at={i * 5} tilt={-3} style={lift}><Notebook size={220} /></Put>
          <Put x={400 + i * 560} y={620} at={say('each request', i * 0.35)} tilt={2} style={lift}><StepCard name="instructions" w={330} h={210} size={40} colour={P.green}><Lines w={200} /></StepCard></Put>
          <Note x={400 + i * 560} y={840} size={46} at={i * 5}>{`request ${i + 1}`}</Note>
        </div>
      ))}
    </>
  );
};

const ItWorks: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={560} at={0} style={lift}><LocalModel size={640} /></Put>
      <Put x={1350} y={640} at={say('understood')} tilt={-1}><Bubble size={62}>one latte with it</Bubble></Put>
      <Slip x={1450} y={270} size={92} tilt={2} at={say('the first question')}>oat milk</Slip>
      <Thread from={[1500, 560]} to={[1460, 370]} bend={0.15} tone="cream" width={9} arrow at={say('came along')} />
      <Mark x={1060} y={300} ok size={190} at={say('came along', 0.5)} />
    </>
  );
};

const MadeUp: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={610} at={0} style={lift}><ModelHead size={350} /></Put>
      <Put x={620} y={270} at={0} tilt={-1.5}><Bubble size={80}>$4.50 to $5.50</Bubble></Put>
      <Strip x={760} y={620} size={60} tone="red" tilt={-1.5} at={say('made up')}>made up</Strip>
      <Put x={1430} y={410} at={say('the menu', -0.2)} tilt={3} style={lift}><Tag size={620} text="€3.50" /></Put>
      <Note x={1430} y={640} size={48} at={say('the menu')}>the café’s real latte price</Note>
      <Strip x={1430} y={820} size={48} tilt={1} at={say('Nobody had')}>nobody told the model</Strip>
    </>
  );
};

const Grows: FC = () => {
  const say = useSay();
  return (
    <>
      {Array.from({ length: 10 }, (_, i) => {
        const h = 40 + i * 66;
        return (
          <Put key={i} x={320 + i * 142} y={860 - (h + 40) / 2} at={i * 7} style={lift}>
            <div style={{ width: 112 }}><div style={{ height: 40, background: P.red }} /><div style={{ height: h, background: i ? 'repeating-linear-gradient(#c3cbd3 0 60px, #27456f 60px 66px)' : '#c3cbd3' }} /></div>
          </Put>
        );
      })}
      <Note x={330} y={930} size={42} at={8}>first question</Note>
      <Note x={1560} y={930} size={42} at={say('tenth question')}>tenth question</Note>
      <Strip x={600} y={260} size={52} tone="cream" tilt={-1} at={say('nine earlier')}>nine questions, nine answers</Strip>
      <Strip x={470} y={400} size={46} tone="red" tilt={1} at={say('more tokens')}>more tokens each time</Strip>
    </>
  );
};

const Faster: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="paper">
        <Put x={480} y={510} at={0} tilt={-3} style={lift}><Notebook size={260} /></Put>
        <Strip x={480} y={880} size={54} tone="green" tilt={-1} at={0}>a short chat</Strip>
      </Half>
      <Half side="right" kind="dark">
        {Array.from({ length: 11 }, (_, i) => (
          <Put key={i} x={1440 + (i % 3) * 14 - 14} y={770 - i * 56} at={i < 3 ? say('an agent', i * 0.1) : say('tool calls', (i - 3) * 0.2)} tilt={(i % 3) - 1}>
            <div style={{ width: 430, height: 50, background: i % 2 ? P.red : '#8a2126', borderLeft: `26px solid ${P.steel}`, boxShadow: '0 5px 8px rgba(0,0,0,.5)' }} />
          </Put>
        ))}
        <Strip x={1440} y={880} size={54} tone="red" tilt={1} at={say('an agent')}>an agent</Strip>
      </Half>
    </>
  );
};

const Stored: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={520} at={0} style={lift}><CodeLaptop size={420} /></Put>
      <Put x={1390} y={500} at={say('providers')} style={lift}><Server size={420} /></Put>
      <Put x={1640} y={640} at={say('store the')} tilt={5} style={lift}><Notebook size={220} /></Put>
      <Thread from={[610, 480]} to={[1130, 480]} bend={0.14} width={8} arrow at={say('only send')} />
      <Put x={850} y={330} at={say('new message')} tilt={-3} style={lift}><Envelope size={260} /></Put>
      <Strip x={850} y={600} size={46} tilt={-1} at={say('new message')}>new message</Strip>
      <Strip x={870} y={710} size={39} tone="red" tilt={1} at={say('the id')}>+ id of the last reply</Strip>
    </>
  );
};

const OurOwn: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={560} at={0} style={lift}><CodeLaptop size={400} /></Put>
      <Put x={800} y={560} at={say('keeps its own')} tilt={-3} style={lift}><Notebook size={330} /></Put>
      {['Gemini', 'Ollama', 'OpenAI', 'Claude'].map((n, i) => (
        <div key={n}>
          <Thread from={[1000, 560]} to={[1330, 220 + i * 220]} bend={0} width={6} at={say('every provider', i * 0.12)} />
          <Slip x={1520} y={220 + i * 220} size={76} tilt={i % 2 ? 1 : -1} at={say('every provider', i * 0.12)}>{n}</Slip>
        </div>
      ))}
      <Put x={800} y={210} at={say('you can see')} style={lift}><Eye size={290} /></Put>
    </>
  );
};

const OneEach: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={400} at={0} style={lift}><Customer size={330} /></Put>
      <Put x={1500} y={400} at={0} style={lift}><Other size={330} /></Put>
      <Put x={420} y={780} at={say('a history')} tilt={-3} style={lift}><Notebook size={230} label="mine" /></Put>
      <Put x={1500} y={780} at={say('of their own')} tilt={3} style={lift}><Notebook size={230} label="mine" colour={P.green} /></Put>
      <Thread from={[640, 380]} to={[1280, 380]} bend={0.12} tone="cream" width={8} arrow dashed at={say("one person's")} />
      <Mark x={960} y={330} size={170} at={say('shows up')} />
      <Strip x={960} y={600} size={50} tone="red" tilt={-1} at={say('shows up')}>someone else’s order</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1520} y={480} at={-1} style={lift}><ModelHead size={350} /></Put>
      <Strip x={1520} y={800} size={48} tilt={1} at={say('keeps nothing')}>keeps nothing</Strip>
      <Put x={360} y={500} at={-1} style={lift}><CodeLaptop size={430} /></Put>
      <Thread from={[600, 640]} to={[1310, 600]} bend={-0.12} width={9} arrow at={say('sends the whole')} />
      <Put x={940} y={400} at={say('your code')} tilt={4} style={lift}><Notebook size={320} /></Put>
      <Strip x={880} y={930} size={56} tone="green" tilt={-1} at={say('whole history')}>the whole history</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1540} y={700} at={6} tilt={6} style={lift}><Notebook size={330} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: OneLatte, push: true },
  { Scene: WhatIsIt },
  { Scene: NeverHeard, ground: 'dark' },
  { Scene: History },
  { Scene: ThreeEntries, ground: 'wood', still: 10.8 },
  { Scene: WhoSaid, ground: 'blueprint' },
  { Scene: Loop, still: 8.5 },
  { Scene: WholeReply, ground: 'wood', still: 10.1 },
  { Scene: Again, ground: 'blueprint' },
  { Scene: ItWorks, ground: 'night' },
  { Scene: MadeUp },
  { Scene: Grows, ground: 'blueprint' },
  { Scene: Faster },
  { Scene: Stored, ground: 'map' },
  { Scene: OurOwn },
  { Scene: OneEach, ground: 'wood' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 2.3',
  title: 'Why does a model ==forget what you said?==',
  Art: () => <Put x={1530} y={570} tilt={6} style={lift}><Notebook size={450} /></Put>,
};
