// AI Agents 12.5, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red train on its round track is the motif: an agent that goes in circles; the siding is its way out. Blue = tool call, green = result.
import type { FC } from 'react';
import {
  Barrier, Bubble, CafeSet, Clock, CodeLaptop, Cup, EndCard, Entry, Guest, lift, Mark, Memo, ModelHead, P, PlanBoard, Put, RowCard, ScoreDial, SpecialsBoard, Staff, StopSign,
  Strip, Thread, Train, TrainTrack, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={590} style={lift}><TrainTrack size={560} spin={1.4} start={25} /></Put>;

const OatLatte: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1500} y={790} at={0} style={lift}><Guest size={420} /></Put>
      <Put x={1440} y={460} at={say('an oat latte', -0.3)} outAt={say('and then they', -0.2)} tilt={-1}><Bubble size={56} side="right">An oat latte, please.</Bubble></Put>
      <Put x={620} y={660} at={say('Nothing comes')} style={lift}><Clock size={320} spin={6} /></Put>
      <Put x={1440} y={460} at={say('and then they', 0.1)} tilt={1}><Bubble size={56} side="right" tone="green">A member of staff will help.</Bubble></Put>
    </>
  );
};

const Log: FC = () => {
  const say = useSay();
  const at = (i: number) => (i === 0 ? say('The agent checked', -0.2) : say('and made the same', (i - 1) * 0.45));
  return (
    <>
      <Put x={300} y={500} at={0} style={lift}><ModelHead size={320} /></Put>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i}>
          <Put x={840} y={200 + i * 134} at={at(i)} style={lift}><Entry w={600} h={108} size={52} colour={P.blue}>check: oat latte</Entry></Put>
          <Put x={1370} y={200 + i * 134} at={i === 0 ? say('got back') : at(i) + 6} style={lift}><Entry w={340} h={108} size={52} colour={P.green}>Error</Entry></Put>
        </div>
      ))}
      <Strip x={1010} y={890} size={62} tone="red" tilt={-1} at={say('the step limit', -0.2)}>stopped: step limit</Strip>
    </>
  );
};

const OnPurpose: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={450} at={0} tilt={-12} style={lift}><Wrench size={170} /></Put>
      <Mark x={440} y={330} size={170} at={say('ourselves')} />
      <Put x={730} y={450} at={say('always answers')} tilt={2} style={lift}><Entry w={330} h={140} size={72} colour={P.green}>Error</Entry></Put>
      <Strip x={510} y={820} size={56} tone="cream" tilt={-1} at={say('always answers', 0.3)}>a broken tool</Strip>
      <Put x={1430} y={480} at={say('and a small')} style={lift}><TrainTrack size={520} spin={1.8} start={-60} /></Put>
      <Put x={1430} y={490} at={say('stand-in for')} style={lift}><ModelHead size={210} colour={P.stone} /></Put>
      <Strip x={1430} y={880} size={56} tone="red" tilt={1} at={say('stand-in for', 0.3)}>a stand-in</Strip>
    </>
  );
};

const RealModel: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={460} at={0} style={lift}><ModelHead size={390} /></Put>
      {[0, 1, 2].map((i) => <Put key={i} x={760 + i * 190} y={450} at={say('three tools', i * 0.25 - 0.4)} tilt={[-8, 4, -3][i]} style={lift}><Wrench size={120} /></Put>)}
      <Put x={1520} y={520} at={say('stopped by itself')} style={lift}><StopSign size={330} /></Put>
      <Strip x={950} y={860} size={62} tone="red" tilt={-1} at={say("can't rely", -0.2)}>don't rely on that</Strip>
    </>
  );
};

const Patterns: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={440} at={0} tilt={-1.5} style={lift}><PlanBoard w={560} size={50} rows={6} lines={['check the menu', 'check the stock', 'check it again', 'compare prices', 'ask once more', 'start over'].map((text, i) => ({ text, at: i < 2 ? -1 : say('the plan keeps', (i - 2) * 0.55) }))} /></Put>
      <Strip x={520} y={890} size={58} tone="red" tilt={-1} at={say('never finish')}>never finishes</Strip>
      <Put x={1240} y={530} at={say('And some')} style={lift}><Cup size={300} /></Put>
      <Put x={1570} y={420} at={say('take ages')} style={lift}><Clock size={330} spin={6} /></Put>
      <Strip x={1420} y={820} size={58} tone="red" tilt={1} at={say('take ages', 0.3)}>thinks for ages</Strip>
    </>
  );
};

const SaysNothing: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={470} y={480} at={say('So where', 0.1)} tilt={-2} style={lift}><Entry w={560} h={220} size={120} colour={P.green}>Error</Entry></Put>
      {([['no such item?', "doesn't exist"], ['system down?', 'the system is down'], ['wrong input?', 'the input was wrong']] as const).map(([t, p], i) => (
        <div key={t}>
          <Thread from={[780, 480]} to={[960, 260 + i * 220]} bend={0} width={13} arrow at={say(p, -0.2)} />
          <Strip x={1400} y={260 + i * 220} size={74} tone="cream" tilt={i % 2 ? 1 : -1} at={say(p)}>{t}</Strip>
        </div>
      ))}
      <Strip x={470} y={760} size={58} tone="red" tilt={1} at={say('nothing useful', -0.2)}>says nothing</Strip>
    </>
  );
};

const FairGuess: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={500} at={0} style={lift}><TrainTrack size={440} spin={1.8} start={-40} stopAt={say('the wrong one')} /></Put>
      <Strip x={420} y={880} size={56} tone="ink" tilt={-1} at={say('reasonable guess')}>try again?</Strip>
      <Put x={990} y={470} at={say('The real tool', -0.2)} style={lift}><SpecialsBoard size={330} /></Put>
      <Put x={1530} y={450} at={say('would have said')} tilt={2} style={lift}><Memo w={520} size={58} colour={P.green} lines={[{ text: "'oat latte'" }, { text: 'is not on', at: say("isn't on") }, { text: 'the menu.', at: say("isn't on") }]} /></Put>
      <Strip x={1300} y={800} size={60} tone="red" tilt={-1} at={say("isn't on", 0.3)}>that would help</Strip>
    </>
  );
};

const NoWayOut: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={530} y={470} at={0} tilt={-1.5} style={lift}><PlanBoard w={700} size={64} lines={[{ text: 'check the menu', tickAt: say('every step', -0.3) }, { text: 'check the stock', markAt: say('and one step') }, { text: 'answer' }]} /></Put>
      <Mark x={930} y={480} size={150} at={say("can't be done")} />
      <Put x={1450} y={510} at={say('If it may')} style={lift}><TrainTrack size={460} spin={1.8} start={-60} /></Put>
      <Strip x={1450} y={900} size={64} tone="red" tilt={-1} at={say("it's stuck", -0.2)}>no way out</Strip>
    </>
  );
};

const TooMuch: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={440} at={0} style={lift}><ScoreDial size={520} hideScore score={98} /></Put>
      <Strip x={440} y={780} size={58} tone="red" tilt={-1} at={say('reasoning effort')}>effort: high</Strip>
      <Put x={990} y={620} at={say('than the job')} style={lift}><Cup size={280} /></Put>
      {['the menu', 'the menu again', 'the weather', 'the opening hours'].map((t, i) => <Put key={t} x={1500} y={240 + i * 150} at={say('model to check', i * 0.4)} tilt={[-1, 1, -0.6, 1.2][i]} style={lift}><Entry w={600} h={120} size={54} colour={P.blue}>{t}</Entry></Put>)}
      <Strip x={1500} y={880} size={54} tone="cream" tilt={-1} at={say('nobody asked', -0.2)}>nobody asked</Strip>
    </>
  );
};

const FixResults: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={440} at={0} tilt={-2} style={lift}><Memo w={440} size={84} colour={P.stone} lines={[{ text: 'Error', strikeAt: say('so they say') }]} /></Put>
      <Thread from={[650, 440]} to={[800, 440]} bend={0} width={16} arrow at={say('so they say')} />
      <Put x={1290} y={440} at={say('so they say', 0.2)} tilt={1} style={lift}><Memo w={900} size={66} colour={P.green} lines={[{ text: 'Not on the menu.', at: say('what happened') }, { text: 'Items: latte, tea,', at: say('listing the menu'), mark: true }, { text: 'croissant …', at: say('listing the menu'), mark: true }]} /></Put>
      <Mark x={1690} y={270} ok size={170} at={say('the right name')} />
      <Strip x={1290} y={810} size={52} tone="red" tilt={-1} at={say('what to do next')}>what happened, what next</Strip>
    </>
  );
};

const Guard: FC = () => {
  const say = useSay();
  const at = [say('counts identical', -0.4), say('counts identical', 0.2), say('After the second')];
  return (
    <>
      <Put x={1080} y={440} at={0} style={lift}><CodeLaptop size={420} /></Put>
      <Put x={1640} y={400} at={0} tilt={8} style={lift}><Wrench size={150} /></Put>
      {at.map((a, i) => <Put key={i} x={480} y={250 + i * 180} at={a} style={lift}><Entry w={600} h={130} size={56} colour={P.blue}>{`${i + 1}  check: oat latte`}</Entry></Put>)}
      {[0, 1].map((i) => <Thread key={i} from={[1310, 330 + i * 80]} to={[1530, 330 + i * 80]} bend={0} tone="cream" width={14} arrow at={at[i] + 8} />)}
      <Thread from={[870, 720]} to={[800, 640]} bend={0} width={14} arrow at={say('the guard answers')} />
      <Strip x={1080} y={740} size={58} tone="red" tilt={-1} at={say('the guard answers', -0.2)}>the guard</Strip>
      <Put x={1420} y={590} at={say('After the second', 0.3)} style={lift}><Barrier size={210} /></Put>
    </>
  );
};

const GuardSays: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={430} at={0} tilt={-1.5} style={lift}><Memo w={860} size={54} colour={P.red} lines={[{ text: "The answer won't change.", mark: true }, { text: 'Use what you have, or', at: say('should use') }, { text: 'tell the customer.', at: say('should use', 0.4) }]} /></Put>
      <Thread from={[1000, 480]} to={[1190, 540]} bend={0.1} width={15} arrow at={say('That was enough')} />
      <Put x={1430} y={620} at={say('That was enough', -0.2)} style={lift}><ModelHead size={340} colour={P.stone} /></Put>
      <Put x={1450} y={270} at={say('our stand-in')} tilt={1}><Bubble size={50}>Sorry, no oat latte.</Bubble></Put>
      <Strip x={560} y={790} size={60} tone="ink" tilt={-1} at={say('our stand-in', 0.2)}>and it stopped</Strip>
    </>
  );
};

const NotEvery: FC = () => {
  const say = useSay();
  return (
    <>
      {([['on its way', 0], ['almost there', 1], ['delivered', 2]] as const).map(([t, i]) => (
        <div key={t}>
          <Put x={500} y={270 + i * 200} at={i === 0 ? 0 : say('delivery three', i * 0.4)} tilt={i % 2 ? 1 : -1} style={lift}><Entry w={580} h={140} size={66} colour={P.blue}>delivery?</Entry></Put>
          <Thread from={[820, 270 + i * 200]} to={[960, 270 + i * 200]} bend={0} width={14} arrow at={say('delivery three', i * 0.4 + 0.2)} />
          <Put x={1330} y={270 + i * 200} at={say('delivery three', i * 0.4 + 0.3)} tilt={i % 2 ? -1 : 1} style={lift}><Entry w={660} h={140} size={66} colour={P.green}>{t}</Entry></Put>
        </div>
      ))}
      <Strip x={920} y={890} size={64} tone="red" tilt={-1} at={say('may change', -0.3)}>the answer may change</Strip>
    </>
  );
};

const WayOut: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={600} at={0} style={lift}><TrainTrack size={470} spin={1.8} siding exitAt={say('a way out')} /></Put>
      <Put x={1430} y={420} at={say('If a step')} tilt={1.5} style={lift}><RowCard head="instructions" w={620} colour={P.slate} rows={[{ k: 'after two tries', v: 'mark it as blocked', at: say('two tries'), mark: true }, { k: 'then', v: 'tell the customer', at: say('tell the customer') }, { k: 'and', v: 'stop', at: say('and stop', -0.2) }]} /></Put>
      <Strip x={1430} y={860} size={62} tone="red" tilt={-1} at={say('mark it as blocked')}>blocked, not stuck</Strip>
    </>
  );
};

const EffortLimit: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={440} at={0} style={lift}><ScoreDial size={480} hideScore score={12} /></Put>
      <Strip x={400} y={780} size={58} tone="cream" tilt={-1} at={say('lower the effort')}>effort: low</Strip>
      <Put x={1000} y={560} at={say('the step limit', -0.2)} style={lift}><StopSign size={300} /></Put>
      <Thread from={[1190, 480]} to={[1320, 480]} bend={0} tone="cream" width={16} arrow at={say('into a hand')} />
      <Put x={1570} y={500} at={say('into a hand')} style={lift}><Staff size={410} /></Put>
      <Strip x={1510} y={860} size={58} tone="red" tilt={1} at={say('into a hand', 0.2)}>a hand-over</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={560} at={0} style={lift}><TrainTrack size={500} spin={1.8} siding exitAt={say('no way out', 0.6)} /></Put>
      {([['it learned nothing', 'told it nothing'], ['no way out', 'no way out'], ['too much effort', 'tried too hard']] as const).map(([t, p], i) => <Strip key={t} x={1370} y={440 + i * 170} size={70} tone={i === 1 ? 'red' : 'ink'} tilt={i % 2 ? 1 : -1} at={say(p)}>{t}</Strip>)}
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1540} y={740} at={6} style={lift}><Train size={380} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: OatLatte, push: true },
  { Scene: Log, ground: 'night' },
  { Scene: OnPurpose, ground: 'wood' },
  { Scene: RealModel },
  { Scene: Patterns, ground: 'map' },
  { Scene: SaysNothing, ground: 'dark' },
  { Scene: FairGuess },
  { Scene: NoWayOut, ground: 'night' },
  { Scene: TooMuch, ground: 'wood' },
  { Scene: FixResults },
  { Scene: Guard, ground: 'blueprint' },
  { Scene: GuardSays, ground: 'map' },
  { Scene: NotEvery, ground: 'wood' },
  { Scene: WayOut },
  { Scene: EffortLimit, ground: 'night' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 12.5',
  title: 'Why does an agent ==go in circles?==',
  Art: () => <Motif />,
};
