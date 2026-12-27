// AI Agents 17.3, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red target is the motif: one dart is one trial, and a dart in the middle passed. Green dot = passed, red dot = failed.
import type { FC } from 'react';
import {
  CafeSet, CoinStack, Dots, EndCard, Entry, Guest, HITS, lift, LoopArrow, Mark, MISSES, ModelHead, Newsletter, OrderPad, P, Put, Question, Ring, ScoreCard, Staff, StepCard, Stopwatch, Strike, Strip, Target,
  Thread, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1450} y={620} style={lift}><Target size={560} darts={[...HITS.slice(0, 2), MISSES[0]]} /></Put>;

const TwoRuns: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={400} y={640} at={say('and nineteen pass', -0.1)} tilt={-2}><ScoreCard w={430} size={190} value="19" label="of 20 passed" colour={P.green} /></Put>
      <Put x={930} y={640} at={say('only eighteen', -0.1)} tilt={2}><ScoreCard w={430} size={190} value="18" label="of 20 passed" colour={P.red} tone={P.redInk} /></Put>
      <Put x={1560} y={800} at={0} style={lift}><Staff size={400} /></Put>
    </>
  );
};

const Worse: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={500} at={0} style={lift}><ModelHead size={340} /></Put>
      <Thread from={[530, 430]} to={[1360, 430]} bend={0.3} width={14} arrow at={say('a different way', -0.2)} dur={22} />
      <Thread from={[530, 570]} to={[1360, 570]} bend={-0.3} tone="cream" width={14} arrow at={say('each time', -0.1)} dur={22} />
      <Put x={1570} y={500} at={6} tilt={2} style={lift}><OrderPad w={330} /></Put>
      <Put x={945} y={500} at={say('get worse', -0.1)} style={lift}><Question size={150} colour={P.marker} /></Put>
      <Strip x={945} y={920} size={58} tone="cream" tilt={-1} at={say('the runs differ', -0.1)}>the runs differ</Strip>
    </>
  );
};

const SuccessRate: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={260} size={100} tone="red" tilt={-1} at={say('success rate', -0.2)}>success rate</Strip>
      <Put x={960} y={540} at={0} enter="fade"><Dots size={130} gap={0.28} marks={[1, 1, 0, 1, 1, 1, 1, 1, 1, 1]} at={2} step={3} /></Put>
      <Strip x={960} y={820} size={64} tone="ink" tilt={1} at={say('passed every check', -0.1)}>passed every check</Strip>
    </>
  );
};

const EachCase: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={460} y={480} at={0} tilt={-2}><ScoreCard w={600} size={230} value="93%" label="in total" /></Put>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i}>
          <Put x={1130} y={230 + i * 150} at={say('for each case', i * 0.12 - 0.1)}><Entry w={330} h={110} size={48} colour={P.slate}>{`case ${i + 1}`}</Entry></Put>
          <Put x={1500} y={230 + i * 150} at={say('for each case', i * 0.12)} enter="fade"><Dots size={92} marks={i === 3 ? [0, 0, 0] : [1, 1, 1]} /></Put>
        </div>
      ))}
      <Ring x={1500} y={680} r={68} ry={194} width={11} tone="marker" at={say('fails every time', -0.3)} />
      <Strip x={460} y={860} size={54} tone="red" tilt={-1} at={say('hides the fact', -0.1)}>hides one case</Strip>
    </>
  );
};

const HowItGotThere: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={170} size={60} tone="cream" tilt={-1} at={0}>how it got there</Strip>
      <Put x={380} y={500} at={say('Steps can', -0.2)} tilt={-2}><StepCard name="steps" w={440} h={450} size={62} colour={P.red}><LoopArrow size={250} spin={1.5} /></StepCard></Put>
      <Strip x={380} y={850} size={48} tone="red" tilt={-1} at={say('in circles', -0.1)}>in circles?</Strip>
      <Put x={960} y={500} at={say('tokens that', -0.2)} tilt={1}><StepCard name="tokens" w={440} h={450} size={62} colour={P.marker}><CoinStack count={6} w={170} step={28} /></StepCard></Put>
      <Strip x={960} y={850} size={48} tone="red" tilt={1} at={say('get expensive', -0.1)}>expensive?</Strip>
      <Put x={1540} y={500} at={say('and time that', -0.1)} tilt={-1}><StepCard name="time" w={440} h={450} size={62} colour={P.blue}><Stopwatch size={210} spin={4} /></StepCard></Put>
      <Strip x={1540} y={850} size={48} tone="red" tilt={-1} at={say('customers wait', 0)}>customers wait?</Strip>
    </>
  );
};

const Slower: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={280} y={290} size={56} tone="ink" tilt={-1} at={0}>before</Strip>
      {[0, 1, 2].map((i) => <Put key={i} x={540 + i * 150} y={290} at={say('three steps', i * 0.1 - 0.2)}><Entry w={128} h={150} size={64} colour={P.blue}>{i + 1}</Entry></Put>)}
      <Strip x={280} y={590} size={56} tone="red" tilt={1} at={say('now needs', -0.1)}>now</Strip>
      {Array.from({ length: 8 }, (_, i) => <Put key={i} x={540 + i * 150} y={590} at={say('needs eight', i * 0.08 - 0.1)}><Entry w={128} h={150} size={64} colour={P.red}>{i + 1}</Entry></Put>)}
      <Mark x={1120} y={290} ok size={160} at={say('still passes', -0.1)} />
      <Strip x={960} y={860} size={62} tone="ink" tilt={-1} at={say('slower and', -0.1)}>slower, more expensive</Strip>
    </>
  );
};

const OnceOrAlways: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={480} at={0} style={lift}><Target size={490} darts={[{ ...HITS[0], at: say('several times', -0.3) }, { ...MISSES[1], at: say('several times', 0) }, { ...MISSES[2], at: say('several times', 0.3) }]} /></Put>
      <Put x={1380} y={480} at={3} style={lift}><Target size={490} darts={HITS.map((h, i) => ({ ...h, at: say('several times', i * 0.3 - 0.2) }))} /></Put>
      <Strip x={500} y={850} size={66} tone="cream" tilt={-1} at={say('right once', -0.1)}>right once?</Strip>
      <Strip x={1380} y={850} size={66} tone="red" tilt={1} at={say('right every time', -0.1)}>right every time?</Strip>
    </>
  );
};

const PassAt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={530} y={530} at={0} style={lift}><Target size={620} darts={[{ ...MISSES[0], at: say('at least one', -0.9) }, { ...MISSES[2], at: say('at least one', -0.5) }, { ...HITS[0], at: say('at least one', 0) }]} /></Put>
      <Put x={1370} y={350} at={say('pass at three', -0.1)} tilt={1.5}><ScoreCard w={620} size={150} value="pass@3" /></Put>
      <Strip x={1370} y={620} size={66} tone="red" tilt={-1} at={say('at least one', -0.1)}>at least one of 3</Strip>
      <Mark x={1370} y={830} ok size={190} at={say('tries succeeds', 0)} />
    </>
  );
};

const Drafts: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={320} y={620} at={0} style={lift}><Staff size={400} /></Put>
      {[0, 1, 2].map((i) => <Put key={i} x={800 + i * 390} y={480} at={say('several drafts', i * 0.18 - 0.6)} tilt={[-2, 1, 3][i]}><Newsletter w={320} photo={i === 1} h={440} /></Put>)}
      <Ring x={1190} y={480} r={275} ry={215} width={12} at={say('one good draft', -0.1)} />
      <Strip x={1190} y={880} size={62} tone="red" tilt={-1} at={say('one good draft', 0.3)}>one is enough</Strip>
    </>
  );
};

const OneTry: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2].map((i) => (
        <div key={i}>
          <Put x={380 + i * 580} y={690} at={i === 0 ? 0 : say('the next customer', (i - 1) * 0.5 - 0.1)} style={lift}><Guest size={330} colour={[P.slate, P.blue, P.brown][i]} /></Put>
          <Put x={380 + i * 580} y={290} at={i === 0 ? say('a single try', -0.3) : say('gets another', (i - 1) * 0.4 - 0.2)} style={lift}><Target size={270} darts={[{ ...(i === 1 ? MISSES[0] : HITS[0]), at: i === 0 ? say('a single try', 0) : say('gets another', (i - 1) * 0.4 + 0.1) }]} /></Put>
          <Strip x={380 + i * 580} y={940} size={50} tone={i === 1 ? 'red' : 'cream'} tilt={i % 2 ? 1 : -1} at={i === 0 ? say('a single try', 0.1) : say('gets another', (i - 1) * 0.4 + 0.2)}>one try</Strip>
        </div>
      ))}
    </>
  );
};

const PassHat: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1380} y={530} at={0} style={lift}><Target size={620} darts={HITS.map((h, i) => ({ ...h, at: say('all three', i * 0.25 - 0.5) }))} /></Put>
      <Put x={530} y={350} at={say('pass hat three', -0.1)} tilt={-1.5}><ScoreCard w={620} size={150} value="pass^3" colour={P.red} tone={P.redInk} /></Put>
      <Strip x={530} y={620} size={76} tone="red" tilt={1} at={say('all three', -0.1)}>all 3 of 3</Strip>
      <Mark x={530} y={830} ok size={190} at={say('tries succeed', 0.1)} />
    </>
  );
};

const Stricter: FC = () => {
  const say = useSay();
  const bar = (h: number, c: string) => <div style={{ width: 300, height: h, background: c, boxShadow: '0 9px 14px rgba(20,16,10,.38)' }} />;
  return (
    <>
      <div style={{ position: 'absolute', left: 260, right: 260, top: 850, height: 8, background: P.cream }} />
      <Put x={400} y={850 - 600} at={say('seventy-five', -0.2)} anchor="corner">{bar(600, P.blue)}</Put>
      <Put x={550} y={360} at={say('seventy-five', 0)} enter="fade"><div style={{ fontSize: 110, fontWeight: 900, fontFamily: '"Playfair Display"', color: P.cream, fontVariantNumeric: 'lining-nums' }}>75%</div></Put>
      <Strip x={550} y={920} size={54} tone="cream" at={0}>one try</Strip>
      <Thread from={[760, 400]} to={[1170, 580]} bend={0.15} width={15} arrow at={say('three successes', 0)} />
      <Put x={1220} y={850 - 336} at={say('only about', -0.1)} anchor="corner">{bar(336, P.red)}</Put>
      <Put x={1370} y={620} at={say('forty-two', -0.1)} enter="fade"><div style={{ fontSize: 110, fontWeight: 900, fontFamily: '"Playfair Display"', color: P.cream, fontVariantNumeric: 'lining-nums' }}>42%</div></Put>
      <Strip x={1370} y={920} size={54} tone="red" at={say('three successes', -0.1)}>three in a row</Strip>
    </>
  );
};

const OneInFour: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={420} at={0} enter="fade"><Dots size={170} gap={0.3} marks={[1, 1, 0, 1]} at={3} step={8} /></Put>
      <Strip x={560} y={640} size={62} tone="ink" tilt={-1} at={say('one fails', -0.1)}>one of four fails</Strip>
      <Thread from={[1050, 420]} to={[1170, 420]} bend={0} width={15} arrow at={say('Pass at three', -0.1)} />
      <Put x={1500} y={430} at={say('Pass at three', 0)} tilt={1.5}><ScoreCard w={560} size={175} value="100%" label="pass@3" /></Put>
      <Strip x={1480} y={760} size={56} tone="red" tilt={-1} at={say('as if nothing', -0.1)}>hides the failure</Strip>
    </>
  );
};

const Honest: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={420} at={0} enter="fade"><Dots size={170} gap={0.3} marks={[1, 1, 0, 1]} /></Put>
      <Thread from={[1050, 420]} to={[1170, 420]} bend={0} width={15} arrow at={say('falls to', -0.3)} />
      <Put x={1500} y={430} at={say('falls to', -0.1)} tilt={-1.5}><ScoreCard w={560} size={210} value="25%" label="pass^3" colour={P.red} tone={P.redInk} /></Put>
      <Strip x={960} y={830} size={76} tone="red" tilt={-1} at={say("the honest one", -0.1)}>the honest number</Strip>
    </>
  );
};

const PassedOnce: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={480} at={0} style={lift}><ModelHead size={380} /></Put>
      <Strip x={1190} y={300} size={84} tone="green" tilt={-1} at={say('passed every case', -0.1)}>passed once</Strip>
      <Strike x={1190} y={300} w={820} at={say('But researchers', 0)} />
      <Put x={1190} y={580} at={say('the best agents', -0.1)} enter="fade"><Dots size={110} gap={0.3} marks={[1, 0, 1, 1, 0, 1]} at={say('the best agents')} step={5} /></Put>
      <Strip x={1190} y={820} size={66} tone="red" tilt={1} at={say('were inconsistent', -0.1)}>inconsistent</Strip>
      <Strip x={400} y={820} size={54} tone="ink" tilt={-1} at={say('of 2024', -0.1)}>best of 2024</Strip>
    </>
  );
};

const EightInARow: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={310} at={0} enter="fade"><Dots size={150} gap={0.28} marks={Array.from({ length: 8 }, () => null)} /></Put>
      <Put x={960} y={310} at={0} enter="fade"><Dots size={150} gap={0.28} marks={[1, 1, 1, 1, 1, 1, 1, 1]} at={say('succeeding eight', -1)} step={6} /></Put>
      <Strip x={960} y={510} size={56} tone="cream" tilt={-1} at={say('times in a row', -0.1)}>eight in a row</Strip>
      <Put x={960} y={780} at={say('was below', -0.1)} tilt={1}><ScoreCard w={900} size={170} value="below 25%" colour={P.red} tone={P.redInk} /></Put>
    </>
  );
};

const MaybeChance: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={935} y={300} at={say('three trials', -0.2)} enter="fade"><Dots size={80} marks={[1, 0, 1]} at={say('three trials', -0.1)} step={6} /></Put>
      <Put x={450} y={480} at={0} tilt={-2}><ScoreCard w={520} size={200} value="93%" label="before" /></Put>
      <Thread from={[740, 480]} to={[1130, 480]} bend={0.15} width={15} arrow at={say('percent to ninety', 0)} />
      <Put x={1440} y={480} at={say('percent to ninety', 0.2)} tilt={2}><ScoreCard w={520} size={200} value="90%" label="after" /></Put>
      <Put x={935} y={640} at={say('just be chance', -0.3)} style={lift}><Question size={120} colour={P.marker} /></Put>
      <Strip x={935} y={850} size={66} tone="red" tilt={-1} at={say('just be chance', -0.1)}>maybe just chance</Strip>
      <Strip x={935} y={150} size={54} tone="cream" tilt={1} at={0}>a small sample</Strip>
    </>
  );
};

const ClearSignal: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={420} y={320} size={60} tone="cream" tilt={-1} at={0}>last time</Strip>
      <Put x={1080} y={320} at={0} enter="fade"><Dots size={170} gap={0.35} marks={[1, 1, 1]} at={4} step={7} /></Put>
      <Strip x={420} y={620} size={60} tone="cream" tilt={1} at={say('and now fails', -0.1)}>this time</Strip>
      <Put x={1080} y={620} at={say('and now fails', -0.1)} enter="fade"><Dots size={170} gap={0.35} marks={[1, 0, 0]} at={say('and now fails')} step={7} /></Put>
      <Strip x={1080} y={870} size={70} tone="red" tilt={-1} at={say('a clear signal', -0.1)}>a clear signal</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={430} at={0} style={lift}><Target size={440} darts={HITS} /></Put>
      <Put x={340} y={470} at={say('if a person', -0.2)} style={lift}><Staff size={320} /></Put>
      <Strip x={350} y={760} size={52} tone="ink" tilt={-1} at={say('picks the best', -0.1)}>one good one</Strip>
      <Put x={1580} y={470} at={say('For customers', -0.1)} style={lift}><Guest size={320} /></Put>
      <Strip x={1540} y={760} size={52} tone="red" tilt={1} at={say('every try', -0.1)}>every try</Strip>
      <Put x={1540} y={900} at={say('has to succeed', -0.1)} enter="fade"><Dots size={90} marks={[1, 1, 1]} at={say('has to succeed')} step={5} /></Put>
      <Put x={350} y={900} at={say('the best result', 0)} enter="fade"><Dots size={90} marks={[0, 1, 0]} at={say('the best result')} step={5} /></Put>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1540} y={760} at={6} style={lift}><Target size={400} darts={HITS} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: TwoRuns, push: true },
  { Scene: Worse, ground: 'night' },
  { Scene: SuccessRate },
  { Scene: EachCase, ground: 'wood' },
  { Scene: HowItGotThere, ground: 'blueprint' },
  { Scene: Slower },
  { Scene: OnceOrAlways, ground: 'dark' },
  { Scene: PassAt, ground: 'wood' },
  { Scene: Drafts },
  { Scene: OneTry, ground: 'night' },
  { Scene: PassHat, ground: 'wood' },
  { Scene: Stricter, ground: 'blueprint' },
  { Scene: OneInFour },
  { Scene: Honest, ground: 'dark' },
  { Scene: PassedOnce, ground: 'map' },
  { Scene: EightInARow, ground: 'night' },
  { Scene: MaybeChance, ground: 'wood' },
  { Scene: ClearSignal, ground: 'blueprint' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 17.3',
  title: 'Is an agent that ==usually works good enough?==',
  Art: () => <Motif />,
};
