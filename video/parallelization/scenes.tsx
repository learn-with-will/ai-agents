// AI Agents 13.3, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red stopwatch is the motif: is anything faster when calls run together? Blue bars = model calls over time.
import type { FC } from 'react';
import {
  Bar, Barrier, Bubble, CafeSet, Cake, Calculator, Cloud, CodeLaptop, EndCard, Entry, Guest, KitchenScale, lift, Mark, Memo, ModelHead, P, Parrot, Put,
  Scissors, Scone, Server, StepCard, StopSign, Stopwatch, Strip, Thread, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const CHECKS = ['allergy', 'staff', 'hygiene'];
/** The review, as a typed card. */
const Review: FC<{ w?: number; size?: number; markAt?: number }> = ({ w = 520, size = 46, markAt }) => {
  const mark = markAt != null;
  return <Memo w={w} size={size} colour={P.stone} lines={[{ text: 'Lovely scones, but' }, { text: 'the waiter laughed', mark }, { text: 'when I asked about' }, { text: 'nuts. I had a' }, { text: 'reaction after cake.', mark }]} />;
};
const Vote: FC<{ yes: boolean; size?: number }> = ({ yes, size = 90 }) => <div style={{ background: yes ? P.green : P.slate, color: P.cream, fontFamily: 'Inter', fontWeight: 800, fontSize: size * 0.62, lineHeight: 1, padding: `${size * 0.28}px ${size * 0.5}px` }}>{yes ? 'yes' : 'no'}</div>;

const Motif: FC = () => <Put x={1500} y={550} tilt={6} style={lift}><Stopwatch size={480} spin={3} /></Put>;

const TheReview: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1650} y={790} at={0} style={lift}><Guest size={420} colour={P.brown} /></Put>
      <Put x={470} y={730} at={say('The scones were')} style={lift}><Scone size={330} /></Put>
      <Put x={1330} y={380} at={say('but the waiter', -0.1)} tilt={-1}><Bubble size={54} side="right">The waiter laughed<br />when I asked about nuts.</Bubble></Put>
      <Put x={950} y={730} at={say('after the cake', -0.5)} style={lift}><Cake size={300} /></Put>
      <Mark x={1110} y={650} size={150} at={say('after the cake', 0.2)} />
    </>
  );
};

const ThreeChecks: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={490} at={0} tilt={-2} style={lift}><Review w={620} size={50} /></Put>
      {([['an allergy?', 'an allergic reaction'], ['the staff?', 'complains about'], ['hygiene?', 'about hygiene']] as const).map(([t, p], i) => (
        <div key={t}>
          <Thread from={[780, 490]} to={[1090, 240 + i * 250]} bend={0} tone="cream" width={13} arrow at={say(p, -0.4)} />
          <Put x={1420} y={240 + i * 250} at={say(p, -0.2)} tilt={i % 2 ? 1 : -1} style={lift}><Entry w={600} h={150} size={76} colour={P.blue}>{t}</Entry></Put>
        </div>
      ))}
    </>
  );
};

const OnePrompt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={460} at={0} tilt={-1.5} style={lift}><Memo w={560} size={62} lines={[{ text: 'An allergy?' }, { text: 'The staff?', at: say('all three questions') }, { text: 'Hygiene?', at: say('all three questions', 0.4) }]} /></Put>
      <Thread from={[750, 460]} to={[880, 460]} bend={0} width={15} arrow at={say('in one prompt')} />
      <Put x={1070} y={460} at={say('in one prompt', -0.2)} style={lift}><ModelHead size={330} /></Put>
      <Thread from={[1260, 460]} to={[1380, 460]} bend={0} width={15} arrow at={say('a single answer', -0.2)} />
      <Put x={1600} y={460} at={say('a single answer')} tilt={2} style={lift}><StepCard name="answer" w={380} h={340} size={52}><Vote yes size={150} /></StepCard></Put>
      <Strip x={1330} y={800} size={60} tone="red" tilt={-1} at={say('everything right', -0.3)}>one answer for all</Strip>
    </>
  );
};

const Staircase: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={420} at={0} style={lift}><Stopwatch size={360} spin={4} /></Put>
      {CHECKS.map((t, i) => <Bar key={t} x={620 + i * 385} y={260 + i * 190} w={375} h={140} label={t} at={say(i === 0 ? 'three separate' : 'one after another', i === 0 ? 0 : (i - 1) * 0.6)} dur={16} />)}
      <Strip x={1160} y={880} size={66} tone="red" tilt={-1} at={say('three times as long', -0.2)}>three times as long</Strip>
    </>
  );
};

const LineUp: FC = () => {
  const say = useSay();
  return (
    <>
      {CHECKS.map((t, i) => <Bar key={t} x={360 + i * 440} y={260 + i * 190} w={430} h={140} label={t} at={-1} moveAt={say('so they can all')} to={[360, 260 + i * 190]} />)}
      <Thread from={[330, 150]} to={[330, 750]} bend={0} width={14} at={say('start together', -0.3)} />
      <Strip x={620} y={880} size={66} tone="red" tilt={-1} at={say('start together')}>same start</Strip>
      <Put x={1520} y={470} at={say('so they can all', 0.5)} style={lift}><Stopwatch size={360} spin={4} /></Put>
    </>
  );
};

const OwnRequest: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={490} at={0} style={lift}><CodeLaptop size={500} /></Put>
      {CHECKS.map((t, i) => (
        <div key={t}>
          <Thread from={[690, 490]} to={[850, 230 + i * 260]} bend={0} tone="cream" width={13} arrow at={say('each question', i * 0.2)} />
          <Put x={1070} y={230 + i * 260} at={say('each question', i * 0.2 + 0.2)} style={lift}><Entry w={410} h={130} size={64} colour={P.blue}>{t}</Entry></Put>
          <Thread from={[1300, 230 + i * 260]} to={[1430, 230 + i * 260]} bend={0} tone="cream" width={13} arrow at={say('in a request', i * 0.2 + 0.2)} />
          <Put x={1570} y={225 + i * 260} at={say('in a request', i * 0.2 + 0.3)} style={lift}><ModelHead size={190} /></Put>
        </div>
      ))}
      <Strip x={400} y={840} size={56} tone="red" tilt={-1} at={say('the others can')}>nobody waits</Strip>
    </>
  );
};

const InOrder: FC = () => {
  const say = useSay();
  return (
    <>
      {CHECKS.map((t, i) => (
        <div key={t}>
          <Put x={520} y={240 + i * 230} at={0} tilt={i % 2 ? 1 : -1} style={lift}><Entry w={560} h={150} size={76} colour={P.blue}>{t}</Entry></Put>
          <Thread from={[840, 240 + i * 230]} to={[1090, 240 + i * 230]} bend={0} width={15} arrow at={say('in the same order', i * 0.4)} />
          <Put x={1280} y={240 + i * 230} at={say('in the same order', i * 0.4 + 0.3)} style={lift}><Vote yes={i < 2} size={130} /></Put>
        </div>
      ))}
      <Strip x={900} y={920} size={58} tone="red" tilt={-1} at={say('put the names')}>answers get their names back</Strip>
    </>
  );
};

const Sectioning: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={440} at={0} tilt={-2} style={lift}><Review w={540} size={43} /></Put>
      <Put x={830} y={430} at={say('Splitting a job', 0.4)} tilt={90} style={lift}><Scissors size={230} /></Put>
      {CHECKS.map((t, i) => <Put key={t} x={1350 + [0, 50, -20][i]} y={220 + i * 210} at={say('into different', i * 0.25)} tilt={[-2, 1.5, -1][i]} style={lift}><Entry w={560} h={150} size={72} colour={P.blue}>{t}</Entry></Put>)}
      <Strip x={960} y={880} size={88} tone="red" tilt={-1} at={say('sectioning')}>sectioning</Strip>
    </>
  );
};

const Voting: FC = () => {
  const say = useSay();
  return (
    <>
      {['Reply today?', 'Serious enough to answer?', 'Any harm if we stay silent?'].map((t, i) => (
        <div key={t}>
          <Put x={620} y={210 + i * 200} at={i === 0 ? 0 : say('three ways', i * 0.3 - 0.3)} tilt={i % 2 ? 1 : -1} style={lift}><Entry w={940} h={140} size={58} colour={P.blue}>{t}</Entry></Put>
          <Put x={1300} y={210 + i * 200} at={say('should reply', i * 0.3)} style={lift}><Vote yes={i < 2} size={120} /></Put>
        </div>
      ))}
      <Strip x={420} y={860} size={88} tone="cream" tilt={-1} at={say('is voting', 0.1)}>voting</Strip>
      <Strip x={1180} y={860} size={72} tone="red" tilt={1} at={say('the majority')}>majority: yes</Strip>
    </>
  );
};

const Wording: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={480} at={say('because a model')} style={lift}><Parrot size={400} /></Put>
      {[0, 1, 2].map((i) => <Put key={i} x={830 + i * 24} y={260 + i * 170} at={say('the identical', i * 0.25)} tilt={[-1, 1, -0.5][i]} style={lift}><Entry w={440} h={130} size={56} colour={P.slate}>Reply today?</Entry></Put>)}
      <Mark x={850} y={800} size={150} at={say('to repeat itself')} />
      {['Reply today?', 'Is it serious?', 'Any harm?'].map((t, i) => <Put key={t} x={1480} y={260 + i * 170} at={i === 0 ? 0 : say('to change each', i * 0.35 - 0.3)} tilt={[1, -1, 0.6][i]} style={lift}><Entry w={500} h={130} size={60} colour={P.blue}>{t}</Entry></Put>)}
      <Mark x={1480} y={800} ok size={150} at={say('to change each', 0.8)} />
    </>
  );
};

const Count: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={470} at={0} style={lift}><Calculator size={420} text="votes" /></Put>
      <Put x={1270} y={290} at={say('A majority', -0.2)} tilt={-1} style={lift}><Entry w={900} h={170} size={66}>reply: 2 of 3 is enough</Entry></Put>
      <Mark x={1735} y={190} ok size={140} at={say('for a reply')} />
      <Put x={1270} y={610} at={say('but for allergies')} tilt={1} style={lift}><Entry w={900} h={170} size={66} colour={P.red}>allergy: 1 is enough</Entry></Put>
      <Strip x={1270} y={840} size={60} tone="cream" tilt={-1} at={say('a single yes')}>your rule</Strip>
    </>
  );
};

const Right: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={460} y={480} at={0} outAt={say('they found the', 0.3)} tilt={-1.5} style={lift}><Review w={660} size={54} /></Put>
      <Put x={460} y={480} at={say('they found the', 0.2)} enter="fade" tilt={-1.5} style={lift}><Review w={660} size={54} markAt={0} /></Put>
      {CHECKS.map((t, i) => (
        <div key={t}>
          <Put x={1250} y={250 + i * 230} at={i === 0 ? say('the three checks') : say('the three checks', i * 0.2)} tilt={i % 2 ? 1 : -1} style={lift}><Entry w={460} h={150} size={72} colour={P.blue}>{t}</Entry></Put>
          <Put x={1645} y={250 + i * 230} at={say(['the allergy', 'the staff', 'and they were'][i])} style={lift}><Vote yes={i < 2} size={120} /></Put>
        </div>
      ))}
      <Strip x={500} y={870} size={62} tone="red" tilt={-1} at={say('right about both')}>right about both</Strip>
    </>
  );
};

const NoTime: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={470} at={0} style={lift}><Stopwatch size={370} spin={4} stopAt={say('sixteen', 0.6)} /></Put>
      <Strip x={620} y={180} anchor="corner" size={50} tone="cream" tilt={0} at={say('One after another')}>one after another</Strip>
      <Bar x={620} y={345} w={760} h={150} label="12.4 s" at={say('the calls took')} dur={24} />
      <Strip x={620} y={525} anchor="corner" size={50} tone="cream" tilt={0} at={say('and together')}>together</Strip>
      <Bar x={620} y={690} w={999} h={150} label="16.3 s" colour={P.red} at={say('and together', 0.2)} dur={30} />
    </>
  );
};

const OneCard: FC = () => {
  const say = useSay();
  return (
    <>
      {CHECKS.map((t, i) => <Put key={t} x={330 + i * 330} y={470} at={say('it handled one', i * 0.25 - 0.3)} style={lift}><Entry w={300} h={130} size={58} colour={i === 2 ? P.red : P.slate}>{t}</Entry></Put>)}
      <Strip x={660} y={230} size={78} tone="red" tilt={-1} at={say('saved no time', -0.2)}>no time saved</Strip>
      <Thread from={[1160, 470]} to={[1290, 470]} bend={0} tone="cream" width={15} arrow at={say('one request')} />
      <Put x={1510} y={450} at={0} style={lift}><Server size={360} /></Put>
      <Strip x={1510} y={740} size={54} tone="cream" tilt={-1} at={say('one graphics card')}>one graphics card</Strip>
      <Put x={660} y={690} at={say('at a time', -0.2)} style={lift}><Barrier size={240} /></Put>
      <Strip x={660} y={860} size={62} tone="cream" tilt={-1} at={say('at a time')}>one at a time</Strip>
    </>
  );
};

const Hosted: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={390} y={440} at={0} style={lift}><Cloud size={520} /></Put>
      <Put x={390} y={450} at={0} style={lift}><ModelHead size={220} /></Put>
      {[430, 860, 600].map((w, i) => <Bar key={i} x={760} y={260 + i * 180} w={w} h={130} label={CHECKS[i]} colour={i === 1 ? P.red : P.blue} at={say('There, calls', i * 0.12)} dur={12 + w / 22} />)}
      <Strip x={1300} y={840} size={66} tone="red" tilt={-1} at={say('the slowest one')}>as long as the slowest</Strip>
    </>
  );
};

const Limits: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={430} at={0} style={lift}><StopSign size={340} label="MAX 3" /></Put>
      <Strip x={420} y={820} size={58} tone="red" tilt={-1} at={say('so cap how')}>cap the calls</Strip>
      {[0, 1, 2].map((i) => <Put key={i} x={830} y={250 + i * 150} at={say('toward your', i * 0.25 - 0.3)} tilt={i % 2 ? 1 : -1} style={lift}><Entry w={320} h={120} size={56} colour={P.blue}>{`call ${i + 1}`}</Entry></Put>)}
      <Put x={1450} y={590} at={say('And compare')} style={lift}><KitchenScale size={380} load={0.5} /></Put>
      <Put x={1450} y={330} at={say('because one call')} tilt={-1} style={lift}><Entry w={420} h={120} size={56} colour={P.green}>1 call or 3?</Entry></Put>
      <Strip x={1450} y={880} size={58} tone="cream" tilt={1} at={say('the same quality')}>same quality?</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={390} y={480} at={0} tilt={4} style={lift}><Stopwatch size={420} spin={3} /></Put>
      {CHECKS.map((t, i) => <Bar key={t} x={800} y={240 + i * 170} w={[560, 760, 640][i]} h={130} label={t} at={say('Yes, if none')} dur={24} />)}
      <Strip x={1180} y={780} size={64} tone="ink" tilt={-1} at={say("needs another's")}>none needs another</Strip>
      <Strip x={1180} y={920} size={60} tone="red" tilt={1} at={say('where the model')}>depends where it runs</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={680} at={6} tilt={6} style={lift}><Stopwatch size={300} spin={3} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: TheReview, push: true },
  { Scene: ThreeChecks, ground: 'wood' },
  { Scene: OnePrompt },
  { Scene: Staircase, ground: 'dark' },
  { Scene: LineUp, ground: 'night' },
  { Scene: OwnRequest, ground: 'blueprint' },
  { Scene: InOrder },
  { Scene: Sectioning, ground: 'map' },
  { Scene: Voting, ground: 'night' },
  { Scene: Wording },
  { Scene: Count, ground: 'wood' },
  { Scene: Right, ground: 'map' },
  { Scene: NoTime, ground: 'dark' },
  { Scene: OneCard, ground: 'blueprint' },
  { Scene: Hosted, ground: 'night' },
  { Scene: Limits, ground: 'wood' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 13.3',
  title: 'Can three checks run ==at the same time?==',
  Art: () => <Motif />,
};
