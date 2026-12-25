// AI Agents 12.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red stairs are the motif: steps of one good size. Red clipboard = the agent's plan, green wrap = vegan main.
import type { FC } from 'react';
import {
  Bubble, CafeSet, Cake, Calculator, CodeLaptop, EndCard, Entry, Guest, Half, Lemonade, lift, Mark, Memo, Missing, ModelHead, P, PlanBoard, Put, Question, RowCard,
  SpecialsBoard, Stairs, Strip, Tag, Thread, useSay, Wrap,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1490} y={600} style={lift}><Stairs size={600} rise={0.85} /></Put>;

const GiantStep: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1590} y={760} at={0} style={lift}><ModelHead size={330} /></Put>
      <Put x={640} y={700} at={say('lunch for forty', -0.2)} moveAt={say('Do the catering')} to={[360, 780]} tilt={-2} style={lift}><Wrap size={190} /></Put>
      <Put x={900} y={680} at={say('Do the catering', -0.2)} tilt={-1} style={lift}><PlanBoard w={860} size={64} rows={2} lines={[{ text: 'do the catering order' }]} /></Put>
      <Strip x={870} y={960} size={60} tone="red" tilt={-1} at={say('helps nobody', -0.2)}>helps nobody</Strip>
    </>
  );
};

const Pointless: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={430} at={0} tilt={-2} style={lift}><Memo w={500} size={48} colour={P.stone} lines={[{ text: 'look at the' }, { text: 'word "vegan"' }]} /></Put>
      <Strip x={400} y={720} size={54} tone="cream" tilt={1} at={say('no point')}>pointless</Strip>
      <Put x={1520} y={430} at={say('no point', 0.4)} tilt={2} style={lift}><Memo w={500} size={48} colour={P.red} lines={[{ text: 'do the' }, { text: 'catering order' }]} /></Put>
      <Strip x={1520} y={720} size={54} tone="cream" tilt={-1} at={say('no point', 0.7)}>hidden work</Strip>
      <Put x={960} y={430} at={say('The useful steps')} style={lift}><Stairs size={420} /></Put>
      <Strip x={960} y={720} size={62} tone="red" tilt={-1} at={say('somewhere between')}>in between</Strip>
    </>
  );
};

const Checkable: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={440} at={0} tilt={-1} style={lift}><PlanBoard w={620} size={62} lines={[{ text: 'check the wraps', tickAt: say('you get a number', 0.4) }]} rows={3} /></Put>
      <Thread from={[800, 440]} to={[1000, 440]} bend={0} width={16} arrow at={say('If the agent')} />
      <Put x={1250} y={440} at={say('of vegan wraps', -0.6)} tilt={-3} style={lift}><Wrap size={270} /></Put>
      <Put x={1590} y={440} at={say('you get a number')} tilt={4} style={lift}><Tag size={400} text="6 left" /></Put>
      <Strip x={1370} y={820} size={66} tone="red" tilt={-1} at={say('you get a number', 0.3)}>you can check it</Strip>
    </>
  );
};

const Total: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={470} y={450} at={0} tilt={-1} style={lift}><RowCard head="the order" w={560} rows={[{ k: 'mains' }, { k: 'lemonades' }, { k: 'total', v: '€ …', at: say('you get a total'), mark: true }]} /></Put>
      <Thread from={[790, 560]} to={[960, 480]} bend={0.1} tone="cream" width={16} arrow at={say('and your code')} />
      <Put x={1380} y={430} at={say('and your code')} style={lift}><CodeLaptop size={680} /></Put>
      <Put x={1380} y={385} at={say('work that out')} tilt={3} style={lift}><Calculator size={250} text="€ …" /></Put>
      <Mark x={1690} y={250} ok size={170} at={say("it's right", -0.3)} />
      <Strip x={1380} y={850} size={62} tone="cream" tilt={-1} at={say('again to see')}>same total?</Strip>
    </>
  );
};

const Wish: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={400} at={0} tilt={-2} style={lift}><Memo w={700} size={68} lines={[{ text: 'make the' }, { text: 'customer happy' }]} /></Put>
      <Thread from={[880, 400]} to={[1090, 400]} bend={0} width={15} arrow at={say("doesn't end")} />
      <Put x={1390} y={400} at={say("doesn't end", 0.3)}><Missing w={480} h={400} size={60} colour={P.manila}><Question size={190} /></Missing></Put>
      <Strip x={950} y={840} size={86} tone="red" tilt={-1} at={say('only a wish', -0.3)}>only a wish</Strip>
    </>
  );
};

const TooBig: FC = () => {
  const say = useSay();
  const parts = ['menu', 'stock', 'price'];
  return (
    <>
      <Put x={360} y={740} at={0} style={lift}><ModelHead size={330} /></Put>
      <Put x={1230} y={550} at={say('Size matters', 0.3)} style={lift}><div style={{ width: 900, height: 740, background: P.red, borderTop: `34px solid ${P.cream}`, boxSizing: 'border-box' }} /></Put>
      {parts.map((t, i) => <Put key={t} x={1000 + (i % 2) * 440} y={410 + Math.floor(i / 2) * 200} at={say('inside it is hidden', i * 0.2)}><Missing w={360} h={140} size={56}>{t}</Missing></Put>)}
      <Put x={1440} y={610} at={say('can go missing', -0.4)} moveAt={say('can go missing')} to={[590, 330]} tilt={-6} style={lift}><Entry w={340} h={130} size={60}>lemonade</Entry></Put>
      <Strip x={1230} y={800} size={66} tone="cream" tilt={-1} at={say('too big')}>one giant step</Strip>
    </>
  );
};

const TooSmall: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={760} y={570} at={0} style={lift}><Stairs size={1100} steps={22} rise={0.62} /></Put>
      <Put x={1560} y={560} at={say('the list gets', -0.3)} tilt={2} style={lift}><PlanBoard w={380} size={36} lines={['find the menu', 'open the menu', 'read a line', 'read a line', 'read a line', 'close the menu', 'find the stock', 'open the stock', 'read a line'].map((text, i) => ({ text, at: say('the list gets', i * 0.16) }))} /></Put>
      <Strip x={560} y={230} size={64} tone="red" tilt={-1} at={say('too small')}>too many tiny steps</Strip>
    </>
  );
};

const OneGo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={470} y={560} at={0} style={lift}><Stairs size={620} rise={0.85} lit={3} /></Put>
      <Strip x={470} y={210} size={62} tone="cream" tilt={-1} at={say('in one go', -0.2)}>done in one go</Strip>
      <Put x={1270} y={330} at={say('one tool call')} tilt={-1} style={lift}><Entry w={560} h={150} size={74} colour={P.blue}>one tool call</Entry></Put>
      <Put x={1190} y={700} at={say("Friday's stock", 0.2)} tilt={-2} style={lift}><Lemonade size={210} /></Put>
      <Put x={1510} y={690} at={say('of lemonade', -0.2)} tilt={4} style={lift}><Tag size={360} text="60 left" /></Put>
    </>
  );
};

const CallOrHelper: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={420} at={0} style={lift}><ModelHead size={330} /></Put>
      <Put x={690} y={450} at={say('writes the quote', -0.2)} tilt={3} style={lift}><Memo w={300} size={54} lines={[{ text: 'quote' }, { text: '€ …' }]} /></Put>
      <Strip x={520} y={800} size={60} tone="ink" tilt={-1} at={say('one model call')}>one model call</Strip>
      <Put x={1230} y={420} at={say('a bigger task')} style={lift}><ModelHead size={330} colour={P.leaf} /></Put>
      <Put x={1520} y={430} at={say('pricing all')} tilt={-2} style={lift}><Wrap size={180} /></Put>
      <Put x={1690} y={540} at={say('the vegan options')} tilt={6} style={lift}><Tag size={210} text="€ …" /></Put>
      <Strip x={1400} y={800} size={60} tone="red" tilt={1} at={say('to a helper')}>one helper</Strip>
    </>
  );
};

const Known: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={320} at={say('Some steps', 0.1)} moveAt={say('put those', 0.1)} to={[1130, 370]} style={lift}><SpecialsBoard size={300} /></Put>
      <Put x={330} y={760} at={say('the menu and', 0.4)} moveAt={say('put those', 0.3)} to={[1500, 370]} tilt={1} style={lift}><RowCard head="Friday" w={330} colour={P.green} rows={[{ k: 'wraps' }, { k: 'lemonade' }]} /></Put>
      <div style={{ position: 'absolute', inset: 0, zIndex: -1 }}><Put x={1300} y={480} at={0} style={lift}><CodeLaptop size={940} /></Put></div>
      <Strip x={1300} y={920} size={64} tone="red" tilt={-1} at={say('in your code')}>always the same</Strip>
    </>
  );
};

const TurnUp: FC = () => {
  const say = useSay();
  return (
    <>
      {Array.from({ length: 10 }, (_, i) => <Put key={i} x={240 + (i % 5) * 165} y={360 + Math.floor(i / 5) * 280} at={i < 6 ? say('and found six', i * 0.08) : say('ten vegan guests', i * 0.06 - 0.4)} style={i < 6 ? lift : undefined}><Wrap size={130} ghost={i > 5} /></Put>)}
      <Put x={1450} y={500} at={0} tilt={2} style={lift}><PlanBoard w={600} size={52} rows={4} lines={[{ text: 'read the menu', tickAt: -1 }, { text: 'check the stock', tickAt: say('until the agent', 0.6) }, { text: 'draft the quote' }, { text: 'what about 4?', at: say('ten vegan guests', 0.4), mark: true }]} /></Put>
      <Strip x={570} y={860} size={62} tone="red" tilt={-1} at={say('ten vegan guests', 0.2)}>6 wraps for 10</Strip>
    </>
  );
};

const Sticking: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Strip x={480} y={180} size={52} tone="cream" tilt={-1} at={0}>you might think</Strip>
        <Put x={480} y={520} at={6} tilt={-2} style={lift}><PlanBoard w={520} size={50} lines={['read the menu', 'check the stock', 'draft the quote'].map((text, i) => ({ text, tickAt: say('sticks to', i * 0.25) }))} /></Put>
        <Strip x={480} y={880} size={60} tone="cream" tilt={1} at={say('sticks to', 0.4)}>stick to it</Strip>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1430} y={270} at={say('promising ten', -0.2)} tilt={-1}><Bubble size={70}>10 vegan wraps!</Bubble></Put>
        <Put x={1210} y={600} at={say('But a plan')} style={lift}><ModelHead size={300} /></Put>
        {Array.from({ length: 6 }, (_, i) => <Put key={i} x={1470 + (i % 3) * 130} y={510 + Math.floor(i / 3) * 190} at={say('the facts', i * 0.07)} style={lift}><Wrap size={100} /></Put>)}
        <Strip x={1430} y={880} size={60} tone="red" tilt={-1} at={say('a guess')}>an early guess</Strip>
      </Half>
    </>
  );
};

const Replan: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={600} y={500} at={0} tilt={-1} style={lift}><PlanBoard w={820} size={70} rows={4} lines={[{ text: 'read the menu', tickAt: -1 }, { text: 'check the stock', tickAt: -1 }, { text: 'draft the quote', strikeAt: say('the steps that are left') }, { text: 'ask the customer', at: say('replanning', -0.2), mark: true }]} /></Put>
      {(['stock', 'time', 'money'] as const).map((t, i) => <Strip key={t} x={1480} y={330 + i * 170} size={82} tone={i ? 'cream' : 'red'} tilt={i % 2 ? 1 : -1} at={say(['like stock', 'time or', 'or money'][i])}>{`no ${t}`}</Strip>)}
    </>
  );
};

const FailedOrChanged: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={490} y={420} at={0} tilt={-2} style={lift}><Entry w={600} h={190} size={88} colour={P.green}>Error</Entry></Put>
      <Mark x={760} y={330} size={200} at={say('returns an error', 0.3)} />
      <Strip x={490} y={760} size={62} tone="ink" tilt={-1} at={say('a tool returns')}>a tool failed</Strip>
      <Put x={1230} y={440} at={say('or when the')} style={lift}><Guest size={420} /></Put>
      <Put x={1590} y={500} at={say('adds a cake')} style={lift}><Cake size={330} /></Put>
      <Strip x={1400} y={800} size={62} tone="red" tilt={1} at={say('adds a cake', 0.2)}>the order changed</Strip>
    </>
  );
};

const NewStep: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={460} y={350} at={0} tilt={-2} style={lift}><Memo w={680} size={72} colour={P.stone} lines={[{ text: 'draft the quote', strikeAt: say('might turn') }]} /></Put>
      <Thread from={[840, 350]} to={[1050, 350]} bend={0} width={16} arrow at={say('might turn')} />
      <Put x={1430} y={350} at={say('ask the customer', -0.2)} tilt={1.5} style={lift}><Memo w={680} size={60} colour={P.red} lines={[{ text: 'ask the customer', mark: true }]} /></Put>
      {[0, 1, 2, 3].map((i) => <Put key={i} x={280 + i * 210} y={720} at={say('four vegan', i * 0.12)}><Wrap size={150} ghost /></Put>)}
      <Strip x={1400} y={720} size={62} tone="red" tilt={-1} at={say('something to eat', -0.2)}>4 without a wrap</Strip>
    </>
  );
};

const SaySo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={620} y={490} at={0} tilt={-1} style={lift}><RowCard head="instructions" w={700} colour={P.slate} rows={[{ k: 'first', v: 'write a plan' }, { k: 'then', v: 'work through it' }, { k: 'if something runs short', v: 'change the plan', at: say('though', -0.6), mark: true }]} /></Put>
      <Put x={1510} y={470} at={say('If they never')} style={lift}><ModelHead size={380} /></Put>
      <Strip x={1480} y={840} size={50} tone="red" tilt={-1} at={say('just finish')}>else: the old plan</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  const top = [630, 519, 408, 297];
  return (
    <>
      <Put x={860} y={620} at={0} style={lift}><Stairs size={870} rise={0.7} steps={5} /></Put>
      {[0, 1, 2, 3].map((i) => <Mark key={i} x={512 + i * 174} y={top[i] + 90} ok size={105} at={say('each with', i * 0.3)} />)}
      <Put x={1208} y={200} at={say('Into steps', -0.2)} style={lift}><ModelHead size={190} /></Put>
      <Strip x={460} y={250} size={50} tone="ink" tilt={-1} at={say('one call or')}>one call or helper</Strip>
      <Strip x={1560} y={760} size={58} tone="red" tilt={-1} at={say('you can check', -0.2)}>checkable</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1540} y={690} at={6} style={lift}><Stairs size={440} rise={0.8} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: GiantStep, push: true },
  { Scene: Pointless, ground: 'wood' },
  { Scene: Checkable },
  { Scene: Total, ground: 'blueprint' },
  { Scene: Wish, ground: 'dark' },
  { Scene: TooBig },
  { Scene: TooSmall, ground: 'night' },
  { Scene: OneGo, ground: 'wood' },
  { Scene: CallOrHelper, ground: 'map' },
  { Scene: Known, ground: 'blueprint' },
  { Scene: TurnUp },
  { Scene: Sticking },
  { Scene: Replan, ground: 'night' },
  { Scene: FailedOrChanged, ground: 'map' },
  { Scene: NewStep },
  { Scene: SaySo, ground: 'wood' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 12.2',
  title: 'How do you ==break up a big job?==',
  Art: () => <Motif />,
};
