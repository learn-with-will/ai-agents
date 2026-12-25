// AI Agents 13.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red chain is the motif: model calls in a fixed order. Iron gate = a check in code. The job is the café's newsletter.
import type { FC } from 'react';
import {
  Bubble, CafeSet, Calculator, Chain, Clock, CodeLaptop, EndCard, Entry, Figure, Gate, Half, lift, LoopArrow, Mark, Memo, Missing, ModelHead, Newsletter, P, Put,
  Scissors, Staff, StopSign, Strip, Tag, Thread, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const OUTLINE = ['- vegan wrap', '- pumpkin scones', '- live music'];

const Motif: FC = () => <Put x={1500} y={560} tilt={-24} style={lift}><Chain size={225} links={3} /></Put>;

const Monday: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1640} y={790} at={0} style={lift}><Staff size={420} /></Put>
      <Put x={1230} y={600} at={say('newsletter', -0.2)} tilt={-2} style={lift}><Newsletter w={400} /></Put>
      {([['new item', 'the new item'], ["week's special", "the week's special"], ['event', 'any event']] as const).map(([t, p], i) => <Strip key={t} x={560} y={545 + i * 135} size={72} tone={i === 1 ? 'red' : 'ink'} tilt={i % 2 ? 1 : -1} at={say(p)}>{t}</Strip>)}
    </>
  );
};

const OneGo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={370} y={460} at={0} tilt={-2} style={lift}><Memo w={500} size={60} lines={[{ text: 'New item,' }, { text: 'special,' }, { text: 'event:' }, { text: 'write it all' }]} /></Put>
      <Thread from={[650, 460]} to={[780, 460]} bend={0} width={15} arrow at={say('ask a model')} />
      <Put x={970} y={460} at={say('ask a model', -0.3)} style={lift}><ModelHead size={330} /></Put>
      <Thread from={[1160, 460]} to={[1290, 460]} bend={0} width={15} arrow at={say('in one go')} />
      <Put x={1530} y={460} at={say('in one go', 0.1)} tilt={2} style={lift}><Newsletter w={400} /></Put>
      <Mark x={1730} y={760} ok size={190} at={say('would be fine', -0.2)} />
      <Strip x={960} y={860} size={60} tone="cream" tilt={-1} at={say('most weeks')}>most weeks</Strip>
    </>
  );
};

const StartOver: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={390} y={470} at={0} tilt={-2} style={lift}>
        <Newsletter w={440} photo={false} lines={[{ text: 'Vegan wrap' }, { text: null }, { text: null }]}>
          <Missing w={388} h={130} size={48} colour={P.red}>special?</Missing>
          <div style={{ height: 24 }} />
        </Newsletter>
      </Put>
      <Put x={960} y={510} at={say('or the text')} tilt={1} style={lift}><Newsletter w={350} h={860} /></Put>
      <Strip x={390} y={860} size={56} tone="red" tilt={-1} at={say('is missing')}>missing</Strip>
      <Strip x={960} y={820} size={56} tone="red" tilt={1} at={say('twice as long')}>twice as long</Strip>
      <Put x={1510} y={460} at={say('start again', -0.3)} style={lift}><LoopArrow size={400} spin={1.4} /></Put>
      <Strip x={1510} y={800} size={56} tone="cream" tilt={-1} at={say('from the beginning')}>start again</Strip>
    </>
  );
};

const StepByStep: FC = () => {
  const say = useSay();
  const at = [0, say('one at a time', -0.2), say('one at a time', 0.4)];
  return (
    <>
      <Put x={960} y={360} at={0} style={lift}><Chain size={330} links={3} ats={at} /></Put>
      {['step 1', 'step 2', 'step 3'].map((t, i) => <Strip key={t} x={523 + i * 437} y={545} size={54} tone="cream" tilt={i % 2 ? 1 : -1} at={at[i] + 5}>{t}</Strip>)}
      {[0, 1, 2].map((i) => <Mark key={i} x={523 + i * 437} y={210} ok size={130} at={say('check each result', i * 0.35)} />)}
      <Put x={960} y={800} at={say('your code can')} style={lift}><CodeLaptop size={400} /></Put>
    </>
  );
};

const FirstCall: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={450} at={0} tilt={-2} style={lift}><Memo w={500} size={41} colour={P.slate} lines={[{ text: 'Vegan wrap is new.' }, { text: 'Special:' }, { text: 'pumpkin scones.' }, { text: 'Live music Friday.' }]} /></Put>
      <Strip x={380} y={780} size={54} tone="ink" tilt={-1} at={say("this week's news")}>the news</Strip>
      <Thread from={[650, 450]} to={[770, 450]} bend={0} width={15} arrow at={say("this week's news")} />
      <Put x={950} y={450} at={0} style={lift}><ModelHead size={320} /></Put>
      <Thread from={[1130, 450]} to={[1250, 450]} bend={0} width={15} arrow at={say('writes only')} />
      <Put x={1540} y={450} at={say('an outline', -0.3)} tilt={1.5} style={lift}><Memo w={560} size={48} lines={OUTLINE.map((text, i) => ({ text, at: say('three sections', i * 0.35 - 0.3) }))} /></Put>
      <Strip x={1540} y={780} size={54} tone="red" tilt={1} at={say('an outline')}>only an outline</Strip>
    </>
  );
};

const FirstGate: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={440} at={0} tilt={-1.5} style={lift}><Memo w={560} size={48} lines={[{ text: OUTLINE[0] }, { text: OUTLINE[1] }, { text: OUTLINE[2] }]} /></Put>
      <Thread from={[700, 440]} to={[850, 440]} bend={0} tone="cream" width={15} arrow at={say('comes to a gate', -0.2)} />
      <Put x={1090} y={450} at={say('comes to a gate')} style={lift}><Gate size={430} iron={P.cream} colour={P.red} /></Put>
      <Put x={1560} y={440} at={say('a check in your')} style={lift}><CodeLaptop size={440} /></Put>
      <Strip x={560} y={840} size={62} tone="cream" tilt={-1} at={say('counts the sections', -0.2)}>3 sections</Strip>
      <Mark x={840} y={830} ok size={130} at={say('counts the sections', 0.5)} />
      <Strip x={1220} y={840} size={62} tone="cream" tilt={1} at={say("this week's special", -0.2)}>the special</Strip>
      <Mark x={1530} y={830} ok size={130} at={say("this week's special", 0.5)} />
    </>
  );
};

const Retry: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={400} at={0} style={lift}><ModelHead size={380} /></Put>
      <Put x={1470} y={400} at={0} tilt={1.5} style={lift}><Memo w={560} size={56} lines={[{ text: '- vegan wrap' }, { text: '- live music' }, { text: '- opening hours' }]} /></Put>
      <Strip x={1470} y={700} size={56} tone="ink" tilt={-1} at={say("something's missing")}>no special</Strip>
      <Thread from={[1150, 400]} to={[640, 400]} bend={-0.12} width={16} arrow at={say('one more time', -0.4)} />
      <Put x={900} y={690} at={say('names the problem', -0.2)} tilt={-1.5} style={lift}><Memo w={620} size={56} colour={P.red} lines={[{ text: "Doesn't mention" }, { text: 'pumpkin scones', mark: true }]} /></Put>
      <Strip x={420} y={900} size={56} tone="red" tilt={1} at={say('what to fix', -0.2)}>one retry</Strip>
    </>
  );
};

const StopThere: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={430} at={0} style={lift}><Gate size={480} iron={P.steel} /></Put>
      <Mark x={420} y={400} size={240} at={say('a second time', -0.2)} />
      <Put x={960} y={500} at={say('the program stops')} style={lift}><StopSign size={330} /></Put>
      <Put x={1500} y={430} at={say('a missing newsletter', -0.2)}><Missing w={420} h={500} size={50} colour={P.manila}>no newsletter</Missing></Put>
      <Strip x={1410} y={810} size={44} tone="cream" tilt={-1} at={say('is better')}>better than a wrong one</Strip>
    </>
  );
};

const SecondCall: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={440} at={0} tilt={-1.5} style={lift}><Memo w={540} size={46} lines={OUTLINE.map((text) => ({ text }))} /></Put>
      <Mark x={640} y={270} ok size={140} at={say('has passed', -0.2)} />
      <Thread from={[680, 450]} to={[800, 450]} bend={0} width={15} arrow at={say('a second call')} />
      <Put x={985} y={450} at={say('a second call', -0.2)} style={lift}><ModelHead size={320} /></Put>
      <Thread from={[1165, 450]} to={[1290, 450]} bend={0} width={15} arrow at={say('the newsletter', -0.3)} />
      <Put x={1540} y={460} at={say('the newsletter', -0.1)} tilt={2} style={lift}><Newsletter w={420} /></Put>
      <Strip x={985} y={850} size={66} tone="red" tilt={-1} at={say('to stay under')}>under 150 words</Strip>
    </>
  );
};

const CountWords: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={450} at={0} tilt={-1.5} style={lift}><Newsletter w={400} /></Put>
      <Thread from={[610, 450]} to={[730, 450]} bend={0} tone="cream" width={15} arrow at={say('counts those')} />
      <Put x={920} y={450} at={say('counts those')} style={lift}><Calculator size={330} text="words" /></Put>
      <Strip x={880} y={800} size={48} tone="cream" tilt={-1} at={say('words as well')}>counted in code</Strip>
      <Thread from={[1110, 450]} to={[1240, 450]} bend={0} tone="cream" width={15} arrow dashed at={say('too many')} />
      <Put x={1400} y={450} at={say('does a third')} style={lift}><ModelHead size={280} /></Put>
      <Put x={1660} y={450} at={say('to shorten')} tilt={10} style={lift}><Scissors size={200} /></Put>
      <Strip x={1520} y={800} size={48} tone="red" tilt={1} at={say('too many', 0.2)}>only if too long</Strip>
    </>
  );
};

const Cheap: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={430} at={0} style={lift}><Gate size={450} iron={P.cream} /></Put>
      <Put x={760} y={330} at={say('cost nothing')} tilt={6} style={lift}><Tag size={320} text="free" /></Put>
      <Strip x={570} y={810} size={52} tone="cream" tilt={-1} at={say('the same answer')}>same answer every time</Strip>
      <Put x={1380} y={590} at={say("Don't ask")} style={lift}><ModelHead size={360} /></Put>
      <Put x={1470} y={230} at={say('check something')} tilt={-1}><Bubble size={52}>How many words?</Bubble></Put>
      <Mark x={1690} y={560} size={200} at={say('code can count', -0.2)} />
    </>
  );
};

const Time: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={440} at={0} style={lift}><Clock size={460} spin={5} /></Put>
      <Strip x={470} y={810} size={62} tone="red" tilt={-1} at={say('is time')}>it takes longer</Strip>
      {['call 1', 'call 2', 'call 3'].map((t, i) => {
        const at = i === 0 ? say('more calls') : say('has to wait', (i - 1) * 0.6);
        return (
          <div key={t}>
            <Put x={920 + i * 330} y={260 + i * 210} at={at} style={lift}><Entry w={310} h={130} size={62} colour={P.blue}>{t}</Entry></Put>
            {i > 0 && <Thread from={[1000 + (i - 1) * 330, 350 + (i - 1) * 210]} to={[1075 + (i - 1) * 330, 440 + (i - 1) * 210]} bend={-0.25} tone="cream" width={13} arrow at={at} />}
          </div>
        );
      })}
    </>
  );
};

const TriedIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={470} y={500} at={0} tilt={-1.5} style={lift}><Newsletter w={500} /></Put>
      {[0, 1].map((i) => (
        <div key={i}>
          <Put x={1060 + i * 460} y={320} at={say('both gates', i * 0.3 - 0.2)} style={lift}><Gate size={330} /></Put>
          <Mark x={1200 + i * 460} y={230} ok size={170} at={say('gates passed', i * 0.3)} />
        </div>
      ))}
      <Figure x={1160} y={730} to={77} at={say('seventy', -0.2)} size={300} />
      <Strip x={1530} y={760} size={80} tone="ink" tilt={-1} at={say('seventy', 0.4)}>words</Strip>
    </>
  );
};

const MadeUp: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={420} at={0} tilt={-2} style={lift}><Memo w={680} size={54} colour={P.slate} lines={[{ text: 'Live music' }, { text: 'on Friday at 18:00' }]} /></Put>
      <Strip x={500} y={690} size={58} tone="cream" tilt={-1} at={say('in the news', -0.3)}>the news</Strip>
      <Put x={1370} y={430} at={0} tilt={1.5} style={lift}><Newsletter w={620} photo={false} lines={[{ text: 'Join us Friday' }, { text: 'for live music.' }, { text: 'free, open to all', at: say('was free'), markAt: say('was free', 0.3) }, { text: null }]} /></Put>
      <Strip x={1370} y={860} size={74} tone="red" tilt={-1} at={say('made it up', -0.2)}>made up</Strip>
    </>
  );
};

const OnlyChecks: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Strip x={480} y={170} size={52} tone="cream" tilt={-1} at={0}>you might think</Strip>
        <Put x={480} y={520} at={0} tilt={-2} style={lift}><Newsletter w={360} /></Put>
        {[0, 1].map((i) => <Mark key={i} x={720} y={430 + i * 170} ok size={130} at={say('passed every', i * 0.3)} />)}
        <Strip x={480} y={910} size={60} tone="cream" tilt={1} at={say('ready to send', -0.2)}>ready to send</Strip>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1665} y={530} at={say('let a person', -0.2)} style={lift}><Staff size={430} /></Put>
        <Put x={1260} y={390} at={say('But a gate')} style={lift}><Gate size={330} /></Put>
        <Strip x={1235} y={650} size={40} tone="ink" tilt={-1} at={say('what it checks')}>only its checks</Strip>
        <Strip x={1440} y={880} size={58} tone="red" tilt={-1} at={say('read it first', -0.2)}>a person reads it</Strip>
      </Half>
    </>
  );
};

const WrongTool: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={340} at={0} outAt={say('steps change')} style={lift}><Chain size={300} links={3} /></Put>
      {[0, 1, 2].map((i) => <Put key={i} x={480 + i * 480} y={[330, 400, 310][i]} at={say('steps change')} tilt={[-14, 9, -7][i]} style={lift}><Chain size={300} links={1} /></Put>)}
      <Strip x={960} y={590} size={62} tone="ink" tilt={-1} at={say('the wrong tool')}>steps that change</Strip>
      <Strip x={620} y={830} size={84} tone="red" tilt={-1} at={say('Use routing', 0.2)}>routing</Strip>
      <Strip x={1290} y={830} size={84} tone="red" tilt={1} at={say('an agent')}>an agent</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={370} at={0} style={lift}><Chain size={360} links={3} /></Put>
      {['outline', 'newsletter', 'shorten'].map((t, i) => <Strip key={t} x={484 + i * 476} y={560} size={56} tone="ink" tilt={i % 2 ? 1 : -1} at={say('Because each', i * 0.25)}>{t}</Strip>)}
      <Strip x={600} y={810} size={70} tone="red" tilt={-1} at={say('easier to get right')}>easier to get right</Strip>
      <Strip x={1420} y={810} size={70} tone="red" tilt={1} at={say('easier to fix')}>easier to fix</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1480} y={620} at={6} tilt={-24} style={lift}><Chain size={190} links={3} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Monday, push: true },
  { Scene: OneGo, ground: 'wood' },
  { Scene: StartOver, ground: 'dark' },
  { Scene: StepByStep, ground: 'night' },
  { Scene: FirstCall },
  { Scene: FirstGate, ground: 'blueprint' },
  { Scene: Retry, ground: 'map' },
  { Scene: StopThere, ground: 'dark' },
  { Scene: SecondCall },
  { Scene: CountWords, ground: 'blueprint' },
  { Scene: Cheap, ground: 'wood' },
  { Scene: Time, ground: 'night' },
  { Scene: TriedIt },
  { Scene: MadeUp, ground: 'wood' },
  { Scene: OnlyChecks },
  { Scene: WrongTool, ground: 'map' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 13.1',
  title: 'Why split ==one prompt into several?==',
  Art: () => <Motif />,
};
