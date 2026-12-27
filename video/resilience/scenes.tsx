// AI Agents 20.4, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red umbrella is the motif: being ready before the rain starts. Blue head = the first model, green head = the backup.
import type { FC } from 'react';
import {
  ApiKey, Bar, Barrier, CafeSet, ChatLine, ChatPhone, Clipping, Cup, Dots, EndCard, Entry, Guest, LoopArrow, Mark, ModelHead, Notebook, P, Plug, Put, Receipt, RowCard, Server, StopSign, Stopwatch, Strip, Tag, TestTube, Thread, Ticket, Umbrella, lift, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={600} style={lift}><Umbrella size={540} rain /></Put>;

const TwelveOrders: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      {Array.from({ length: 12 }, (_, i) => <Put key={i} x={1060 + (i % 4) * 215} y={230 + Math.floor(i / 4) * 235} at={say('Twelve customers', i * 0.13 - 0.1)} tilt={(i % 3) * 2 - 2} style={lift}><Ticket size={150} label="latte" colour={i % 3 ? P.steel : P.red} /></Put>)}
      <Strip x={440} y={760} size={66} tone="ink" tilt={-1} at={say('between twelve', -0.1)}>12:00 to 12:15</Strip>
      <Strip x={1380} y={930} size={54} tone="red" tilt={-1} at={say('several requests', -0.1)}>several requests each</Strip>
    </>
  );
};

const Troubles: FC = () => {
  const say = useSay();
  return (
    <>
      <Clipping x={460} y={340} w={680} masthead="The Provider" headline="Overloaded" at={say('the provider answers', -0.1)} tilt={-3} />
      <Clipping x={1380} y={400} w={680} masthead="The Café" headline="Limit reached" at={say('reaches its own', -0.2)} tilt={2.5} />
      <Clipping x={900} y={760} w={760} masthead="The Network" headline="Connection lost" at={say('a lost connection', -0.2)} tilt={-1.5} />
      <Strip x={1560} y={800} size={46} tone="red" tilt={2} at={say('repeat an order', -0.1)}>ordered again</Strip>
    </>
  );
};

const Controlled: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={450} at={0} style={lift}><Umbrella size={620} rain /></Put>
      <Put x={420} y={620} at={0} style={lift}><ModelHead size={230} /></Put>
      <Strip x={1350} y={390} size={66} tone="cream" tilt={-1} at={say('keep working', -0.1)}>keep working</Strip>
      <Strip x={1350} y={620} size={66} tone="red" tilt={1} at={say('a controlled way', -0.1)}>or fail cleanly</Strip>
    </>
  );
};

const LongWait: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={400} at={0} style={lift}><Stopwatch size={330} /></Put>
      <Bar x={580} y={400} w={1160} h={170} colour={P.steel} label="up to 10 minutes" at={say('wait up to', -0.1)} dur={34} />
      <Put x={1500} y={770} at={say('a customer', -0.2)} style={lift}><Guest size={370} /></Put>
      <Put x={1090} y={760} at={say('for a latte', -0.3)} style={lift}><Cup size={280} /></Put>
      <Strip x={500} y={760} size={50} tone="red" tilt={-1} at={say("won't wait", -0.1)}>too long for a latte</Strip>
    </>
  );
};

const OwnLimit: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={680} y={500} at={0} tilt={-1.5}><RowCard head="The client" w={840} rows={[{ k: 'time limit', v: '30 seconds', at: say('time limit', -0.2), mark: true }, { k: 'retries', v: '3', at: say('number of retries', -0.2), mark: true }]} /></Put>
      <Put x={1500} y={480} at={say('your own time', -0.2)} style={lift}><Stopwatch size={390} /></Put>
      <Strip x={1500} y={820} size={58} tone="red" tilt={1} at={say('your own time', 0)}>you decide</Strip>
    </>
  );
};

const NoSecond: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={490} at={0} style={lift}><LoopArrow size={700} spin={-0.8} colour={P.steel} /></Put>
      <Put x={560} y={490} at={0} style={lift}><LoopArrow size={310} spin={2} /></Put>
      <Strip x={600} y={940} size={46} tone="cream" tilt={-1} at={say('The package already', -0.1)}>yours around the package's</Strip>
      {[0, 1, 2, 3].map((r) => <Put key={r} x={1430} y={300 + r * 130} at={say('multiply the', r * 0.2 - 0.3)}><Dots size={92} marks={[0, 0, 0, 0]} /></Put>)}
      <Strip x={1430} y={880} size={58} tone="red" tilt={1} at={say('multiply the', 0.2)}>tries × tries</Strip>
    </>
  );
};

const TooMany: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1500} y={480} at={0} style={lift}><Server size={360} /></Put>
      {Array.from({ length: 12 }, (_, i) => {
        const [x, y] = [250 + (i % 3) * 230, 200 + Math.floor(i / 3) * 215];
        return <Put key={i} x={x} y={y} at={say('twelve agents', i * 0.07 - 0.3)} style={lift}><ModelHead size={135} /></Put>;
      })}
      {[0, 1, 2, 3].map((r) => <Thread key={r} from={[830, 200 + r * 215]} to={[1270, 420 + r * 45]} bend={0} width={10} arrow at={say('send a request', r * 0.08)} />)}
      <Strip x={1480} y={850} size={56} tone="red" tilt={-1} at={say('the same moment', -0.1)}>all at once</Strip>
    </>
  );
};

const Semaphore: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={890} y={520} at={0} style={lift}><Barrier size={420} /></Put>
      {[0, 1, 2, 3].map((i) => <Put key={i} x={400} y={230 + i * 170} at={i * 3} moveAt={say('a fixed number', i * 0.15)} to={[1500, 230 + i * 170]}><Entry w={330} h={120} size={52} colour={P.leaf}>request</Entry></Put>)}
      {[0, 1, 2, 3].map((i) => <Put key={i} x={400} y={230 + i * 170} at={say('the others wait', i * 0.08 - 0.3)}><Entry w={330} h={120} size={52} colour={P.steel}>waits</Entry></Put>)}
      <Strip x={1500} y={920} size={54} tone="cream" tilt={-1} at={say('requests through', -0.1)}>through</Strip>
      <Strip x={890} y={250} size={56} tone="red" tilt={-1} at={0}>semaphore</Strip>
    </>
  );
};

const Fallback: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={530} y={470} at={0} style={lift}><ModelHead size={420} colour={P.stone} /></Put>
      <Strip x={530} y={850} size={58} tone="ink" tilt={-1} at={say("doesn't answer", -0.1)}>no answer</Strip>
      <Thread from={[800, 470]} to={[1100, 470]} bend={0} width={14} arrow at={say('another one', -0.2)} />
      <Put x={1390} y={470} at={say('another one', -0.1)} style={lift}><ModelHead size={420} colour={P.leaf} /></Put>
      <Strip x={1390} y={850} size={62} tone="red" tilt={1} at={say('called a fallback', 0)}>the fallback</Strip>
    </>
  );
};

const SamePlug: FC = () => {
  const say = useSay();
  return (
    <>
      {[300, 740].map((y, i) => (
        <div key={y}>
          <Put x={330} y={y} at={i ? say('so the backup', -0.2) : 0} style={lift}><ModelHead size={260} colour={i ? P.leaf : P.blue} /></Put>
          <Put x={800} y={y} at={i ? say('so the backup', 0) : 4} style={lift}><Plug size={480} label="reply" /></Put>
        </div>
      ))}
      <Put x={1480} y={480} at={0} tilt={-1}><RowCard head="The agent" w={480} rows={[{ k: 'asks for', v: 'a reply', at: say('the same interface', -0.2), mark: true }]} /></Put>
      <Strip x={1480} y={820} size={58} tone="red" tilt={1} at={say('the same interface', 0)}>same interface</Strip>
    </>
  );
};

const OurMistake: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={540} y={400} at={0} tilt={-6} style={lift}><ApiKey size={560} /></Put>
      <Mark x={780} y={400} at={say('a wrong key', 0)} size={220} />
      <Strip x={540} y={720} size={60} tone="cream" tilt={-1} at={say('a wrong key', -0.1)}>our own mistake</Strip>
      <Put x={1430} y={500} at={say('raises the error', -0.3)} style={lift}><StopSign size={340} /></Put>
      <Strip x={1430} y={860} size={60} tone="red" tilt={1} at={say('at once', -0.1)}>stop at once</Strip>
    </>
  );
};

const NotHalfway: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={270} y={440} at={0} style={lift}><ModelHead size={240} /></Put>
      {['question', 'reply', 'question', 'reply'].map((t, i) => <Put key={i} x={620 + i * 325} y={440} at={say('has started', i * 0.25 - 0.2)}><Entry w={300} h={130} size={52} colour={i % 2 ? P.blue : P.slate}>{t}</Entry></Put>)}
      <Strip x={620} y={250} size={50} tone="ink" tilt={-1} at={say('once a conversation', 0)}>started</Strip>
      <Put x={1110} y={790} at={say("it can't move", -0.2)} style={lift}><ModelHead size={210} colour={P.leaf} /></Put>
      <Thread from={[1110, 670]} to={[1110, 520]} bend={0} width={12} arrow at={say("it can't move", 0)} />
      <Mark x={1110} y={600} at={say('another provider', -0.1)} size={130} />
      <Strip x={1500} y={790} size={54} tone="red" tilt={1} at={say('halfway', -0.2)}>not halfway</Strip>
    </>
  );
};

const TestIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={470} at={0} style={lift}><ModelHead size={390} colour={P.leaf} /></Put>
      <Put x={960} y={480} at={say('test your backup', -0.2)} tilt={6} style={lift}><TestTube size={530} /></Put>
      <Strip x={500} y={850} size={58} tone="cream" tilt={-1} at={say('before you need', -0.1)}>before you need it</Strip>
      <Clipping x={1500} y={450} w={540} masthead="Worst day" headline="First test" at={say('worst day', -0.2)} tilt={3} />
    </>
  );
};

const OurTest: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={620} y={510} at={0} tilt={-1.5} style={lift}><Receipt w={880} head="Our test" size={54} lines={[{ text: 'first model: gave up', colour: P.steel, at: say('gave up on it', -0.2) }, { text: 'backup: 2 teas', colour: P.leaf, at: say('the backup took', -0.1) }, { text: 'order confirmed', colour: P.leaf, at: say('for two teas', 0) }]} /></Put>
      <Put x={1500} y={390} at={say('the backup took', 0)} style={lift}><ModelHead size={300} colour={P.leaf} /></Put>
      <Strip x={1480} y={760} size={58} tone="red" tilt={1} at={say('only a delay', -0.1)}>only a delay</Strip>
    </>
  );
};

const Twice: FC = () => {
  const say = useSay();
  return (
    <>
      {[560, 1360].map((x, i) => (
        <div key={x}>
          <Put x={x} y={390} at={i ? say('may run again', -0.2) : 0} tilt={i ? 3 : -3} style={lift}><Ticket size={340} label="2 teas" /></Put>
          <Put x={x} y={730} at={i ? say('pays twice', 0) : say('is an order', -0.1)} tilt={i ? 2 : -2} style={lift}><Tag size={330} text="€4.40" /></Put>
        </div>
      ))}
      <Thread from={[790, 390]} to={[1120, 390]} bend={0} width={13} arrow at={say('may run again', -0.3)} />
      <Strip x={960} y={920} size={62} tone="red" tilt={-1} at={say('pays twice', -0.1)}>paid twice</Strip>
    </>
  );
};

const RememberId: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={440} at={0} tilt={-2}><RowCard head="order" w={480} colour={P.blue} rows={[{ k: 'ID', v: 'call 7', at: say('has an ID', -0.2), mark: true }, { k: 'item', v: '2 teas' }]} /></Put>
      <Thread from={[670, 440]} to={[800, 440]} bend={0} width={13} arrow at={say('remember the result', -0.2)} />
      <Put x={990} y={440} at={say('remember the result', -0.1)} style={lift}><Notebook size={340} label="done" /></Put>
      <Thread from={[1180, 440]} to={[1290, 440]} bend={0} width={13} arrow at={say('the old result', -0.2)} />
      <Put x={1540} y={440} at={say('the old result', -0.1)} tilt={2}><RowCard head="result" w={440} colour={P.leaf} rows={[{ k: 'order', v: 'number 1' }, { k: 'ID', v: 'call 7', mark: true }]} /></Put>
      <Strip x={960} y={840} size={60} tone="red" tilt={-1} at={say('nothing new', -0.1)}>nothing new is ordered</Strip>
    </>
  );
};

const NothingWorks: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1140} y={550} at={0} tilt={-2}><ChatPhone w={540} h={840}><ChatLine mine size={42}>Two teas, please.</ChatLine><ChatLine size={42} at={say('tell the customer', -0.1)}>Sorry, we can't take orders by chat right now.</ChatLine><ChatLine size={42} at={say('for example', 0)}>Please order at the counter.</ChatLine></ChatPhone></Put>
      <Put x={1660} y={760} at={0} style={lift}><Guest size={350} /></Put>
      <Strip x={440} y={790} size={54} tone="red" tilt={-1} at={say('at the counter', -0.1)}>at the counter</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={490} at={0} style={lift}><Umbrella size={620} rain /></Put>
      <Strip x={370} y={680} size={56} tone="ink" tilt={-1} at={say('time limit ends', -0.1)}>a time limit</Strip>
      <Strip x={960} y={920} size={56} tone="ink" tilt={1} at={say('a tested backup', -0.1)}>a tested backup</Strip>
      <Strip x={1540} y={680} size={56} tone="red" tilt={1} at={say('a repeated call', -0.1)}>safe repeats</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1520} y={620} at={6} style={lift}><Umbrella size={460} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: TwelveOrders, push: true },
  { Scene: Troubles, ground: 'dark' },
  { Scene: Controlled, ground: 'night' },
  { Scene: LongWait },
  { Scene: OwnLimit, ground: 'blueprint' },
  { Scene: NoSecond, ground: 'wood' },
  { Scene: TooMany, ground: 'night' },
  { Scene: Semaphore, ground: 'blueprint' },
  { Scene: Fallback },
  { Scene: SamePlug, ground: 'wood' },
  { Scene: OurMistake, ground: 'dark' },
  { Scene: NotHalfway, ground: 'map' },
  { Scene: TestIt, ground: 'night' },
  { Scene: OurTest },
  { Scene: Twice, ground: 'dark' },
  { Scene: RememberId, ground: 'blueprint' },
  { Scene: NothingWorks, push: true },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 20.4',
  title: 'What if the model ==fails at lunchtime?==',
  Art: () => <Motif />,
};
