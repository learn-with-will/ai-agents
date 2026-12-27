// AI Agents 19.5, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red tap is the motif: text that comes out drop by drop. Slate jumper = the customer, blue head = the model.
import type { FC } from 'react';
import {
  Balance, Bar, Barrier, Bubble, CafeSet, ChatLine, ChatPhone, Clock, CroissantTray, EndCard, Entry, Eye, FACE, Faucet, Guest, Laptop, LoopArrow, Magnifier, Memo, Missing, ModelHead, P, Put, PuzzlePiece, Shield, StepCard, Stopwatch, Strip, Tag, Thought, ThoughtText, Thread, Timeline, Wrench, lift, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1490} y={560} style={lift}><Faucet size={560} /></Put>;

const EmptyWindow: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1230} y={560} at={0} tilt={-2}><ChatPhone w={440} h={800}><ChatLine mine at={say('a question', -0.3)}>What is a flat white?</ChatLine></ChatPhone></Put>
      <Put x={1650} y={740} at={4} style={lift}><Guest size={420} /></Put>
      <Strip x={620} y={620} size={62} tone="red" tilt={-1} at={say('empty chat', -0.1)}>nothing to read</Strip>
    </>
  );
};

const WORDS = ['A flat', 'white', 'is a', 'coffee'];
const PieceByPiece: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={420} at={0} style={lift}><Faucet size={560} /></Put>
      {WORDS.map((w, i) => <Put key={w} x={1010 + i * 225} y={470} at={say('piece by piece', i * 0.45 - 0.2)}><Entry w={210} h={130} size={46} colour={P.blue}>{w}</Entry></Put>)}
      <Strip x={1340} y={740} size={62} tone="red" tilt={-1} at={say('still writing', -0.1)}>while it writes</Strip>
    </>
  );
};

const NotFaster: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={325} y={300} size={44} tone="ink" tilt={-1} at={0}>all at once</Strip>
      <Bar x={560} y={300} w={940} h={140} colour={P.steel} label="waiting" at={2} dur={16} />
      <Bar x={1500} y={300} w={240} h={140} colour={P.blue} label="text" at={say('any sooner', 0)} dur={5} />
      <Strip x={325} y={610} size={44} tone="red" tilt={1} at={say('But the first', -0.2)}>streaming</Strip>
      <Bar x={560} y={610} w={330} h={140} colour={P.steel} label="waiting" at={say('But the first', -0.1)} />
      <Bar x={890} y={610} w={850} h={140} colour={P.blue} label="text to read" at={say('appear early', -0.1)} dur={22} />
      <Strip x={1400} y={840} size={54} tone="ink" tilt={-1} at={say('costs the same', 0)}>same end, same cost</Strip>
    </>
  );
};

const ManyEvents: FC = () => {
  const say = useSay();
  return (
    <>
      {([['started', 'has started', P.leaf], ['text', "here's a piece", P.blue], ['text', "here's another", P.blue], ['finished', "it's finished", P.red]] as const).map(([t, p, c], i) => (
        <div key={i}>
          <Put x={300 + i * 440} y={480} at={say(p, -0.2)} tilt={i % 2 ? 1 : -1}><StepCard name={t} w={360} h={340} size={56} colour={c}>{i === 0 ? <Stopwatch size={130} /> : i === 3 ? <Checked /> : <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>{[220, 180, 200].map((w) => <div key={w} style={{ width: w, height: 18, background: P.stone }} />)}</div>}</StepCard></Put>
          {i > 0 && <Thread from={[-135 + i * 440 + 180, 480]} to={[300 + i * 440 - 190, 480]} bend={0} width={11} arrow at={say(p, -0.2)} />}
        </div>
      ))}
      <Strip x={960} y={180} size={62} tone="cream" tilt={-1} at={0}>not one reply, but events</Strip>
    </>
  );
};
const Checked: FC = () => <svg width={150} height={150} viewBox="0 0 24 24" fill="none" stroke="#7f9c5b" strokeWidth={4} strokeLinecap="round"><path d="M3 13l6 7L21 4" /></svg>;

const OtherNames: FC = () => {
  const say = useSay();
  return (
    <>
      {[400, 960, 1520].map((x, i) => (
        <div key={x}><Put x={x} y={400} at={i * 4} style={lift}><Faucet size={360} drip={false} colour={[P.red, P.leaf, P.marker][i]} /></Put><Put x={x} y={740} at={say('its own names', i * 0.2)} tilt={i - 1} style={lift}><Tag size={330} text={['name A', 'name B', 'name C'][i]} /></Put></div>
      ))}
      <Strip x={960} y={920} size={56} tone="cream" tilt={-1} at={say('all work in', -0.1)}>the same idea</Strip>
    </>
  );
};

const OurTest: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={300} y={290} at={0} style={lift}><Laptop size={360} /></Put>
      <Strip x={920} y={290} size={54} tone="ink" tilt={-1} at={say('our own computer', -0.1)}>on our own computer</Strip>
      <Timeline x={200} y={620} w={1500} at={6} ticks={5} events={[{ pos: 0.73, label: '4.1 s', note: 'first words', at: say('four point', -0.1), tone: 'red' }, { pos: 0.945, label: '5.3 s', note: 'finished', at: say('five point', -0.1) }]} />
    </>
  );
};

const ThinksFirst: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={740} at={0} style={lift}><ModelHead size={330} /></Put>
      <Put x={570} y={310} at={say('this model reasons', -0.2)}><Thought w={680} h={380}><ThoughtText size={66}>Hmm, a flat white…</ThoughtText></Thought></Put>
      <Put x={1450} y={430} at={2} style={lift}><Faucet size={480} drip={false} /></Put>
      <Strip x={1450} y={820} size={60} tone="red" tilt={-1} at={say("doesn't show", -0.1)}>not shown</Strip>
    </>
  );
};

const ThinkLess: FC = () => {
  const say = useSay();
  return (
    <>
      <Bar x={200} y={300} w={1000} h={160} colour={P.steel} label="thinking" at={0} dur={16} />
      <Bar x={1200} y={300} w={400} h={160} colour={P.blue} label="text" at={say('how long the', -0.2)} />
      <Bar x={200} y={600} w={330} h={160} colour={P.steel} label="less" at={say('Lower the', -0.1)} />
      <Bar x={530} y={600} w={400} h={160} colour={P.blue} label="text" at={say('Lower the', 0.4)} />
      <Put x={1430} y={690} at={say('measure it again', -0.2)} style={lift}><Stopwatch size={290} /></Put>
      <Strip x={565} y={850} size={56} tone="red" tilt={-1} at={say('reasoning effort', 0)}>earlier words</Strip>
    </>
  );
};

const InAgent: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2, 3].map((i) => <Put key={i} x={300 + i * 440} y={430} at={i ? say('several requests', i * 0.25 - 0.2) : 0} tilt={i % 2 ? 1.5 : -1.5}><StepCard name={i < 3 ? 'tool call' : 'answer'} w={370} h={420} size={54} colour={i < 3 ? P.blue : P.leaf}>{i < 3 ? <Wrench size={110} /> : <Bubble size={48}>It is…</Bubble>}</StepCard></Put>)}
      <Strip x={740} y={800} size={60} tone="cream" tilt={-1} at={say('most of them', -0.1)}>most are tool calls</Strip>
    </>
  );
};

const WholeReply: FC = () => {
  const say = useSay();
  const go = say('the complete reply', 0);
  return (
    <>
      {([[260, 300, -14, 640], [480, 640, 10, 880]] as const).map(([x, y, r, to], i) => <Put key={x} x={x} y={y} at={i * 4} tilt={r} outAt={go} style={lift}><PuzzlePiece size={240} colour={P.blue} sides={i ? [0, 0, 0, -1] : [0, 1, 0, 0]}><span style={{ fontFamily: FACE.sans, fontWeight: 800, fontSize: 44, color: P.cream }}>{i ? 'latte' : 'check'}</span></PuzzlePiece></Put>)}
      {[320, 560].map((x, i) => <Put key={x} x={x} y={440} at={go} style={lift}><PuzzlePiece size={240} colour={P.blue} sides={i ? [0, 0, 0, -1] : [0, 1, 0, 0]}><span style={{ fontFamily: FACE.sans, fontWeight: 800, fontSize: 44, color: P.cream }}>{i ? 'latte' : 'check'}</span></PuzzlePiece></Put>)}
      <Strip x={440} y={800} size={56} tone="cream" tilt={-1} at={go + 6}>complete</Strip>
      <Thread from={[760, 440]} to={[990, 440]} bend={0} width={14} arrow at={say('run a tool', -0.4)} />
      <Put x={1140} y={440} at={say('run a tool', -0.2)} style={lift}><Wrench size={150} colour={P.leaf} /></Put>
      <Put x={1550} y={440} at={say('for the loop', -0.2)} style={lift}><LoopArrow size={380} spin={1.4} /></Put>
      <Strip x={1550} y={800} size={56} tone="red" tilt={1} at={say('nothing changes', -0.1)}>same loop</Strip>
    </>
  );
};

const ShowWait: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={450} at={0} tilt={-1.5}><StepCard name="1. show" w={430} h={450} size={60} colour={P.blue}><Bubble size={52} tone="blue">It is…</Bubble></StepCard></Put>
      <Thread from={[610, 450]} to={[735, 450]} bend={0} width={13} arrow at={say('wait for the', -0.2)} />
      <Put x={960} y={450} at={say('wait for the', -0.1)} tilt={1}><StepCard name="2. wait" w={430} h={450} size={60} colour={P.marker}><Clock size={230} /></StepCard></Put>
      <Thread from={[1190, 450]} to={[1315, 450]} bend={0} width={13} arrow at={say('then continue', -0.2)} />
      <Put x={1540} y={450} at={say('then continue', -0.1)} tilt={-1}><StepCard name="3. go on" w={430} h={450} size={60} colour={P.red}><LoopArrow size={220} spin={1.5} /></StepCard></Put>
      <Strip x={1540} y={830} size={52} tone="ink" tilt={1} at={say('whole reply', -0.1)}>the whole reply</Strip>
    </>
  );
};

const StatusLine: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={560} y={740} at={0} style={lift}><CroissantTray w={640} count={12} /></Put>
      <Put x={1480} y={560} at={0} tilt={2}><ChatPhone w={520} h={820}><ChatLine mine size={42}>Any croissants left?</ChatLine><ChatLine size={42} at={say('Checking the', -0.1)}>Checking the stock…</ChatLine></ChatPhone></Put>
      <Strip x={560} y={930} size={56} tone="red" tilt={-1} at={say('status line', -0.1)}>a status line</Strip>
    </>
  );
};

const SaySo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={530} at={0} style={lift}><Balance size={1200} colour={P.steel} tilt={-8} left={<div style={{ background: P.cream, fontFamily: FACE.sans, fontWeight: 800, fontSize: 44, padding: '24px 26px', color: P.ink, whiteSpace: 'nowrap' }}>Checking…</div>} right={<Faucet size={170} drip={false} />} /></Put>
      <Strip x={430} y={930} size={56} tone="red" tilt={-1} at={say('often helps more', -0.1)}>helps more</Strip>
      <Strip x={1500} y={800} size={56} tone="cream" tilt={1} at={say('than streaming', -0.1)}>streaming</Strip>
    </>
  );
};

const NoWayBack: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={600} y={400} at={0} tilt={-1}><Bubble size={72}>Everything is free!</Bubble></Put>
      <Put x={1430} y={430} at={say('has read a piece', -0.2)} style={lift}><Eye size={420} /></Put>
      <Strip x={600} y={740} size={70} tone="red" tilt={1} at={say("can't take it", -0.1)}>too late to take back</Strip>
    </>
  );
};

const ChecksNeed: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={420} at={0} tilt={-1}><Memo w={560} size={62} colour={P.blue} lines={[{ text: 'A flat white' }, { text: 'is a coffee.' }]} /></Put>
      <Put x={960} y={430} at={say('safety checks', -0.2)} style={lift}><Shield size={400} /></Put>
      <Strip x={420} y={740} size={56} tone="ink" tilt={-1} at={say('the whole reply', -0.1)}>the whole reply</Strip>
      <Put x={1530} y={400} at={say('each word', -0.3)} style={lift}><Faucet size={360} /></Put>
      <Strip x={1530} y={740} size={56} tone="red" tilt={1} at={say('each word', -0.1)}>word by word?</Strip>
    </>
  );
};

const TwoChoices: FC = () => {
  const say = useSay();
  return (
    <>
      <Thread from={[960, 150]} to={[960, 930]} bend={0} tone="cream" width={8} dashed at={0} />
      <Put x={490} y={300} at={0} tilt={-1}><Memo w={520} size={56} colour={P.blue} lines={[{ text: 'It is a coffee.' }]} /></Put>
      <Put x={490} y={560} at={say('hold the text', -0.1)} style={lift}><Barrier size={420} /></Put>
      <Strip x={490} y={850} size={56} tone="cream" tilt={-1} at={say('hold the text', 0.1)}>hold, then check</Strip>
      {['It is', 'a coffee.'].map((t, i) => <Put key={t} x={1260 + i * 330} y={300} at={say('piece by piece', i * 0.25 - 0.1)} tilt={i ? 2 : -2}><Entry w={300} h={130} size={52} colour={P.blue}>{t}</Entry></Put>)}
      {[1260, 1590].map((x, i) => <Put key={x} x={x} y={560} at={say('piece by piece', i * 0.25 + 0.1)} style={lift}><Magnifier size={210} colour={P.cream} /></Put>)}
      <Strip x={1430} y={850} size={56} tone="red" tilt={1} at={say('may slip through', -0.1)}>something may slip</Strip>
    </>
  );
};

const CafeChoice: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={420} at={0} tilt={-1}><Bubble size={52}>Two lattes, done.</Bubble></Put>
      <Thread from={[680, 440]} to={[800, 440]} bend={0} width={13} arrow at={say('a check before', -0.1)} />
      <Put x={970} y={440} at={say('a check before', 0)} style={lift}><Shield size={290} /></Put>
      <Thread from={[1130, 440]} to={[1290, 440]} bend={0} width={13} arrow at={say('before showing', 0)} />
      <Put x={1500} y={450} at={say('before showing', 0.2)} style={lift}><Guest size={370} /></Put>
      <Strip x={970} y={790} size={66} tone="red" tilt={-1} at={say('safer choice', -0.1)}>check first</Strip>
    </>
  );
};

const BrokeOff: FC = () => {
  const say = useSay();
  return (
    <>
      {([['started', P.leaf], ['text', P.blue], ['text', P.blue]] as const).map(([t, c], i) => <Put key={i} x={310 + i * 420} y={430} at={i * 5} tilt={i % 2 ? 1 : -1}><Entry w={360} h={170} size={64} colour={c}>{t}</Entry></Put>)}
      <Put x={1580} y={430} at={say('break off', -0.1)}><Missing w={370} h={180} size={58}>finished?</Missing></Put>
      <Strip x={1000} y={760} size={68} tone="red" tilt={-1} at={say('the last event', -0.1)}>wait for the last event</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={930} y={450} at={0} style={lift}><Faucet size={600} /></Put>
      <Strip x={330} y={690} size={56} tone="ink" tilt={-1} at={say('show them the', 0)}>show the text</Strip>
      <Strip x={1520} y={690} size={52} tone="red" tilt={1} at={say('a status line', -0.1)}>or a status line</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1540} y={620} at={6} style={lift}><Faucet size={440} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: EmptyWindow, push: true },
  { Scene: PieceByPiece, ground: 'night' },
  { Scene: NotFaster },
  { Scene: ManyEvents, ground: 'blueprint' },
  { Scene: OtherNames, ground: 'wood' },
  { Scene: OurTest, ground: 'map' },
  { Scene: ThinksFirst, ground: 'night' },
  { Scene: ThinkLess },
  { Scene: InAgent, ground: 'wood' },
  { Scene: WholeReply, ground: 'blueprint' },
  { Scene: ShowWait },
  { Scene: StatusLine, push: true },
  { Scene: SaySo, ground: 'night' },
  { Scene: NoWayBack, ground: 'dark' },
  { Scene: ChecksNeed },
  { Scene: TwoChoices, ground: 'wood' },
  { Scene: CafeChoice, ground: 'blueprint' },
  { Scene: BrokeOff, ground: 'dark' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 19.5',
  title: 'Why do a few seconds ==feel so long?==',
  Art: () => <Motif />,
};
