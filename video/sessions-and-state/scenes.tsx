// AI Agents 20.5, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red floppy disk is the motif: the saved work. Green jumper = the owner, blue card = a tool call, green card = its result.
import type { FC } from 'react';
import {
  Barrier, CafeSet, CodeLaptop, Cup, EndCard, Entry, FloppyDisk, LoopArrow, Magnifier, Mark, Memory, Missing, NoteFolder, OrderPad, P, Put, RowCard, RubberStamp, Scissors, Server, Staff, Strip, Thread, Ticket, Timeline, Wrench, lift, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={570} tilt={4} style={lift}><FloppyDisk size={480} /></Put>;

const AtMarket: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1130} y={500} at={say('large orders', -0.2)} tilt={-3} style={lift}><Ticket size={360} label="12 lattes" /></Put>
      <Put x={1600} y={730} at={0} outAt={say("they're at the market", -0.1)} style={lift}><Staff size={430} /></Put>
      <Put x={1600} y={730} at={say("they're at the market", 0)}><Missing w={380} h={440} size={46} colour={P.ink}>at the market</Missing></Put>
      <Strip x={1060} y={910} size={48} tone="red" tilt={-1} at={say('until the evening', -0.1)}>back this evening</Strip>
    </>
  );
};

const Gone: FC = () => {
  const say = useSay();
  const go = say('everything is gone', -0.1);
  return (
    <>
      <Put x={460} y={420} at={0} style={lift}><Server size={350} /></Put>
      <Strip x={460} y={760} size={58} tone="cream" tilt={-1} at={say('the server restarts', -0.1)}>restart</Strip>
      <Put x={1290} y={690} at={0} style={lift}><Memory size={620} /></Put>
      {['question', 'reply', 'result'].map((t, i) => <Put key={t} x={1290} y={210 + i * 130} at={i * 4} outAt={go + i * 3}><Entry w={560} h={110} size={54} colour={[P.slate, P.blue, P.leaf][i]}>{t}</Entry></Put>)}
      <Put x={1290} y={340} at={go + 10}><Missing w={560} h={300} size={72}>gone</Missing></Put>
    </>
  );
};

const SaveStop: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={450} at={0} style={lift}><CodeLaptop size={420} /></Put>
      <Strip x={360} y={760} size={56} tone="cream" tilt={-1} at={say('and stops', -0.1)}>stop</Strip>
      <Thread from={[600, 450]} to={[750, 450]} bend={0} width={13} arrow at={say('saves its work', -0.2)} />
      <Put x={960} y={450} at={say('saves its work', -0.1)} tilt={3} style={lift}><FloppyDisk size={330} label="saved" /></Put>
      <Thread from={[1165, 450]} to={[1310, 450]} bend={0} width={13} arrow at={say('later it continues', -0.1)} />
      <Put x={1560} y={450} at={say('later it continues', 0)} style={lift}><CodeLaptop size={420} colour={P.brown} /></Put>
      <Strip x={1470} y={760} size={50} tone="red" tilt={1} at={say('another computer', -0.1)}>another computer</Strip>
    </>
  );
};

const TwoWords: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={460} y={450} at={0} style={lift}><NoteFolder size={560} label="session" /></Put>
      <Strip x={460} y={850} size={50} tone="cream" tilt={-1} at={say('needed to continue', -0.2)}>one conversation</Strip>
      <Timeline x={920} y={470} w={840} at={say('And its state', -0.2)} ticks={4} events={[{ pos: 0.6, label: 'state', note: 'the work stands here', at: say('where the work stands', -0.1), tone: 'red' }]} />
    </>
  );
};

const Messages: FC = () => {
  const say = useSay();
  return (
    <>
      {([["the customer's words", "the customer's words", P.slate], ["the model's replies", "the model's replies", P.blue], ['the results of the tools', 'the results of', P.leaf]] as const).map(([t, p, c], i) => (
        <Put key={t} x={720} y={270 + i * 200} at={say(p, -0.2)} tilt={i % 2 ? 0.8 : -0.8}><Entry w={980} h={160} size={70} colour={c}>{t}</Entry></Put>
      ))}
      <Put x={1530} y={440} at={0} tilt={3} style={lift}><FloppyDisk size={380} /></Put>
      <Strip x={1520} y={800} size={44} tone="red" tilt={-1} at={say('almost everything', -0.1)}>almost everything</Strip>
    </>
  );
};

const Status: FC = () => {
  const say = useSay();
  return (
    <>
      {(['running', 'waiting', 'done'] as const).map((t, i) => <Put key={t} x={480} y={330 + i * 180} at={say(['is running', 'waiting or', 'or done'][i], -0.1)} tilt={i % 2 ? 1 : -1}><Entry w={540} h={144} size={70} colour={[P.leaf, P.brown, P.slate][i]}>{t}</Entry></Put>)}
      <Strip x={480} y={170} size={54} tone="cream" tilt={-1} at={0}>1. status</Strip>
      <Put x={1390} y={500} at={say('which calls a', -0.2)} style={lift}><RubberStamp size={430} mark="YES" /></Put>
      <Strip x={1390} y={170} size={54} tone="cream" tilt={1} at={say('which calls a', -0.1)}>2. approved calls</Strip>
    </>
  );
};

const Complete: FC = () => {
  const say = useSay();
  const only = say('keep only the text', -0.1);
  return (
    <>
      <Put x={520} y={280} at={0}><Entry w={720} h={150} size={66} colour={P.slate}>text</Entry></Put>
      {(['tool calls', 'reasoning'] as const).map((t, i) => (
        <div key={t}>
          <Put x={520} y={460 + i * 180} at={0} outAt={only}><Entry w={720} h={150} size={66} colour={i ? P.brown : P.blue}>{t}</Entry></Put>
          <Put x={520} y={460 + i * 180} at={only + 4}><Missing w={720} h={150} size={60}>{t}</Missing></Put>
        </div>
      ))}
      <Put x={1390} y={420} at={0} style={lift}><LoopArrow size={400} spin={1.4} stopAt={say("can't continue", 0)} colour={P.steel} /></Put>
      <Mark x={1390} y={420} at={say("can't continue", 0)} size={260} />
      <Strip x={1390} y={800} size={58} tone="red" tilt={1} at={say("can't continue", -0.1)}>can't continue</Strip>
    </>
  );
};

const EveryStep: FC = () => {
  const say = useSay();
  return (
    <>
      <Thread from={[240, 330]} to={[1690, 330]} bend={0} width={11} tone="ink" at={0} dur={22} />
      {[1, 2, 3, 4].map((n, i) => (
        <div key={n}>
          <Put x={330 + i * 420} y={330} at={2 + i * 4}><Entry w={260} h={120} size={56} colour={i % 2 ? P.leaf : P.blue}>step</Entry></Put>
          <Put x={330 + i * 420} y={590} at={say('after every step', i * 0.2 - 0.2)} tilt={i % 2 ? 3 : -3} style={lift}><FloppyDisk size={210} /></Put>
        </div>
      ))}
      <Mark x={960} y={330} at={say('a crash in the', 0)} size={210} />
      <Strip x={960} y={850} size={58} tone="red" tilt={-1} at={say('only save at the', -0.1)}>only at the end? all lost</Strip>
    </>
  );
};

const SwapIn: FC = () => {
  const say = useSay();
  const swap = say('swap it in', -0.1);
  return (
    <>
      <Put x={520} y={440} at={0} tilt={-2} style={lift}><FloppyDisk size={390} label="old" /></Put>
      <Put x={1400} y={440} at={say('a temporary one', -0.2)} tilt={2} style={lift}><FloppyDisk size={390} label="new" colour={P.blue} /></Put>
      <Thread from={[1170, 440]} to={[750, 440]} bend={0} width={14} arrow at={swap} />
      <Strip x={960} y={330} size={56} tone="cream" tilt={-1} at={swap}>swap</Strip>
      <Strip x={600} y={790} size={58} tone="red" tilt={-1} at={say('is still complete', -0.1)}>still complete</Strip>
    </>
  );
};

const LastMessage: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={450} at={0} tilt={-3} style={lift}><FloppyDisk size={360} /></Put>
      <Thread from={[550, 450]} to={[700, 450]} bend={0} width={13} arrow at={say('loads the saved', -0.2)} />
      {(['question', 'reply', 'tool call'] as const).map((t, i) => <Put key={t} x={1050} y={270 + i * 190} at={say('loads the saved', i * 0.15)}><Entry w={620} h={150} size={66} colour={i === 2 ? P.red : [P.slate, P.blue][i]}>{t}</Entry></Put>)}
      <Put x={1520} y={700} at={say('the last message', -0.1)} style={lift}><Magnifier size={330} /></Put>
      <Strip x={1050} y={880} size={58} tone="ink" tilt={-1} at={say('where to go on', -0.1)}>go on from here</Strip>
    </>
  );
};

const DoneOrTools: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={470} y={330} at={0} tilt={-1}><Entry w={660} h={170} size={68} colour={P.slate}>finished reply</Entry></Put>
      <Thread from={[830, 330]} to={[1160, 330]} bend={0} width={14} arrow at={say('the session is', -0.2)} />
      <Mark x={1310} y={330} ok at={say('is done', -0.2)} size={210} />
      <Strip x={1600} y={330} size={62} tone="cream" tilt={1} at={say('is done', -0.1)}>done</Strip>
      <Put x={470} y={730} at={say('a tool call', -0.2)} tilt={1}><Entry w={660} h={170} size={68} colour={P.blue}>open tool call</Entry></Put>
      <Thread from={[830, 730]} to={[1160, 730]} bend={0} width={14} arrow at={say('the tool runs', -0.2)} />
      <Put x={1310} y={730} at={say('the tool runs', -0.1)} style={lift}><Wrench size={120} colour={P.leaf} /></Put>
      <Strip x={1600} y={730} size={62} tone="red" tilt={-1} at={say('runs now', -0.1)}>run it</Strip>
    </>
  );
};

const Waiting: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={420} at={0} tilt={-2} style={lift}><Ticket size={300} label="12 lattes" /></Put>
      <Put x={820} y={450} at={say('needs approval', -0.2)} style={lift}><Barrier size={400} /></Put>
      <Strip x={820} y={770} size={54} tone="cream" tilt={-1} at={say('needs approval', 0)}>needs a yes</Strip>
      <Thread from={[1050, 450]} to={[1210, 450]} bend={0} width={13} arrow at={say('saves the session', -0.2)} />
      <Put x={1450} y={440} at={say('saves the session', -0.1)} tilt={3} style={lift}><FloppyDisk size={400} label="waiting" /></Put>
      <Strip x={1450} y={810} size={54} tone="red" tilt={1} at={say('nothing stays', -0.1)}>nothing in memory</Strip>
    </>
  );
};

const OwnerAgrees: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={470} at={0} style={lift}><Staff size={390} /></Put>
      <Put x={860} y={450} at={say('the owner agrees', 0)} style={lift}><RubberStamp size={380} mark="YES" /></Put>
      <Strip x={860} y={820} size={56} tone="cream" tilt={-1} at={say('adds the approval', -0.1)}>approval added</Strip>
      <Thread from={[1080, 450]} to={[1240, 450]} bend={0} width={13} arrow at={say('starts the session', -0.2)} />
      <Put x={1500} y={450} at={say('starts the session', -0.1)} style={lift}><LoopArrow size={400} spin={1.6} /></Put>
      <Strip x={1500} y={820} size={56} tone="red" tilt={1} at={say('again', -0.1)}>starts again</Strip>
    </>
  );
};

const TwelveLattes: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      {Array.from({ length: 12 }, (_, i) => <Put key={i} x={1110 + (i % 4) * 190} y={200 + Math.floor(i / 4) * 150} at={say('twelve lattes', i * 0.05 - 0.3)} style={lift}><Cup size={150} colour={P.red} /></Put>)}
      <Put x={1220} y={740} at={say('waited for a yes', -0.2)} tilt={-1}><Entry w={420} h={130} size={56} colour={P.brown}>1. wait</Entry></Put>
      <Put x={1580} y={890} at={say('placed the order', -0.2)} tilt={1}><Entry w={420} h={130} size={56} colour={P.leaf}>2. order</Entry></Put>
    </>
  );
};

const Crash: FC = () => {
  const say = useSay();
  return (
    <>
      <Thread from={[300, 560]} to={[1370, 560]} bend={0} width={11} tone="cream" at={0} />
      <Put x={420} y={560} at={0} tilt={-3} style={lift}><FloppyDisk size={270} label="older" /></Put>
      <Put x={960} y={560} at={3}><Entry w={330} h={130} size={58} colour={P.blue}>order</Entry></Put>
      <Put x={1520} y={560} at={5} outAt={say('lost the last', 0)} tilt={3} style={lift}><FloppyDisk size={270} label="last" /></Put>
      <Put x={1520} y={560} at={say('lost the last', 0.1)}><Missing w={280} h={280} size={62}>lost</Missing></Put>
      <Thread from={[1480, 400]} to={[470, 390]} bend={-0.16} width={13} arrow at={say('from an older', -0.2)} dur={20} />
      <Strip x={960} y={760} size={58} tone="red" tilt={-1} at={say('ran a second time', -0.1)}>runs a second time</Strip>
    </>
  );
};

const OneOrder: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={500} at={0} tilt={-2} style={lift}><OrderPad w={560} lines={[{ text: '12 lattes' }]} /></Put>
      <Strip x={560} y={920} size={62} tone="red" tilt={-1} at={say('one order', -0.1)}>one order</Strip>
      <Put x={1380} y={440} at={say('remembers each call', -0.2)} tilt={1.5}><RowCard head="done" w={640} colour={P.leaf} rows={[{ k: 'ID', v: 'same call', at: say('by its ID', -0.2), mark: true }, { k: 'result', v: 'the old one', at: say('the old result', -0.2) }]} /></Put>
    </>
  );
};

const HowLong: FC = () => {
  const say = useSay();
  return (
    <>
      {['new', 'older', 'oldest'].map((t, i) => <Put key={t} x={400 + i * 480} y={430} at={i * 4} dimAt={i === 2 ? say('delete them', 0) : undefined} style={lift}><NoteFolder size={390} label={t} colour={i === 2 ? P.red : P.steel} /></Put>)}
      <Strip x={640} y={760} size={58} tone="cream" tilt={-1} at={say('how long you', -0.1)}>how long?</Strip>
      <Put x={1690} y={430} at={say('delete them', -0.2)} tilt={-80} style={lift}><Scissors size={190} colour={P.cream} /></Put>
      <Strip x={1380} y={760} size={58} tone="red" tilt={1} at={say('delete them', -0.1)}>then delete</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={430} at={0} tilt={3} style={lift}><FloppyDisk size={520} /></Put>
      <Strip x={500} y={850} size={48} tone="ink" tilt={-1} at={say('after every step', -0.1)}>save after every step</Strip>
      <Strip x={1430} y={850} size={48} tone="red" tilt={1} at={say('starts from what', -0.1)}>start from the save</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1520} y={600} at={6} tilt={4} style={lift}><FloppyDisk size={400} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: AtMarket, push: true },
  { Scene: Gone, ground: 'dark' },
  { Scene: SaveStop, ground: 'night' },
  { Scene: TwoWords, ground: 'wood' },
  { Scene: Messages },
  { Scene: Status, ground: 'blueprint' },
  { Scene: Complete, ground: 'wood' },
  { Scene: EveryStep, ground: 'map' },
  { Scene: SwapIn, ground: 'night' },
  { Scene: LastMessage },
  { Scene: DoneOrTools, ground: 'blueprint' },
  { Scene: Waiting, ground: 'night' },
  { Scene: OwnerAgrees, ground: 'wood' },
  { Scene: TwelveLattes, push: true },
  { Scene: Crash, ground: 'dark' },
  { Scene: OneOrder },
  { Scene: HowLong, ground: 'blueprint' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 20.5',
  title: 'How can an agent stop ==without forgetting everything?==',
  Art: () => <Motif />,
};
