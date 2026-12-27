// AI Agents 19.4, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red mailbox is the motif: many requests, sent off together. A cream envelope = one request with its own name.
import type { FC } from 'react';
import {
  Bar, Bubble, CafeSet, Carry, Clock, Doc, EndCard, Entry, Envelope, FACE, Gavel, Globe, Guest, Laptop, Mailbox, Mark, Missing, ModelHead, P, PlanBoard, Put, Review, RunningShoe, StepCard, Strip, Tag, Thread, lift, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => (
  <>
    <Put x={1440} y={580} style={lift}><Mailbox size={440} label="batch" /></Put>
    <Put x={1670} y={330} tilt={12} style={lift}><Envelope size={190} /></Put>
    <Put x={1695} y={510} tilt={-8} style={lift}><Envelope size={190} /></Put>
  </>
);
const Named: FC<{ name: string; w?: number; colour?: string }> = ({ name, w = 420, colour }) => (
  <div style={{ position: 'relative', width: w }}><Envelope size={w} colour={colour} /><div style={{ position: 'absolute', left: 0, right: 0, bottom: w * 0.07, textAlign: 'center' }}><span style={{ background: P.cream, fontFamily: FACE.mono, fontWeight: 700, fontSize: w * 0.105, color: P.ink, padding: '4px 14px' }}>{name}</span></div></div>
);

const EveryNight: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      {([['positive', 'green', 'positive', 420], ['mixed', 'ink', 'mixed or', 960], ['negative', 'red', 'negative', 1500]] as const).map(([t, tone, p, x], i) => (
        <div key={t}>
          <Put x={x} y={620} at={i ? say("yesterday's reviews", i * 0.25 - 0.3) : 0} tilt={i - 1}><Review w={490} size={44} stars={[5, 3, 1][i]} lines={[{ text: null }, { text: null }]} /></Put>
          <Strip x={x} y={860} size={60} tone={tone} tilt={1 - i} at={say(p, -0.1)}>{t}</Strip>
        </div>
      ))}
    </>
  );
};

const Nobody: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={430} at={0}><Missing w={460} h={460} size={52}>nobody waits</Missing></Put>
      <Put x={1330} y={420} at={say('But at the', 0)} style={lift}><RunningShoe size={640} /></Put>
      <Strip x={1330} y={780} size={66} tone="red" tilt={-1} at={say('pays for speed', -0.1)}>speed, at full price</Strip>
    </>
  );
};

const ABatch: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1130} y={560} at={0} style={lift}><Mailbox size={430} label="batch" /></Put>
      <Carry from={[260, 300]} to={[1010, 420]} at={say('hand over many', -0.3)} dur={16} every={7} times={6} bend={0.12}><Envelope size={210} /></Carry>
      <Strip x={420} y={600} size={56} tone="cream" tilt={-1} at={say('many requests', -0.1)}>many at once</Strip>
      <Strip x={420} y={750} size={56} tone="cream" tilt={1} at={say('within a day', -0.1)}>within a day</Strip>
      <Strip x={1580} y={360} size={62} tone="red" tilt={2} at={say('you pay half', -0.1)}>half price</Strip>
    </>
  );
};

const ADay: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={430} at={0} style={lift}><Clock size={420} spin={2} /></Put>
      <Bar x={720} y={340} w={1020} h={170} colour={P.slate} label="24 hours" at={say('within twenty', -0.2)} dur={20} />
      <Bar x={720} y={590} w={330} h={170} colour={P.red} label="often" at={say('often', -0.2)} />
      <Strip x={1390} y={590} size={62} tone="red" tilt={-1} at={say('much faster', -0.1)}>much faster</Strip>
      <Strip x={1230} y={820} size={54} tone="ink" tilt={1} at={say('within twenty', 0.6)}>that is their aim</Strip>
    </>
  );
};

const SmallModel: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={430} at={0} style={lift}><ModelHead size={280} colour={P.leaf} /></Put>
      <Strip x={450} y={780} size={62} tone="green" tilt={-1} at={say('a small model', -0.1)}>a small model</Strip>
      {[0, 1, 2, 3, 4].map((i) => <Put key={i} x={1330 + (i % 2) * 60 - 30} y={650 - i * 100} at={i ? say("there's a lot", i * 0.12 - 0.2) : 2} tilt={i % 2 ? 3 : -2}><Review w={520} size={40} stars={5 - i} lines={[{ text: null }]} /></Put>)}
      <Strip x={1330} y={880} size={58} tone="cream" tilt={1} at={say('job is easy', -0.1)}>easy, and a lot of it</Strip>
    </>
  );
};

const AList: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={170} size={60} tone="cream" tilt={-1} at={0}>one list</Strip>
      {[1, 2, 3].map((n, i) => (
        <div key={n}>
          <Put x={400 + i * 560} y={480} at={say('your requests', i * 0.25 - 0.2)} tilt={i - 1} style={lift}><Envelope size={440} /></Put>
          <Put x={400 + i * 560} y={760} at={say('a name of', i * 0.2 - 0.2)}><Entry w={400} h={110} size={56} colour={P.red}>{`review-0${n}`}</Entry></Put>
        </div>
      ))}
    </>
  );
};

const SendAsk: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={370} y={440} at={0} style={lift}><Laptop size={460} /></Put>
      <Put x={1530} y={440} at={3} style={lift}><Mailbox size={320} post={false} label="batch" /></Put>
      <Thread from={[620, 340]} to={[1340, 340]} bend={0.12} width={12} arrow at={say('send the list', 0)} />
      <Put x={950} y={205} at={say('send the list', 0.1)} style={lift}><Envelope size={190} /></Put>
      <Thread from={[620, 520]} to={[1340, 520]} bend={-0.12} width={10} dashed arrow at={say('you ask from', 0)} />
      <Put x={950} y={690} at={say('the job is done', -0.2)}><Bubble size={56}>Done yet?</Bubble></Put>
      <Strip x={950} y={890} size={60} tone="red" tilt={-1} at={say('Every five', 0)}>every 5 minutes</Strip>
    </>
  );
};

const Morning: FC = () => {
  const say = useSay();
  return (
    <>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 260, background: '#8b8577' }} />
      <Put x={1430} y={330} at={say('in the morning', -0.4)} style={lift}><div style={{ width: 300, height: 300, borderRadius: '50%', background: P.marker }} /></Put>
      <Put x={620} y={600} at={0} style={lift}><Laptop size={680} /></Put>
      <Mark x={620} y={530} ok size={260} at={say('check once', 0)} />
      <Strip x={1420} y={690} size={50} tone="ink" tilt={-1} at={say('in the morning', -0.1)}>once, in the morning</Strip>
    </>
  );
};

const AnyOrder: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={520} at={0} style={lift}><Mailbox size={310} label="done" /></Put>
      {([['review-03', 280], ['review-01', 520], ['review-02', 760]] as const).map(([n, y], i) => (
        <div key={n}><Strip x={810} y={y} size={56} tone="cream" at={say('arrive in any', i * 0.3)}>{`${i + 1}.`}</Strip><Put x={1220} y={y} at={say('arrive in any', i * 0.3)} tilt={i - 1}><Entry w={620} h={150} size={70} colour={i ? P.slate : P.red}>{n}</Entry></Put></div>
      ))}
    </>
  );
};

const ByName: FC = () => {
  const say = useSay();
  const q = ['review-01', 'review-02', 'review-03'];
  const a = ['review-03', 'review-01', 'review-02'];
  return (
    <>
      <Strip x={400} y={170} size={54} tone="ink" tilt={-1} at={0}>questions</Strip>
      <Strip x={1520} y={170} size={54} tone="ink" tilt={1} at={0}>answers</Strip>
      {q.map((n, i) => <Put key={n} x={400} y={350 + i * 210} at={i * 3}><Entry w={480} h={140} size={60}>{n}</Entry></Put>)}
      {a.map((n, i) => <Put key={n} x={1520} y={350 + i * 210} at={i * 3 + 4}><Entry w={480} h={140} size={60} colour={P.leaf}>{n}</Entry></Put>)}
      {q.map((n, i) => <Thread key={n} from={[655, 350 + i * 210]} to={[1265, 350 + a.indexOf(n) * 210]} bend={0} width={11} arrow at={say('to its question', i * 0.35 - 0.2)} />)}
      <Strip x={960} y={930} size={58} tone="red" tilt={-1} at={say('never by its', -0.1)}>by name, not position</Strip>
    </>
  );
};

const NotAll: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={200} size={84} tone="green" tilt={-1.5} at={0}>finished</Strip>
      {[1, 2, 3].map((n, i) => (
        <div key={n}><Put x={400 + i * 560} y={520} at={say('every request', i * 0.15 - 0.3)} tilt={i - 1} style={lift}><Named name={`review-0${n}`} w={440} /></Put><Mark x={400 + i * 560} y={820} ok={n !== 2} size={150} at={say('single requests', i * 0.25)} /></div>
      ))}
    </>
  );
};

const SendAgain: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1430} y={540} at={0} style={lift}><Mailbox size={410} label="again" /></Put>
      <Put x={480} y={430} at={0} tilt={-2} style={lift}><Named name="review-02" w={560} /></Put>
      <Thread from={[800, 420]} to={[1180, 380]} bend={0.15} width={14} arrow at={say('send the failed', 0)} />
      <Strip x={480} y={790} size={62} tone="red" tilt={1} at={say('the failed ones', -0.1)}>failed</Strip>
    </>
  );
};

const Fits: FC = () => {
  const say = useSay();
  return (
    <>
      {([['summaries', 'Summaries', 330, P.blue, <Doc key="a" size={170} />], ['labels', 'labels and', 760, P.marker, <Tag key="b" size={270} text="mixed" colour={P.marker} />], ['translations', 'translations', 1190, P.leaf, <Globe key="c" size={210} />], ['judging', 'a model that judges', 1620, P.red, <Gavel key="d" size={260} />]] as const).map(([t, p, x, c, art], i) => (
        <div key={t}><Put x={x} y={410} at={i ? say(p, -0.1) : 0} tilt={i % 2 ? 1.5 : -1.5}><StepCard name={t} w={390} h={420} size={50} colour={c}>{art}</StepCard></Put><Mark x={x} y={730} ok size={130} at={say('None of those', i * 0.2)} /></div>
      ))}
    </>
  );
};

const AgentsDont: FC = () => {
  const say = useSay();
  return (
    <>
      {(['tool call', 'result', 'next step'] as const).map((t, i) => <Put key={t} x={330} y={260 + i * 260} at={i ? say(['', 'last tool result', 'next step'][i], -0.1) : 0}><Entry w={440} h={140} size={60} colour={[P.blue, P.leaf, P.red][i]}>{t}</Entry></Put>)}
      <Thread from={[330, 335]} to={[330, 440]} bend={0} width={13} arrow at={say('depends on', -0.1)} />
      <Thread from={[330, 595]} to={[330, 700]} bend={0} width={13} arrow at={say('depends on', 0.2)} />
      <Put x={1290} y={560} at={say("you can't put", -0.2)} style={lift}><Mailbox size={410} label="batch" /></Put>
      <Mark x={1290} y={540} size={420} at={say('into one batch', -0.1)} />
      <Strip x={860} y={940} size={52} tone="ink" tilt={-1} at={say('whole agent run', 0)}>not an agent run</Strip>
    </>
  );
};

const ChatCant: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={660} at={0} style={lift}><Guest size={440} /></Put>
      <Put x={560} y={270} at={4} tilt={-1}><Bubble size={60}>Is anybody there?</Bubble></Put>
      <Put x={1380} y={410} at={say('is waiting for', -0.1)} style={lift}><Clock size={400} spin={3} /></Put>
      <Strip x={1380} y={760} size={58} tone="red" tilt={-1} at={say("isn't a promise", -0.1)}>no promise</Strip>
    </>
  );
};

const AskFirst: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={690} y={490} at={0} tilt={-1}><PlanBoard w={1000} size={62} lines={[{ text: 'Is anybody waiting?', at: say('anybody is waiting', -0.1) }, { text: 'Does one need another?', at: say('one request needs', -0.1) }]} /></Put>
      <Strip x={1530} y={430} size={96} tone="cream" tilt={2} at={say('one request needs', 0.6)}>no + no</Strip>
      <Strip x={1530} y={610} size={60} tone="green" tilt={-1} at={say('result of another', 0)}>= a batch</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={540} at={0} style={lift}><Mailbox size={460} label="batch" /></Put>
      <Strip x={370} y={360} size={58} tone="ink" tilt={-1} at={say('work can wait', -0.1)}>it can wait</Strip>
      <Put x={370} y={600} at={say('send it as', -0.1)} tilt={-3} style={lift}><Envelope size={300} /></Put>
      <Strip x={1540} y={480} size={54} tone="red" tilt={1} at={say('match the answers', -0.1)}>match by name</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={600} at={6} tilt={2} style={lift}><Mailbox size={390} label="batch" /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: EveryNight, push: true },
  { Scene: Nobody, ground: 'night' },
  { Scene: ABatch, ground: 'dark' },
  { Scene: ADay },
  { Scene: SmallModel, ground: 'wood' },
  { Scene: AList, ground: 'blueprint' },
  { Scene: SendAsk, ground: 'map' },
  { Scene: Morning, ground: 'sky' },
  { Scene: AnyOrder, ground: 'wood' },
  { Scene: ByName },
  { Scene: NotAll, ground: 'dark' },
  { Scene: SendAgain, ground: 'blueprint' },
  { Scene: Fits, ground: 'wood' },
  { Scene: AgentsDont },
  { Scene: ChatCant, ground: 'night' },
  { Scene: AskFirst, ground: 'blueprint' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 19.4',
  title: "Why pay for ==speed you don't need?==",
  Art: () => <Motif />,
};
