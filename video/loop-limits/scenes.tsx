// AI Agents 5.3, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red stop sign is the motif: a limit you set yourself. The red loop is the agent loop from 5.1.
import type { FC, ReactNode } from 'react';
import {
  Bar, Bubble, CafeSet, Clipboard, Clock, CodeLaptop, Coin, EndCard, Eye, Figure, FileSheet, Guest, Half, lift, LoopArrow, Mark, Missing,
  ModelHead, Note, P, Photo, Printer, Put, Question, Scone, Server, Slip, Staff, StepCard, StopSign, Stopwatch, Strike, Strip, Thread, Ticket,
  useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={600} tilt={-2} style={lift}><StopSign size={440} /></Put>;

const AnyScones: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1300} y={810} at={0} style={lift}><Guest size={360} /></Put>
      <Put x={1470} y={360} at={say('asks the café', 0.2)} tilt={-1}><Bubble size={56} w={660}>Is there anything with scones?</Bubble></Put>
      <Put x={1660} y={740} at={say('sold out', -0.4)} style={lift}><Scone size={300} gone /></Put>
      <Strip x={1660} y={900} size={56} tone="red" tilt={-1} at={say('sold out')}>sold out</Strip>
    </>
  );
};

const Again: FC = () => {
  const say = useSay();
  const at = [say('checks again', -0.5), say('and again'), say('hoping for'), say('Each check')];
  return (
    <>
      <Put x={330} y={360} at={0} style={lift}><ModelHead size={310} /></Put>
      {at.map((t, i) => (
        <div key={i}>
          <Put x={740 + i * 300} y={320} at={t} tilt={i % 2 ? 2 : -2} style={lift}><StepCard name="scones?" w={260} h={280} size={46} colour={P.blue}><Scone size={200} gone /></StepCard></Put>
        </div>
      ))}
      <Strip x={1190} y={570} size={56} tone="cream" tilt={-1} at={say('another request')}>every check is a request</Strip>
      <Put x={1050} y={840} at={say('the customer is', -0.2)} style={lift}><Guest size={260} /></Put>
      <Put x={1350} y={830} at={say('the customer is', 0.1)} style={lift}><Clock size={220} spin={3} /></Put>
      <Strip x={1640} y={840} size={56} tone="red" tilt={1} at={say('is waiting')}>waiting</Strip>
    </>
  );
};

const Decides: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={450} at={0} style={lift}><ModelHead size={400} /></Put>
      <Slip x={480} y={800} size={72} at={say('another tool', -0.3)}>one more tool?</Slip>
      <Put x={1370} y={440} at={say('So the loop')} style={lift}><LoopArrow size={520} spin={2.4} /></Put>
      <Strip x={1370} y={850} size={62} tone="red" tilt={-1} at={say('for as long')}>as long as it wants</Strip>
    </>
  );
};

const Three: FC = () => {
  const say = useSay();
  return (
    <>
      {([['steps', say('on the steps')], ['time', say('the time and')], ['tokens', say('the tokens of')]] as const).map(([t, at], i) => (
        <div key={t}>
          <Put x={400 + i * 560} y={460} at={i * 7} tilt={[-2, 0, 2][i]} style={lift}><StopSign size={330} /></Put>
          <Slip x={400 + i * 560} y={850} size={92} tilt={[-1.5, 1, -1][i]} at={at}>{t}</Slip>
        </div>
      ))}
    </>
  );
};

const Steps: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2, 3].map((i) => <Put key={i} x={290 + i * 270} y={430} at={i * 9} tilt={i % 2 ? 1.5 : -1.5} style={lift}><StepCard name={`request`} w={240} h={320} size={46} colour={P.blue}><Wrench size={78} /></StepCard></Put>)}
      <Put x={1390} y={500} at={say('That limit catches')} style={lift}><StopSign size={250} /></Put>
      <Put x={1680} y={430} at={say('keeps on calling')}><Missing w={250} h={320} size={38}>one more</Missing></Put>
      <Strip x={560} y={780} size={62} tone="cream" tilt={-1} at={say('number of requests')}>steps = requests</Strip>
      <Put x={1080} y={810} at={say('like the one')} style={lift}><Scone size={260} gone /></Put>
    </>
  );
};

const Time: FC = () => {
  const say = useSay();
  const tools = say('the time your');
  return (
    <>
      <Put x={360} y={360} at={0} style={lift}><Stopwatch size={330} spin={2.5} /></Put>
      <Bar x={660} y={340} w={220} h={150} label="model" at={say('the start of')} />
      <Bar x={880} y={340} w={300} h={150} label="tool" colour={P.green} at={tools} />
      <Bar x={1180} y={340} w={180} h={150} label="model" at={tools + 8} />
      <Bar x={1360} y={340} w={180} h={150} label="tool" colour={P.green} at={tools + 14} />
      <Note x={1040} y={500} size={48} at={tools}>your tools count too</Note>
      <Put x={1680} y={400} at={say('So it also', 0.1)} style={lift}><StopSign size={210} /></Put>
      <Strip x={560} y={790} size={62} tone="ink" tilt={-1} at={say('slow tools')}>slow tools</Strip>
      <Put x={1130} y={810} at={say('and a customer')} style={lift}><Guest size={260} /></Put>
      <Strip x={1510} y={800} size={62} tone="red" tilt={1} at={say('kept waiting')}>kept waiting</Strip>
    </>
  );
};

const Tokens: FC = () => {
  const say = useSay();
  const add = say('Added up');
  return (
    <>
      <Put x={360} y={450} at={0} style={lift}><Server size={320} /></Put>
      <Note x={360} y={710} size={48} at={say('a hosted provider')}>the provider bills</Note>
      {[1, 2, 3, 4, 5].map((n, c) => Array.from({ length: n }, (_, i) => <Put key={`${c}${i}`} x={760 + c * 210} y={740 - i * 84} at={c ? add + c * 7 + i * 2 : say('provider bills', -0.3)} style={lift}><Coin size={150} /></Put>))}
      <Thread from={[680, 300]} to={[1790, 300]} bend={0} width={9} dashed at={say('getting expensive', -0.5)} />
      <Note x={870} y={220} size={48} at={say('getting expensive', -0.3)}>your limit</Note>
      <Strip x={1180} y={920} size={60} tone="red" tilt={-1} at={say('the whole run')}>over the whole run</Strip>
    </>
  );
};

const Numbers: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={500} at={0} style={lift}><Server size={300} /></Put>
      <Put x={400} y={210} at={say('what the numbers')}><Question size={105} /></Put>
      <Mark x={560} y={680} size={130} at={say('so take them')} />
      <Thread from={[700, 430]} to={[930, 430]} bend={0.1} width={11} arrow at={say('so take them')} />
      <Put x={1130} y={440} at={say('from the job', -0.2)} tilt={-2} style={lift}><Ticket size={310} label="order" /></Put>
      <Slip x={1570} y={350} size={70} tilt={-1} at={say('a few steps')}>a few steps</Slip>
      <Slip x={1575} y={550} size={56} tilt={1.5} at={say('several seconds')}>several seconds</Slip>
      <Strip x={1130} y={820} size={60} tone="red" tilt={-1} at={say('from the job')}>ask the job</Strip>
    </>
  );
};

const TenSteps: FC = () => {
  const say = useSay();
  return (
    <>
      <Figure x={380} y={390} to={10} at={say('ten steps', -0.2)} size={360} />
      <Note x={380} y={650} size={56} at={say('ten steps')}>steps</Note>
      <Put x={920} y={380} at={say('a minute are')} style={lift}><Stopwatch size={310} spin={2} /></Put>
      <Note x={920} y={650} size={56} at={say('a minute are')}>a minute</Note>
      <Put x={1500} y={370} at={say('With a slow')} style={lift}><CodeLaptop size={420} /></Put>
      <Put x={1660} y={470} at={say('With a slow', 0.2)} style={lift}><ModelHead size={190} colour={P.green} /></Put>
      <Strip x={1500} y={690} size={58} tone="red" tilt={1} at={say('allow more time')}>more time</Strip>
      <Strip x={650} y={850} size={58} tone="ink" tilt={-1} at={say('are generous')}>generous for one order</Strip>
    </>
  );
};

const TooTight: FC = () => {
  const say = useSay();
  const wide = say('look at a few');
  return (
    <>
      {[520, 760, 1080].map((w, i) => (
        <div key={w}>
          <Note x={260} y={270 + i * 200} size={46} at={i * 4}>{`order ${'ABC'[i]}`}</Note>
          <Bar x={420} y={270 + i * 200} w={w} h={120} at={i * 4 + 4} colour={P.green} />
        </div>
      ))}
      <Thread from={[1060, 170]} to={[1060, 780]} bend={0} width={12} at={say('so tight')} outAt={wide} />
      <Mark x={1290} y={670} size={150} at={say('normal orders')} outAt={wide} />
      <Strip x={1060} y={860} size={56} tone="red" tilt={-1} at={say('so tight')} outAt={wide}>too tight</Strip>
      <Thread from={[1650, 170]} to={[1650, 780]} bend={0} width={12} at={wide + 8} />
      <Strip x={1520} y={860} size={56} tone="cream" tilt={1} at={wide + 12}>room to finish</Strip>
      <Put x={900} y={860} at={wide + 4}><Eye size={200} /></Put>
    </>
  );
};

const BeforeEach: FC = () => {
  const say = useSay();
  const stop = say('it stops');
  return (
    <>
      <Put x={500} y={480} at={0} style={lift}><LoopArrow size={480} spin={2.2} stopAt={stop} /></Put>
      <Put x={1130} y={480} at={say('your code checks')} tilt={2} style={lift}>
        <Clipboard size={380} colour={P.slate}>{['steps', 'time', 'tokens'].map((t, i) => <g key={t}><rect x="4" y={26 + i * 58} width="24" height="24" fill="none" stroke={P.ink} strokeWidth="4" /><text x="42" y={47 + i * 58} fontFamily="Inter" fontWeight="800" fontSize="27" fill={P.ink}>{t}</text></g>)}</Clipboard>
      </Put>
      <Thread from={[900, 480]} to={[775, 480]} bend={0} tone="cream" width={11} arrow at={say('before every', -0.1)} />
      <Strip x={500} y={880} size={54} tone="cream" tilt={-1} at={say('before every')}>before every request</Strip>
      <Put x={1610} y={520} at={stop - 8} tilt={-2} style={lift}><StopSign size={300} /></Put>
    </>
  );
};

const Endings: FC = () => {
  const say = useSay();
  const rows: [string, boolean, number][] = [['cut off', false, say('cut off')], ['refused', false, say('or refused')], ['answer', true, say("isn't an answer")]];
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={410} at={0} style={lift}><LoopArrow size={380} /></Put>
        <Strip x={480} y={790} size={54} tone="cream" tilt={-1} at={say('is a success', -0.4)}>it ended, so it worked?</Strip>
        <Strike x={480} y={790} w={860} at={say('But a reply')} tilt={-2} />
      </Half>
      <Half side="right" kind="paper">
        {rows.map(([t, ok, at], i) => (
          <div key={t}>
            <Slip x={1330} y={260 + i * 220} size={84} tilt={[-1.5, 1, -1][i]} at={at}>{t}</Slip>
            <Mark x={1650} y={260 + i * 220} ok={ok} size={130} at={at + 6} />
          </div>
        ))}
        <Strip x={1430} y={920} size={48} tone="red" tilt={1} at={say("it shouldn't go")}>only this goes out</Strip>
      </Half>
    </>
  );
};

const Stuck: FC = () => {
  const say = useSay();
  const face = (t: ReactNode) => <div style={{ width: 300, height: 480, borderRadius: 36, background: '#23282d', border: '18px solid #23282d', boxSizing: 'border-box' }}><div style={{ height: '100%', background: P.cream, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 12 }}>{t}</div></div>;
  return (
    <>
      <Put x={400} y={480} at={0} style={lift}><Guest size={400} /></Put>
      <Put x={400} y={170} at={say('would leave')}><Question size={90} /></Put>
      <Put x={960} y={430} at={say('An error message')} tilt={-2} style={lift}>{face(<span style={{ fontFamily: '"JetBrains Mono"', fontWeight: 700, fontSize: 58, color: P.red }}>Error</span>)}</Put>
      <Put x={1480} y={430} at={say('an empty line')} tilt={2} style={lift}>{face(<div style={{ width: 160, height: 12, background: '#cfc8b4' }} />)}</Put>
      <Note x={960} y={740} size={46} at={say('An error message')}>an error</Note>
      <Note x={1480} y={740} size={46} at={say('an empty line')}>an empty line</Note>
      <Strip x={400} y={800} size={62} tone="red" tilt={-1} at={say('leave them stuck', 0.2)}>stuck</Strip>
    </>
  );
};

const HandOver: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={660} at={0} style={lift}><Staff size={440} /></Put>
      <Put x={560} y={240} at={say('says sorry')} tilt={-1}><Bubble size={56} w={800}>Sorry, I couldn't finish that. A member of staff will help you.</Bubble></Put>
      <Put x={1420} y={370} at={say('For the staff')} style={lift}><Printer size={420} /></Put>
      <Strip x={1420} y={760} size={64} tone="red" tilt={-1} at={say('which limit')}>step limit</Strip>
      <Note x={1420} y={890} size={46} at={say('For the staff', 0.3)}>for the staff</Note>
    </>
  );
};

const Others: FC = () => {
  const say = useSay();
  return (
    <>
      <Photo x={520} y={460} w={440} h={440} name="a research agent" at={say('Other programs', 0.4)} art={<ModelHead size={250} colour={P.green} />} />
      <Thread from={[770, 460]} to={[960, 460]} bend={0.1} width={11} arrow at={say('could return')} />
      {[0, 1].map((i) => <Put key={i} x={1130 + i * 270} y={420} at={say('could return', 0.2 + i * 0.25)} tilt={i ? 2 : -2} style={lift}><FileSheet w={240} name="page"><div style={{ padding: 24 }}>{[90, 70, 80].map((l) => <div key={l} style={{ width: `${l}%`, height: 14, marginBottom: 22, background: '#8f8a7a' }} />)}</div></FileSheet></Put>)}
      <Put x={1670} y={420} at={say('found so far', 0.2)}><Missing w={220} h={290} size={40} colour={P.slate}>not yet</Missing></Put>
      <Note x={1270} y={650} size={48} at={say('found so far')}>found so far</Note>
      <Strip x={1330} y={850} size={62} tone="red" tilt={-1} at={say('Just decide')}>decide beforehand</Strip>
    </>
  );
};

const WholeRun: FC = () => {
  const say = useSay();
  const all = say('sees all of it', -0.3);
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => <Bar key={i} x={330 + i * 260} y={540} w={236} h={120} label={`step`} at={i * 3} colour={i === 2 ? P.slate : P.blue} />)}
      <Put x={968} y={200} at={3} style={lift}><Server size={190} /></Put>
      <Thread from={[968, 330]} to={[968, 465]} bend={0} tone="cream" width={10} arrow at={say('can limit a run')} />
      <Note x={1290} y={200} size={46} at={say('from their side')}>their side</Note>
      <Thread from={[330, 660]} to={[1606, 660]} bend={0} width={12} at={all} dur={20} />
      <Put x={968} y={830} at={say('But your loop')} style={lift}><CodeLaptop size={330} /></Put>
      <Put x={620} y={830} at={all}><Eye size={210} /></Put>
      <Strip x={1420} y={830} size={56} tone="red" tilt={-1} at={all + 8}>the whole run</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={800} y={490} at={-1} tilt={-2} style={lift}><StopSign size={380} /></Put>
      {([['steps', 'on steps'], ['time', 'time and'], ['tokens', 'tokens do']] as const).map(([t, p], i) => <Slip key={t} x={330} y={270 + i * 210} size={80} tilt={[-1.5, 1, -1][i]} at={say(p)}>{t}</Slip>)}
      <Thread from={[1040, 440]} to={[1240, 440]} bend={0.1} width={11} arrow at={say('and then a')} />
      <Put x={1480} y={460} at={say('a person takes', -0.1)} style={lift}><Staff size={400} /></Put>
      <Strip x={1480} y={800} size={58} tone="red" tilt={1} at={say('takes over')}>a person</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={640} at={6} tilt={-2} style={lift}><StopSign size={310} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: AnyScones, push: true },
  { Scene: Again, ground: 'dark' },
  { Scene: Decides },
  { Scene: Three, ground: 'night' },
  { Scene: Steps, ground: 'wood' },
  { Scene: Time, still: 9 },
  { Scene: Tokens, ground: 'dark' },
  { Scene: Numbers, ground: 'map' },
  { Scene: TenSteps },
  { Scene: TooTight, ground: 'blueprint' },
  { Scene: BeforeEach, ground: 'wood' },
  { Scene: Endings },
  { Scene: Stuck, ground: 'night' },
  { Scene: HandOver },
  { Scene: Others, ground: 'map' },
  { Scene: WholeRun, ground: 'blueprint' },
  { Scene: Answer, still: 8.1 },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 5.3',
  title: "What stops an agent ==that won't stop?==",
  Art: () => <Put x={1500} y={600} tilt={-2} style={lift}><StopSign size={440} /></Put>,
};
