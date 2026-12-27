// AI Agents 19.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red bookmark is the motif: up to here, the text has been read already. Green = from the cache, red = read again.
import type { FC } from 'react';
import {
  Bar, Bars, BookmarkTag, CafeSet, Clock, EndCard, Gear, Laptop, Magnifier, MarkedBook, Memo, Missing, ModelHead, P, Put, RowCard, ScoreCard, Server, Stopwatch, Strip, Thread, lift, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1490} y={590} tilt={2} style={lift}><MarkedBook size={600} /></Put>;
const G = P.leaf;

const SendsAll: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={560} y={690} at={0}><Bars up w={600} h={120} size={56} items={[{ text: 'instructions', at: say('the instructions', -0.2) }, { text: 'tools', colour: P.brown, at: say('the tools', 0) }, { text: 'conversation', colour: P.blue, at: say('whole conversation', -0.1) }]} /></Put>
      <Thread from={[890, 690]} to={[1240, 690]} bend={0.1} width={16} arrow at={say('again.', -0.1)} />
      <Put x={1470} y={690} at={5} style={lift}><ModelHead size={380} /></Put>
      <Strip x={1500} y={260} size={54} tone="red" tilt={1} at={say('keeps nothing', -0.1)}>it keeps nothing</Strip>
    </>
  );
};

const Reuses: FC = () => {
  const say = useSay();
  const seen = ['instructions', 'tools', 'conversation'];
  return (
    <>
      <Strip x={470} y={180} size={56} tone="cream" tilt={-1} at={0}>the request before</Strip>
      <Put x={470} y={500} at={0}><Bars w={560} h={130} size={56} items={seen.map((text) => ({ text }))} /></Put>
      <Strip x={1420} y={180} size={56} tone="cream" tilt={1} at={say('just processed', 0)}>this request</Strip>
      <Put x={1420} y={570} at={say('just processed', 0)}><Bars w={560} h={130} size={56} items={[...seen.map((text) => ({ text })), { text: 'new', colour: P.red }]} /></Put>
      <Thread from={[765, 500]} to={[1125, 500]} bend={0} width={14} arrow at={say("doesn't have to", -0.1)} />
      <Strip x={470} y={840} size={56} tone="green" tilt={-1} at={say("doesn't have to", 0.1)}>already done</Strip>
    </>
  );
};

const FromStart: FC = () => {
  const say = useSay();
  const go = say('the cache compares', 0.2);
  return (
    <>
      <Put x={480} y={540} at={0}><Bars w={560} h={130} size={56} items={[{ text: '1' }, { text: '2' }, { text: '3' }, { text: '4' }]} /></Put>
      <Put x={1230} y={540} at={say('a new request', -0.1)}><Bars w={560} h={130} size={56} items={[{ text: '1' }, { text: '2' }, { text: '3' }, { text: '4' }]} /></Put>
      {[0, 1, 2, 3].map((i) => <Thread key={i} from={[775, 333 + i * 138]} to={[935, 333 + i * 138]} bend={0} width={14} at={say('from the start', i * 0.2 - 0.7)} />)}
      <Put x={1660} y={360} at={go} moveAt={say('from the start', -0.6)} to={[1660, 780]} style={lift}><Magnifier size={230} colour={P.stone} /></Put>
      <Strip x={860} y={170} size={60} tone="red" tilt={-1} at={say('from the start', -0.3)}>from the top down</Strip>
    </>
  );
};

const Difference: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={620} y={500} at={0}><Bars w={760} h={112} size={56} items={[{ text: 'same', colour: G }, { text: 'same', colour: G }, { text: 'same', colour: G }, { text: 'different', colour: P.red, at: say('first difference', 0) }, { text: 'after it', colour: P.red, at: say('everything after', 0) }]} /></Put>
      <Put x={690} y={565} at={say('first difference', -0.2)} enter="slide" style={lift}><BookmarkTag size={1000} /></Put>
      <Strip x={1480} y={350} size={60} tone="green" tilt={-1} at={say('from the cache', -0.1)}>from the cache</Strip>
      <Strip x={1480} y={740} size={60} tone="red" tilt={1} at={say('counts in full', -0.1)}>counts in full</Strip>
    </>
  );
};

const Agents: FC = () => {
  const say = useSay();
  const col = (n: number, at: number) => Array.from({ length: n + 2 }, (_, i) => ({ text: '', colour: i < n ? G : P.red, at }));
  return (
    <>
      {[0, 2, 4].map((n, i) => {
        const at = i ? say('begins with', (i - 1) * 0.5) : 0;
        return <div key={n}><Put x={380 + i * 580} y={250 + (n + 2) * 45} at={at}><Bars w={400} h={80} gap={10} items={col(n, at)} /></Put><Strip x={380 + i * 580} y={170} size={52} tone="cream" at={at}>{`request ${i + 1}`}</Strip></div>;
      })}
      <Strip x={960} y={890} size={64} tone="green" tilt={-1} at={say('can be reused', -0.1)}>green can be reused</Strip>
    </>
  );
};

const ByItself: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={440} at={0} style={lift}><Server size={310} /></Put>
      <Put x={640} y={600} at={say('by themselves', -0.1)} style={lift}><Gear size={210} /></Put>
      <Strip x={480} y={840} size={62} tone="ink" tilt={-1} at={say('by themselves', 0)}>by itself</Strip>
      <Put x={1360} y={470} at={say('with others', -0.1)}><Bars w={560} h={120} size={52} items={[{ text: 'instructions' }, { text: 'documents' }, { text: 'conversation' }]} /></Put>
      <Put x={1420} y={535} at={say('mark the point', -0.1)} enter="slide" style={lift}><BookmarkTag size={760} /></Put>
      <Strip x={1360} y={840} size={62} tone="red" tilt={1} at={say('mark the point', 0.1)}>you mark it</Strip>
    </>
  );
};

const TooShort: FC = () => {
  const say = useSay();
  return (
    <>
      <Thread from={[220, 460]} to={[1000, 460]} bend={0} tone="cream" width={10} dashed at={say('minimum length', -0.2)} />
      <Strip x={610} y={360} size={58} tone="cream" tilt={-1} at={say('minimum length', 0)}>minimum length</Strip>
      <Put x={610} y={660} at={0}><Bars up w={520} h={110} size={52} items={[{ text: 'instructions' }, { text: 'message', colour: P.blue }]} /></Put>
      <Strip x={610} y={870} size={58} tone="red" tilt={1} at={say("isn't cached", -0.1)}>not cached</Strip>
      <Put x={1440} y={480} at={say("don't get a", -0.2)}><Missing w={520} h={300} size={64}>no message</Missing></Put>
    </>
  );
};

const Expires: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={480} at={0} style={lift}><Clock size={480} spin={2} /></Put>
      <Put x={1370} y={440} at={2} outAt={say('disappear after', 0.2)}><Bars w={620} h={120} size={56} items={['instructions', 'tools', 'documents'].map((text) => ({ text, colour: G }))} /></Put>
      <Put x={1370} y={440} at={say('disappear after', 0.4)} enter="fade"><Missing w={620} h={380} size={64}>gone again</Missing></Put>
      <Strip x={1370} y={800} size={60} tone="red" tilt={-1} at={say('hours apart', -0.1)}>hours later: nothing</Strip>
    </>
  );
};

const FirstTime: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={440} at={0} style={lift}><Laptop size={640}><g /></Laptop></Put>
      <Put x={520} y={390} at={2}><ModelHead size={210} /></Put>
      <Strip x={520} y={800} size={58} tone="ink" tilt={-1} at={say('on your own', -0.1)}>free, on your computer</Strip>
      <Put x={1240} y={430} at={say('in time instead', -0.1)} style={lift}><Stopwatch size={320} stopAt={say('five point', 0)} /></Put>
      <Put x={1590} y={760} at={say('five point', -0.1)} tilt={3}><ScoreCard w={380} size={170} value="5.7" label="seconds" colour={P.red} tone={P.redInk} /></Put>
    </>
  );
};

const SameStart: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={420} y={230} size={56} tone="cream" tilt={-1} at={0}>first time</Strip>
      <Bar x={220} y={370} w={1480} h={150} colour={P.red} label="5.7 s" at={0} dur={16} />
      <Strip x={470} y={570} size={56} tone="green" tilt={-1} at={say('same beginning', -0.1)}>same beginning</Strip>
      <Bar x={220} y={710} w={519} h={150} colour={G} label="2.0 s" at={say('two seconds', -0.2)} />
      <Strip x={1200} y={710} size={72} tone="cream" tilt={1} at={say('a third of', -0.1)}>about a third</Strip>
    </>
  );
};

const OneLine: FC = () => {
  const say = useSay();
  const turn = say('Now everything', 0);
  return (
    <>
      <Put x={600} y={560} at={0} outAt={turn}><Bars w={680} h={120} size={56} items={['instructions', 'tools', 'documents'].map((text) => ({ text, colour: G }))} /></Put>
      <Put x={600} y={560} at={turn} enter="fade"><Bars w={680} h={120} size={56} items={['instructions', 'tools', 'documents'].map((text) => ({ text, colour: P.red }))} /></Put>
      <Put x={600} y={265} at={say('added one line', -0.1)} tilt={-0.6}><Memo w={680} size={64} colour={P.marker} lines={[{ text: 'It is 12:01.', mark: true }]} /></Put>
      <Strip x={600} y={850} size={58} tone="red" tilt={-1} at={say('read again', -0.1)}>all read again</Strip>
      <Put x={1440} y={500} at={say('five point', -0.1)} tilt={3}><ScoreCard w={480} size={220} value="5.9" label="seconds" colour={P.red} tone={P.redInk} /></Put>
    </>
  );
};

const Breaks: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={640} y={500} at={0} tilt={-1}><RowCard head="Instructions" w={820} colour={P.green} rows={[{ k: 'time', v: 'It is 12:01.', mark: true, at: say('The time does', -0.1) }, { k: 'customer', v: 'the name', mark: true, at: say("customer's name", -0.1) }, { k: 'rules' }]} /></Put>
      <Put x={1470} y={400} at={say('The time does', 0)} style={lift}><Clock size={320} /></Put>
      <Strip x={1470} y={800} size={62} tone="red" tilt={1} at={say('breaks the cache', -0.1)}>breaks the cache</Strip>
    </>
  );
};

const OtherTools: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={420} at={0}><Bars w={480} h={120} size={56} items={['menu', 'stock', 'order'].map((text) => ({ text, colour: G }))} /></Put>
      <Put x={980} y={420} at={say('same tools', -0.1)}><Bars w={480} h={120} size={56} items={['stock', 'menu', 'order'].map((text) => ({ text, colour: P.red }))} /></Put>
      <Strip x={980} y={740} size={56} tone="red" tilt={-1} at={say('another order', -0.1)}>another order</Strip>
      <Strip x={400} y={740} size={56} tone="cream" tilt={1} at={say('list of tools', -0.1)}>list of tools</Strip>
      <Put x={1550} y={420} at={say('a different model', -0.2)} style={lift}><ModelHead size={310} colour={P.red} /></Put>
      <Strip x={1550} y={740} size={56} tone="red" tilt={1} at={say('a different model', 0)}>other model</Strip>
    </>
  );
};

const RightOrder: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={680} y={530} at={0} outAt={say('tools, instr', -0.3)}><Missing w={860} h={566} size={80}>what goes first?</Missing></Put>
      <Put x={680} y={530} at={say('tools, instr', -0.3)} enter="fade"><Bars w={860} h={128} size={60} gap={18} items={[{ text: 'tools', colour: G, at: say('tools, instr', -0.2) }, { text: 'instructions', colour: G, at: say('instructions', 0) }, { text: 'documents', colour: G, at: say('documents', 0) }, { text: 'conversation', colour: P.blue, at: say('Whatever changes', 0) }]} /></Put>
      <Put x={740} y={676} at={say('Whatever changes', -0.2)} enter="slide" style={lift}><BookmarkTag size={1080} /></Put>
      <Strip x={1500} y={330} size={58} tone="green" tilt={-1} at={say('never change', -0.1)}>never changes</Strip>
      <Strip x={1500} y={770} size={58} tone="red" tilt={1} at={say('goes to the end', -0.1)}>changes last</Strip>
    </>
  );
};

const TimeLast: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={860} y={500} at={0}><Bars w={760} h={120} size={56} gap={14} items={[{ text: 'tools', colour: G }, { text: 'instructions', colour: G }, { text: 'conversation', colour: G }, { text: 'latest message', colour: P.blue }]} /></Put>
      <Put x={1470} y={250} at={3} moveAt={say('latest message', -0.3)} to={[1470, 705]} style={lift}><Clock size={210} /></Put>
      <Strip x={860} y={890} size={62} tone="red" tilt={-1} at={say('nothing comes', -0.1)}>nothing after it</Strip>
    </>
  );
};

const CheckReply: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={680} y={490} at={0} tilt={-1}><RowCard head="Reply" w={820} colour={P.blue} rows={[{ k: 'text' }, { k: 'tokens read' }, { k: 'cached tokens', mark: true, at: say('how many of', -0.2) }]} /></Put>
      <Put x={1330} y={660} at={say('Better check', -0.1)} style={lift}><Magnifier size={360} /></Put>
      <Strip x={1500} y={320} size={66} tone="red" tilt={1} at={say('Better check', 0)}>check it</Strip>
    </>
  );
};

const Zero: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={470} at={0} tilt={-2}><ScoreCard w={560} size={210} value="0" label="cached tokens" colour={P.red} tone={P.redInk} /></Put>
      <Thread from={[780, 470]} to={[1010, 330]} bend={0.15} width={14} arrow at={say('look for something', 0)} />
      <Put x={1370} y={500} at={say('look for something', -0.2)}><Bars w={660} h={120} size={56} items={[{ text: 'what changed?', colour: P.red }, { text: 'tools' }, { text: 'instructions' }, { text: 'conversation' }]} /></Put>
      <Strip x={1370} y={850} size={58} tone="cream" tilt={1} at={say('at the start', -0.1)}>look at the start</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={440} at={0} style={lift}><MarkedBook size={740} /></Put>
      <Strip x={420} y={860} size={62} tone="ink" tilt={-1} at={say('Keep the start', 0)}>same start</Strip>
      <Strip x={1430} y={860} size={62} tone="red" tilt={1} at={say('a small part', -0.1)}>small price</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1530} y={650} at={6} tilt={2} style={lift}><MarkedBook size={500} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: SendsAll, push: true },
  { Scene: Reuses, ground: 'night' },
  { Scene: FromStart, ground: 'wood' },
  { Scene: Difference },
  { Scene: Agents, ground: 'blueprint' },
  { Scene: ByItself, ground: 'map' },
  { Scene: TooShort, ground: 'dark' },
  { Scene: Expires, ground: 'wood' },
  { Scene: FirstTime },
  { Scene: SameStart, ground: 'night' },
  { Scene: OneLine, ground: 'wood' },
  { Scene: Breaks },
  { Scene: OtherTools, ground: 'blueprint' },
  { Scene: RightOrder, ground: 'wood' },
  { Scene: TimeLast, ground: 'night' },
  { Scene: CheckReply },
  { Scene: Zero, ground: 'dark' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 19.2',
  title: 'Why pay to read the ==same text twice?==',
  Art: () => <Motif />,
};
