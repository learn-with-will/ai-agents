// AI Agents 20.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red toolbox is the motif: a framework, full of ready-made parts. Blue head = the model, green jumper = the owner.
import type { FC } from 'react';
import {
  Balance, Bubble, CafeSet, Calculator, DaySheet, EndCard, Entry, FACE, LoopArrow, Magnifier, Mark, Memo, ModelHead, NoteFolder, P, PackageBox, PuzzlePiece, Put, Receipt, RowCard, RunningShoe, Staff, StepCard, Strip, Thread, Till, ToolLabel, Toolbox, Wrench, lift, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1490} y={570} style={lift}><Toolbox size={560} /></Put>;

const OwnerAsks: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={420} y={760} at={0} style={lift}><Till size={400} /></Put>
      <Put x={820} y={770} at={say('one file of orders', -0.1)} tilt={3} style={lift}><DaySheet day="Orders" w={250} h={300} /></Put>
      <Put x={1560} y={740} at={say('the owner keeps', -0.3)} style={lift}><Staff size={440} /></Put>
      <Put x={1390} y={290} at={say('how many lattes', -0.2)} tilt={-1}><Bubble size={60} w={640} side="right">How many lattes did we sell on Monday?</Bubble></Put>
    </>
  );
};

const TryOne: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={470} y={440} at={0} style={lift}><LoopArrow size={420} spin={1.4} /></Put>
      <Strip x={470} y={790} size={60} tone="cream" tilt={-1} at={0}>your own loop</Strip>
      <Thread from={[740, 440]} to={[1080, 440]} bend={0} width={13} arrow at={say('But this time', -0.1)} />
      <Put x={1430} y={440} at={say('But this time', 0)} style={lift}><Toolbox size={540} /></Put>
      <Strip x={1430} y={790} size={60} tone="red" tilt={1} at={say('a framework does', -0.1)}>a framework</Strip>
    </>
  );
};

const Inside: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={760} at={0} style={lift}><Toolbox size={520} shut /></Put>
      <Put x={960} y={300} at={say('a loop like', -0.2)} style={lift}><LoopArrow size={270} spin={1.4} /></Put>
      {([['sessions', 'come sessions', 330, 330, 400, P.blue], ['several agents', 'several agents', 370, 600, 480, P.leaf], ['approval', 'approval', 1580, 330, 400, P.brown], ['tracing', 'tracing', 1560, 600, 400, P.slate]] as const).map(([t, p, x, y, w, c], i) => (
        <Put key={t} x={x} y={y} at={say(p, -0.2)} tilt={i % 2 ? 1.5 : -1.5}><Entry w={w} h={130} size={56} colour={c}>{t}</Entry></Put>
      ))}
    </>
  );
};

const TwoTools: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={170} size={60} tone="ink" tilt={-1} at={0}>two ordinary functions</Strip>
      <Put x={560} y={600} at={say('One lists', -0.2)} tilt={-1.5}><StepCard name="which days?" w={620} h={600} size={64} colour={P.blue}><div style={{ display: 'flex', gap: 16 }}>{['Mon', 'Tue', 'Wed'].map((d) => <DaySheet key={d} day={d} w={165} h={230} />)}</div></StepCard></Put>
      <Put x={1360} y={600} at={say('the other counts', -0.2)} tilt={1.5}><StepCard name="how many sold?" w={620} h={600} size={64} colour={P.leaf}><Calculator size={250} text="latte" /></StepCard></Put>
    </>
  );
};

const WhoCounts: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={450} at={0} style={lift}><ModelHead size={380} /></Put>
      <Strip x={440} y={800} size={58} tone="cream" tilt={-1} at={say('never adds up', -0.1)}>never adds up</Strip>
      <Thread from={[680, 350]} to={[1190, 350]} bend={0} width={13} tone="cream" arrow at={say('The function', -0.2)} />
      <Put x={1440} y={450} at={say('The function', -0.1)} style={lift}><Calculator size={360} text="2" /></Put>
      <Thread from={[1190, 560]} to={[680, 560]} bend={0} width={13} arrow at={say('hands back', -0.1)} />
      <Strip x={935} y={660} size={56} tone="red" tilt={-1} at={say('the result', -0.1)}>the result</Strip>
    </>
  );
};

const NAMES = ['OpenAI Agents SDK', 'Google ADK', 'Claude Agent SDK', 'LangGraph'];
const FourOf: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={115} size={52} tone="cream" tilt={-1} at={0}>one helper</Strip>
      {NAMES.map((n, i) => (
        <Put key={n} x={520 + (i % 2) * 880} y={320 + Math.floor(i / 2) * 340} at={i ? say('four frameworks', i * 0.25 - 0.5) : say('the same helper', 0)} tilt={i % 2 ? 1.2 : -1.2} style={lift}><PackageBox w={800} h={270} name={n}><LoopArrow size={130} spin={1.4} colour={[P.red, P.blue, P.leaf, P.brown][i]} /></PackageBox></Put>
      ))}
      <Strip x={960} y={920} size={56} tone="red" tilt={-1} at={say('its own terms', -0.1)}>each has its own terms</Strip>
    </>
  );
};

const OpenAi: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={500} at={0} tilt={-1.5}><RowCard head="Agent" w={680} rows={[{ k: 'instructions', v: 'Answer sales questions', at: say('describe the agent', -0.1) }, { k: 'tools', v: 'days, portions sold', at: say('its tools', -0.1) }]} /></Put>
      <Thread from={[930, 500]} to={[1130, 500]} bend={0} width={13} arrow at={say('the runner', -0.2)} />
      <Put x={1440} y={490} at={say('the runner', -0.1)} style={lift}><RunningShoe size={560} /></Put>
      <Strip x={1440} y={760} size={60} tone="red" tilt={1} at={say('does the rest', -0.1)}>runs the rest</Strip>
      <Strip x={420} y={170} size={48} tone="ink" tilt={-1} at={0}>OpenAI Agents SDK</Strip>
    </>
  );
};

const Adk: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={330} y={170} size={52} tone="cream" tilt={-1} at={0}>Google ADK</Strip>
      <Put x={520} y={560} at={say('every run', -0.3)} style={lift}><NoteFolder size={600} label="session" /></Put>
      {['question', 'tool call', 'answer'].map((t, i) => (
        <div key={t}>
          <Put x={1400} y={330 + i * 210} at={say('reports what', i * 0.35 - 0.2)} tilt={i % 2 ? 1 : -1}><Entry w={540} h={140} size={60} colour={[P.slate, P.blue, P.leaf][i]}>{t}</Entry></Put>
          <Thread from={[870, 560]} to={[1110, 330 + i * 210]} bend={0} width={9} at={say('reports what', i * 0.35 - 0.2)} />
        </div>
      ))}
      <Strip x={1400} y={930} size={54} tone="red" tilt={-1} at={say('as events', -0.1)}>events</Strip>
    </>
  );
};

const ClaudeSdk: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={430} y={170} size={52} tone="cream" tilt={-1} at={0}>Claude Agent SDK</Strip>
      {['read', 'search', 'write', 'edit', 'commands'].map((t, i) => (
        <Put key={t} x={280 + i * 340} y={500} at={i * 3} tilt={i % 2 ? 1 : -1}><StepCard name={t} w={310} h={400} size={50} colour={i < 2 ? P.leaf : P.slate}><Wrench size={110} /></StepCard></Put>
      ))}
      {[2, 3, 4].map((i) => <Mark key={i} x={280 + i * 340} y={450} at={say('take away', i * 0.15 - 0.3)} size={220} />)}
      <Strip x={1300} y={850} size={58} tone="red" tilt={1} at={say("shouldn't have", -0.1)}>take these away</Strip>
    </>
  );
};

const Node: FC<{ x: number; y: number; at: number; text: string; colour: string }> = ({ x, y, at, text, colour }) => <Put x={x} y={y} at={at}><div style={{ width: 300, height: 190, borderRadius: 95, background: colour, color: P.cream, fontFamily: FACE.sans, fontWeight: 800, fontSize: 72, lineHeight: '185px', textAlign: 'center', boxShadow: '0 8px 12px rgba(20,16,10,.4)' }}>{text}</div></Put>;

const LangGraph: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={330} y={170} size={52} tone="cream" tilt={-1} at={0}>LangGraph</Strip>
      <Node x={420} y={530} at={say('draw the steps', -0.2)} text="think" colour={P.blue} />
      <Node x={1130} y={530} at={say('and the connections', -0.4)} text="act" colour={P.leaf} />
      <Thread from={[560, 440]} to={[990, 440]} bend={0.22} width={12} arrow at={say('the connections', 0)} />
      <Thread from={[990, 620]} to={[560, 620]} bend={0.22} width={12} arrow at={say('between them', 0)} />
      <Thread from={[420, 640]} to={[1440, 860]} bend={-0.12} width={10} tone="cream" arrow at={say('with a decision', -0.1)} />
      <Put x={1610} y={860} at={say('with a decision', 0.1)}><Entry w={300} h={130} size={62} colour={P.red}>done</Entry></Put>
      <Strip x={430} y={890} size={50} tone="cream" tilt={-1} at={say('a decision', 0)}>act, or done?</Strip>
    </>
  );
};

const MoreCode: FC = () => {
  const say = useSay();
  const add = say('add your own', -0.2);
  return (
    <>
      <Node x={350} y={430} at={0} text="think" colour={P.blue} />
      <Node x={1570} y={430} at={0} text="act" colour={P.leaf} />
      <Thread from={[520, 430]} to={[780, 430]} bend={0} width={12} arrow at={add} />
      <Thread from={[1130, 430]} to={[1390, 430]} bend={0} width={12} arrow at={add} />
      <Thread from={[520, 430]} to={[1390, 430]} bend={0} width={12} arrow at={6} outAt={add} />
      <Node x={960} y={430} at={add} text="check" colour={P.red} />
      <Strip x={480} y={760} size={60} tone="ink" tilt={-1} at={say('more code', -0.1)}>more code</Strip>
      <Strip x={1380} y={760} size={60} tone="red" tilt={1} at={say('see every step', -0.1)}>every step visible</Strip>
    </>
  );
};

const Models: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={320} at={0} style={lift}><Toolbox size={320} /></Put>
      {[P.blue, P.leaf, P.brown].map((c, i) => <Put key={c} x={960 + i * 290} y={310} at={say('many providers', i * 0.2 - 0.2)} style={lift}><ModelHead size={210} colour={c} /></Put>)}
      <Thread from={[560, 320]} to={[800, 320]} bend={0} width={12} arrow at={say('many providers', -0.3)} />
      <Strip x={1250} y={510} size={46} tone="ink" tilt={-1} at={say('fewer features', -0.1)}>often fewer features</Strip>
      <Put x={360} y={780} at={say('only one', -0.6)} style={lift}><Toolbox size={320} /></Put>
      <Thread from={[560, 780]} to={[800, 780]} bend={0} width={12} arrow at={say('only one', -0.2)} />
      <Put x={960} y={780} at={say('only one', -0.1)} style={lift}><ModelHead size={210} /></Put>
      <Strip x={1330} y={780} size={56} tone="red" tilt={1} at={say('only one', 0.1)}>only one</Strip>
    </>
  );
};

const OurTest: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={510} at={0} tilt={-1.5} style={lift}><Receipt w={760} head="Our test" size={52} lines={[{ text: 'which days?', colour: P.leaf, at: say('which days', -0.2) }, { text: '7 December 2026', at: say('have a file', -0.1), indent: 1 }, { text: 'lattes sold?', colour: P.leaf, at: say('the function that', -0.2) }, { text: '2', at: say('that counts', 0), indent: 1 }]} /></Put>
      <Put x={1430} y={420} at={say("we'd sold", -0.3)} tilt={1}><Bubble size={74} w={640}>We sold 2 lattes.</Bubble></Put>
      <Strip x={1430} y={740} size={56} tone="red" tilt={-1} at={say('two lattes', 0)}>counted by code</Strip>
    </>
  );
};

const Gain: FC = () => {
  const say = useSay();
  const pan = (t: string, c: string) => <div style={{ background: c, color: P.cream, fontFamily: FACE.sans, fontWeight: 800, fontSize: 34, padding: '12px 16px', whiteSpace: 'nowrap', marginTop: 6 }}>{t}</div>;
  return (
    <>
      <Put x={960} y={520} at={0} style={lift}><Balance size={1200} colour={P.steel} tilt={-8} left={<div>{pan('conversations', P.leaf)}{pan('approval', P.blue)}</div>} right={<LoopArrow size={130} />} /></Put>
      <Strip x={430} y={930} size={56} tone="red" tilt={-1} at={say('several of its', -0.1)}>several parts</Strip>
      <Strip x={1500} y={800} size={56} tone="cream" tilt={1} at={say('saves work', -0.1)}>just a loop</Strip>
    </>
  );
};

const Give: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={480} y={210} size={56} tone="cream" tilt={-1} at={say('its terms', -0.2)}>learn its terms</Strip>
      <Strip x={1400} y={210} size={56} tone="cream" tilt={1} at={say('its updates', -0.2)}>follow its updates</Strip>
      <Put x={520} y={600} at={say('in your code', -0.2)} style={lift}><PuzzlePiece size={340} colour={P.blue} sides={[0, 1, 0, 0]}><Word>your code</Word></PuzzlePiece></Put>
      <Put x={1400} y={600} at={say('in the framework', -0.2)} style={lift}><PuzzlePiece size={340} colour={P.red} sides={[0, 0, 0, -1]}><div style={{ paddingLeft: 60 }}><Word>framework</Word></div></PuzzlePiece></Put>
      <Put x={985} y={620} at={say('how the two', -0.2)} style={lift}><Magnifier size={330} colour={P.cream} /></Put>
      <Strip x={960} y={920} size={56} tone="red" tilt={-1} at={say('when something breaks', -0.1)}>where's the mistake?</Strip>
    </>
  );
};
const Word: FC<{ children: string }> = ({ children }) => <span style={{ fontFamily: FACE.sans, fontWeight: 800, fontSize: 46, color: P.cream, whiteSpace: 'nowrap' }}>{children}</span>;

const BuiltIn: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={540} at={0} style={lift}><Toolbox size={500} /></Put>
      <Put x={1080} y={530} at={say('Read how your', -0.3)} tilt={3} style={lift}><ToolLabel w={500} rows={4} lines={[{ text: 'built in', at: say('Read how your', 0) }, { text: 'on or off?', at: say('treats the ones', -0.2), mark: true }]} /></Put>
      <Put x={1560} y={620} at={say('treats the ones', 0)} style={lift}><Magnifier size={330} colour={P.cream} /></Put>
      <Strip x={450} y={860} size={60} tone="red" tilt={-1} at={say('all tools are off', -0.1)}>all off?</Strip>
    </>
  );
};

const TakeAlong: FC = () => {
  const say = useSay();
  const go = say('can come', -0.3);
  return (
    <>
      {[420, 1500].map((x, i) => <Put key={x} x={x} y={400} at={i ? say('another framework', -0.2) : 0} tilt={i ? 1 : -1} style={lift}><PackageBox w={560} h={470} name={i ? 'framework B' : 'framework A'}><></></PackageBox></Put>)}
      <Put x={420} y={440} at={say('your own functions', -0.3)} moveAt={go} to={[1500, 440]} tilt={-1} style={lift}><Memo w={430} size={48} colour={P.red} lines={[{ text: 'your rules' }]} /></Put>
      <Thread from={[740, 440]} to={[1180, 440]} bend={0} width={13} arrow at={go} />
      <Strip x={960} y={250} size={54} tone="cream" tilt={-1} at={say('means rewriting', -0.1)}>rewriting</Strip>
      <Strip x={960} y={820} size={60} tone="red" tilt={1} at={say('come with you', -0.1)}>your functions move along</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={440} at={0} style={lift}><Toolbox size={620} /></Put>
      <Strip x={430} y={850} size={60} tone="ink" tilt={-1} at={say('Start without', 0)}>start without</Strip>
      <Strip x={1380} y={850} size={60} tone="red" tilt={1} at={say('need its parts', -0.1)}>add it for its parts</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1500} y={620} at={6} style={lift}><Toolbox size={460} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: OwnerAsks, push: true },
  { Scene: TryOne, ground: 'wood' },
  { Scene: Inside, ground: 'night' },
  { Scene: TwoTools },
  { Scene: WhoCounts, ground: 'blueprint' },
  { Scene: FourOf, ground: 'wood' },
  { Scene: OpenAi },
  { Scene: Adk, ground: 'blueprint' },
  { Scene: ClaudeSdk, ground: 'wood' },
  { Scene: LangGraph, ground: 'night' },
  { Scene: MoreCode },
  { Scene: Models, ground: 'map' },
  { Scene: OurTest },
  { Scene: Gain, ground: 'wood' },
  { Scene: Give, ground: 'dark' },
  { Scene: BuiltIn, ground: 'night' },
  { Scene: TakeAlong, ground: 'blueprint' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 20.2',
  title: 'Do you need ==a framework for your agent?==',
  Art: () => <Motif />,
};
