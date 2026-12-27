// AI Agents 14.4, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red shoes, laces tied together, are the motif: agents that trip over each other. Blue head = the lead agent, red heads = its helpers. Blue = call, green = result.
import type { FC } from 'react';
import {
  Bars, Bubble, CafeSet, Calculator, Clock, CodeLaptop, Croissant, Cup, EndCard, Entry, Figure, Guest, Helper, lift, LoopArrow, Mark, Memo, Missing, ModelHead, NotebookPage, P, Put, Question, RowCard,
  Staff, StopSign, Strip, TaskEnvelope, Thread, TiedShoes, Timeline, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={600} tilt={-3} style={lift}><TiedShoes size={590} /></Put>;

const FourThings: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1540} y={790} at={0} style={lift}><Staff size={430} /></Put>
      {[0, 1, 2, 3].map((i) => (
        <Put key={i} x={270 + i * 235} y={[660, 700, 650, 690][i]} at={say('notices four', i * 0.28)} tilt={[-4, 2, -2, 4][i]} style={lift}>
          <div style={{ width: 200, height: 250, background: P.cream, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Question size={110} /></div>
        </Put>
      ))}
      <Put x={420} y={690} at={say('the lead agent', -0.1)} outAt={say('but the owner', -0.1)} style={lift}><ModelHead size={280} /></Put><Put x={900} y={690} at={say('to helpers', -0.1)} outAt={say('but the owner', -0.1)} style={lift}><Helper size={260} /></Put><Thread from={[580, 700]} to={[750, 700]} bend={0} width={16} arrow at={say('hands lookups', -0.1)} outAt={say('but the owner', -0.1)} /><Put x={1520} y={430} at={say('but the owner', -0.1)} tilt={-1}><Bubble size={58} side="right">That's odd …</Bubble></Put>
    </>
  );
};

const TwiceDifferent: FC = () => {
  const say = useSay();
  return (
    <>
      {[430, 1010].map((x, i) => (
        <div key={x}>
          <Put x={x} y={250} at={i * 5} style={lift}><Helper size={240} /></Put>
          <Put x={x} y={480} at={say('both read the menu', i * 0.15)}><Entry w={440} h={100} size={46} colour={P.blue}>read the menu</Entry></Put>
          <Put x={x} y={596} at={say('check every item', i * 0.15)}><Entry w={440} h={100} size={46} colour={P.blue}>check every item</Entry></Put>
          <Put x={x} y={745} at={say(i ? 'another reports' : 'One then reports')}><Entry w={440} h={120} size={58} colour={P.green}>{`${i ? 11 : 12} croissants`}</Entry></Put>
        </div>
      ))}
      <Put x={1560} y={500} at={say('and the quote')} tilt={2}><RowCard head="Quote" w={400} colour={P.slate} rows={[{ k: 'croissants', v: '12?  11?', mark: true }, { k: 'total' }]} /></Put>
      <Strip x={1560} y={840} size={54} tone="red" tilt={-1} at={say('the wrong number')}>wrong number</Strip>
    </>
  );
};

const NotInQuote: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={700} at={0} style={lift}><Guest size={330} /></Put>
      <Put x={440} y={310} at={say('ten of the', -0.3)} tilt={-1}><Bubble size={52} w={560}>40 guests, 10 of them vegan</Bubble></Put>
      <Put x={1010} y={440} at={say('but the quote', -0.2)} tilt={1}><RowCard head="Quote" w={420} colour={P.slate} rows={[{ k: 'guests', v: '40' }, { k: 'lunch' }]} /></Put>
      <Put x={1010} y={790} at={say("doesn't mention")}><Missing w={420} h={170} size={56} colour={P.marker}>10 vegan?</Missing></Put>
      <Put x={1560} y={540} at={say('And one question')}><Bars up w={360} h={70} size={42} gap={8} items={Array.from({ length: 9 }, (_, i) => ({ text: 'request', colour: P.blue, at: say('And one question', i * 0.27) }))} /></Put>
      <Strip x={1560} y={960} size={50} tone="red" tilt={-1} at={say('than planned', -0.2)}>far too many</Strip>
    </>
  );
};

const ThreeGroups: FC = () => {
  const say = useSay();
  return (
    <>
      <Figure x={480} y={420} to={1600} at={2} size={270} />
      <Strip x={480} y={640} size={56} tone="ink" tilt={-1} at={say('runs sorted', -0.1)}>runs studied</Strip>
      {([['the design', 'the design of'], ['misunderstandings', 'misunderstandings'], ['missing checks', 'missing checks']] as const).map(([t, p], i) => <Strip key={t} x={1370} y={290 + i * 210} size={62} tone={i === 1 ? 'red' : 'ink'} tilt={i % 2 ? 1 : -1} at={say(p, -0.1)}>{t}</Strip>)}
    </>
  );
};

const SameTask: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={240} at={0} tilt={-1}><Memo w={1080} size={56} colour={P.red} lines={[{ text: 'Check what we have for 40 people.' }]} /></Put>
      {[560, 1360].map((x, i) => (
        <div key={x}>
          <Thread from={[x < 960 ? 760 : 1160, 350]} to={[x, 450]} bend={0} width={14} arrow at={say('both hear', i * 0.2)} />
          <Put x={x} y={600} at={say('two helpers', i * 0.2)} style={lift}><Helper size={260} /></Put>
          <Put x={x} y={850} at={say('the same thing', i * 0.2 - 0.5)}><Entry w={500} h={120} size={56} colour={P.blue}>check it all</Entry></Put>
        </div>
      ))}
      <Strip x={960} y={850} size={56} tone="red" tilt={-1} at={say('the same thing')}>twice</Strip>
    </>
  );
};

const ClearTask: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={600} y={500} at={0} tilt={-1}><RowCard head="Task" w={820} rows={[{ k: 'only', v: 'latte, flat white, tea', at: say('drinks only') }, { k: 'return', v: 'item and portions', at: say('return the item') }, { k: 'leave out', v: 'food', at: say('leave out food', -0.1), mark: true }]} /></Put>
      <Put x={1430} y={330} at={say('drinks only')} style={lift}><Cup size={320} /></Put>
      <Mark x={1680} y={250} ok size={150} at={say('drinks only', 0.3)} />
      <Put x={1430} y={720} at={say('leave out food')} style={lift}><Croissant size={330} /></Put>
      <Mark x={1430} y={720} size={250} at={say('leave out food', 0.3)} />
    </>
  );
};

const OrderBetween: FC = () => {
  const say = useSay();
  return (
    <>
      <Timeline y={690} at={0} ticks={9} events={[{ pos: 0.14, label: '12 left', at: say('at different', -0.4) }, { pos: 0.5, label: 'an order', at: say('and an order'), tone: 'red' }, { pos: 0.86, label: '11 left', at: say('at different', 0.3) }]} />
      <Put x={398} y={470} at={say('neither helper', -0.1)} style={lift}><Helper size={270} /></Put>
      <Put x={1522} y={470} at={say('neither helper', 0.2)} style={lift}><Helper size={270} /></Put>
      <Mark x={600} y={340} ok size={130} at={say('is wrong', -0.1)} />
      <Mark x={1720} y={340} ok size={130} at={say('is wrong', 0.1)} />
      <Put x={960} y={500} at={0} style={lift}><Croissant size={280} /></Put>
    </>
  );
};

const OneSource: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={450} at={0} tilt={-1}><RowCard head="Stock" w={520} colour={P.green} rows={[{ k: 'croissants', v: '11' }, { k: 'lattes', v: '40' }]} /></Put>
      <Strip x={480} y={800} size={58} tone="red" tilt={-1} at={say('in one place', -0.1)}>one place</Strip>
      <Put x={960} y={400} at={say('as late as', -0.1)} style={lift}><Clock size={250} spin={3} /></Put>
      <Strip x={1000} y={620} size={52} tone="ink" tilt={1} at={say('as late as', 0.1)}>read it late</Strip>
      <Put x={1520} y={450} at={say('and let code')} style={lift}><CodeLaptop size={460} /></Put>
      <Strip x={1520} y={800} size={54} tone="ink" tilt={-1} at={say('the stock again')}>code reads again</Strip>
    </>
  );
};

const Lost: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={620} at={0} style={lift}><ModelHead size={330} /></Put>
      <Put x={410} y={270} at={say('knew about them', -0.2)} tilt={-1}><Bubble size={58}>10 vegan</Bubble></Put>
      <Put x={960} y={630} at={say('put them into', -0.4)} style={lift}><TaskEnvelope size={430} open><div style={{ color: '#8a8472' }}>40 people</div></TaskEnvelope></Put>
      <Strip x={960} y={890} size={54} tone="red" tilt={-1} at={say('into the task')}>vegans missing</Strip>
      <Put x={1550} y={620} at={say('and a helper', -0.1)} style={lift}><Helper size={330} /></Put>
      <Put x={1550} y={300} at={say("can't know")} style={lift}><Question size={130} /></Put>
    </>
  );
};

const OwnWords: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={430} y={430} at={0} tilt={-2}><Memo w={560} size={62} lines={[{ text: '10 of them' }, { text: 'vegan', mark: true }]} /></Put>
      {[0, 1].map((i) => (
        <div key={i}>
          <Thread from={[730, 400 + i * 70]} to={[920, 350 + i * 340]} bend={0} width={14} arrow at={say('into every task', i * 0.2 - 0.2)} />
          <Put x={1140} y={390 + i * 380} at={say('into every task', i * 0.2)} style={lift}><TaskEnvelope size={330} open><span style={{ background: P.marker }}>10 vegan</span></TaskEnvelope></Put>
        </div>
      ))}
      <Put x={1580} y={530} at={say('or store', -0.1)} tilt={2} style={lift}><RowCard head="Request" w={380} colour={P.slate} rows={[{ k: "customer's words", v: '10 vegan', mark: true }, { k: 'read by', v: 'every helper', at: say('every helper') }]} /></Put>
      <Strip x={430} y={790} size={54} tone="red" tilt={-1} at={say('own words', -0.2)}>their own words</Strip>
    </>
  );
};

const Multiply: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i}>
          <Put x={290 + i * 335} y={360} at={i === 0 ? 0 : say('Every helper', (i - 1) * 0.2)} style={lift}><LoopArrow size={280} spin={1.8} /></Put>
          <Put x={290 + i * 335} y={360} at={i === 0 ? 0 : say('Every helper', (i - 1) * 0.2)} style={lift}><Helper size={120} /></Put>
          <Strip x={290 + i * 335} y={580} size={50} tone="cream" at={say('ten steps', i * 0.12 - 0.2)}>10 steps</Strip>
        </div>
      ))}
      <Figure x={820} y={820} to={50} at={say('may take fifty', -0.2)} size={260} tone="marker" />
      <Strip x={1170} y={840} size={70} tone="red" tilt={-1} at={say('may take fifty', 0.2)}>steps</Strip>
    </>
  );
};

const WholeJob: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2].map((i) => (
        <div key={i}>
          <Put x={300 + i * 330} y={370} at={i * 4} style={lift}><Helper size={220} /></Put>
          <Put x={300 + i * 330} y={640} at={say('a limit, and', i * 0.15 - 0.1)} style={lift}><StopSign size={150} post={false} /></Put>
        </div>
      ))}
      {[0, 1].map((i) => <Put key={i} x={1220 + i * 80} y={400 + i * 200} at={say('more helpers', i * 0.3 - 0.1)} style={lift}><Helper size={170} colour="#8f5a5c" /></Put>)}
      <Put x={1620} y={520} at={say('for the whole job', -0.2)} style={lift}><StopSign size={330} /></Put>
      <Strip x={1500} y={890} size={50} tone="red" tilt={-1} at={say('the whole job', 0.1)}>for the whole job</Strip>
      <Strip x={630} y={840} size={54} tone="ink" tilt={-1} at={say('Give each helper', 0.4)}>for each helper</Strip>
    </>
  );
};

const CheckIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={470} at={0} tilt={-1}><RowCard head="Request" w={450} colour={P.slate} rows={[{ k: 'guests', v: '40' }, { k: 'vegan', v: '10' }]} /></Put>
      <Put x={960} y={470} at={say('the final quote', -0.2)} tilt={1}><RowCard head="Quote" w={450} colour={P.green} rows={[{ k: 'guests', v: '40' }, { k: 'vegan', v: '–', mark: true }]} /></Put>
      <Mark x={1265} y={420} ok size={110} at={say('the original', 0.1)} />
      <Mark x={1265} y={565} size={110} at={say('the original', 0.5)} />
      <Put x={1560} y={490} at={say('do it in code', -0.1)} style={lift}><Calculator size={340} text="40 = 40" /></Put>
      <Strip x={1560} y={860} size={56} tone="red" tilt={-1} at={say('in code where')}>check in code</Strip>
    </>
  );
};

const YourRuns: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2].map((i) => <Put key={i} x={390 + i * 60} y={350 + i * 170} at={i === 0 ? 0 : say('three times', i * 0.25 - 0.3)} style={lift}><CodeLaptop size={380} /></Put>)}
      <Strip x={490} y={950} size={54} tone="red" tilt={-1} at={say('three times', 0.4)}>three runs</Strip>
      <Put x={1300} y={510} at={say('and write down', -0.2)} style={lift}><NotebookPage w={820} h={740}><div style={{ padding: '38px 30px', display: 'flex', flexDirection: 'column', gap: 26 }}><Bars w={660} h={110} size={54} gap={26} items={['task 1: coffee', 'task 2: pastry', 'do they overlap?', '40 in both?'].map((text, i) => ({ text, colour: i < 2 ? P.blue : P.red, at: say('each task', i * 0.35 - 0.1) }))} /></div></NotebookPage></Put>
    </>
  );
};

const Forty: FC = () => {
  const say = useSay();
  return (
    <>
      {['coffee', 'pastry'].map((t, i) => (
        <div key={t}>
          <Put x={420 + i * 560} y={350} at={i * 5} tilt={i ? 3 : -3} style={lift}><TaskEnvelope size={400} label={t} /></Put>
          <Put x={420 + i * 560} y={620} at={say('neither of them', i * 0.25)}><Missing w={330} h={150} size={60} colour={P.marker}>40?</Missing></Put>
        </div>
      ))}
      <Mark x={700} y={330} ok size={130} at={say("didn't overlap", -0.1)} />
      <Put x={1580} y={440} at={say('the lead agent', -0.2)} style={lift}><ModelHead size={330} /></Put>
      <Strip x={1500} y={800} size={54} tone="red" tilt={-1} at={say('the comparison', -0.1)}>it compared them</Strip>
    </>
  );
};

const OneEnough: FC = () => {
  const say = useSay();
  const p: [number, number][] = [[330, 330], [780, 330], [330, 740], [780, 740]];
  return (
    <>
      {p.map(([x, y], i) => <Put key={i} x={x} y={y} at={0} style={lift}><Helper size={190} /></Put>)}
      {([[0, 1], [1, 3], [3, 2], [2, 0], [0, 3], [1, 2]] as const).map(([a, b], i) => {
        const [dx, dy] = [p[b][0] - p[a][0], p[b][1] - p[a][1]];
        const k = 125 / Math.hypot(dx, dy);
        return <Thread key={i} from={[p[a][0] + dx * k, p[a][1] + dy * k]} to={[p[b][0] - dx * k, p[b][1] - dy * k]} bend={i > 3 ? 0.1 : 0.05} width={10} at={say('of the work', i * 0.15)} />;
      })}
      <Put x={1400} y={430} at={say('one agent with', -0.1)} style={lift}><ModelHead size={370} /></Put>
      {[0, 1].map((i) => <Put key={i} x={1660 + i * 90} y={470} at={say('good tools', i * 0.15)} tilt={i ? 10 : -4} style={lift}><Wrench size={90} /></Put>)}
      <Strip x={1450} y={810} size={62} tone="red" tilt={-1} at={say('may be better', -0.1)}>maybe just one</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={530} at={0} tilt={-3} style={lift}><TiedShoes size={650} /></Put>
      {([['tasks overlap', 'tasks overlap', 'clear tasks', 'Clear tasks'], ['facts change', 'facts change', 'one source', 'one source for'], ['details get lost', 'details get lost', 'a job limit', 'a limit on']] as const).map(([bad, p, good, q], i) => (
        <div key={bad}>
          <Strip x={1370} y={210 + i * 125} size={54} tone="ink" tilt={i % 2 ? 1 : -1} at={say(p, -0.1)}>{bad}</Strip>
          <Strip x={1370} y={625 + i * 125} size={54} tone="green" tilt={i % 2 ? -1 : 1} at={say(q, -0.1)}>{good}</Strip>
        </div>
      ))}
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1530} y={820} at={6} tilt={-3} style={lift}><TiedShoes size={440} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: FourThings, push: true },
  { Scene: TwiceDifferent, ground: 'wood' },
  { Scene: NotInQuote, ground: 'night' },
  { Scene: ThreeGroups, ground: 'map' },
  { Scene: SameTask },
  { Scene: ClearTask, ground: 'wood' },
  { Scene: OrderBetween, ground: 'blueprint' },
  { Scene: OneSource },
  { Scene: Lost, ground: 'dark' },
  { Scene: OwnWords, ground: 'wood' },
  { Scene: Multiply, ground: 'night' },
  { Scene: WholeJob, ground: 'map' },
  { Scene: CheckIt },
  { Scene: YourRuns, ground: 'wood' },
  { Scene: Forty, ground: 'night' },
  { Scene: OneEnough },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 14.4',
  title: 'Why do agents ==trip over each other?==',
  Art: () => <Motif />,
};
