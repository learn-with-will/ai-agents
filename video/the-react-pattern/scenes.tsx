// AI Agents 12.3, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red thought cloud is the motif: the model's reasoning. Blue = action (tool call), green = observation (tool result).
import type { FC } from 'react';
import {
  BrowserWindow, Bubble, CafeSet, CodeLaptop, Coin, Cup, EndCard, Entry, Eye, Globe, Guest, Half, lift, LoopArrow, Magnifier, Mark, Memo, ModelHead, P, Phone, PlanBoard, Put, RowCard,
  ScoreDial, Scone, SpecialsBoard, Staff, Strip, Thought, ThoughtText, Thread, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => (
  <>
    <Put x={1420} y={790} style={lift}><ModelHead size={360} /></Put>
    <Put x={1590} y={310} style={lift}><Thought w={430} h={300}><ThoughtText size={92}>hmm…</ThoughtText></Thought></Put>
  </>
);

const NameYouMeet: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={860} y={530} at={0} style={lift}><BrowserWindow size={1160} url="how to build an agent" /></Put>
      {([['Thought:', 'with thought', P.red], ['Action:', 'action and', P.blue], ['Observation:', 'observation', P.green]] as const).map(([t, p, c], i) => <Put key={t} x={860} y={450 + i * 150} at={say(p)} tilt={i % 2 ? 0.6 : -0.6} style={lift}><Entry w={860} h={118} size={64} colour={c}>{t}</Entry></Put>)}
      <Put x={1580} y={760} at={say('you search for')} style={lift}><Magnifier size={360} /></Put>
    </>
  );
};

const OldAdvice: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={450} at={0} tilt={-2} style={lift}><Memo w={660} size={56} colour={P.stone} lines={[{ text: 'Thought: …' }, { text: 'Action: …' }, { text: 'Observation: …' }]} /></Put>
      <Strip x={480} y={800} size={58} tone="cream" tilt={1} at={say('could call tools', -0.4)}>before tool calls</Strip>
      <Put x={1390} y={460} at={say('But the idea')} style={lift}><LoopArrow size={560} spin={0.3} /></Put>
      <Put x={1390} y={460} at={say('But the idea', 0.2)} style={lift}><ModelHead size={250} /></Put>
      <Strip x={1390} y={860} size={58} tone="red" tilt={-1} at={say('every agent')}>the same idea</Strip>
    </>
  );
};

const Separate: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={390} y={735} at={4} style={lift}><ModelHead size={330} /></Put>
        <Put x={620} y={340} at={say('reason step', -0.2)} style={lift}><Thought w={400} h={270}><ThoughtText size={62}>step by step</ThoughtText></Thought></Put>
        <Strip x={480} y={968} size={50} tone="cream" tilt={-1} at={say('reason step')}>they reason</Strip>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1330} y={735} at={4} style={lift}><ModelHead size={330} colour={P.leaf} /></Put>
        <Put x={1470} y={360} at={say('choose actions', -0.4)} tilt={-2} style={lift}><Entry w={420} h={150} size={76} colour={P.blue}>action</Entry></Put>
        <Strip x={1430} y={968} size={50} tone="ink" tilt={1} at={say('choose actions')}>they act</Strip>
      </Half>
      <Strip x={960} y={130} size={64} tone="red" tilt={-1} at={say('published in')}>until 2022</Strip>
    </>
  );
};

const Together: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={600} at={0} style={lift}><ModelHead size={230} /></Put>
      <Put x={960} y={240} at={say('model thinks', -0.3)} style={lift}><Thought w={460} h={280}><ThoughtText size={72}>think</ThoughtText></Thought></Put>
      <Thread from={[1200, 270]} to={[1480, 640]} bend={0.22} tone="cream" width={16} arrow at={say('then it acts', -0.3)} />
      <Put x={1470} y={740} at={say('then it acts')} tilt={-1} style={lift}><Entry w={460} h={150} size={78} colour={P.blue}>act</Entry></Put>
      <Thread from={[1210, 790]} to={[730, 790]} bend={-0.12} tone="cream" width={16} arrow at={say('it reads the result', -0.2)} />
      <Put x={450} y={740} at={say('it reads the result')} tilt={1} style={lift}><Entry w={500} h={150} size={78} colour={P.green}>result</Entry></Put>
      <Thread from={[430, 640]} to={[710, 270]} bend={0.22} tone="cream" width={16} arrow at={say('the next thought')} />
    </>
  );
};

const CafeOrder: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={400} y={820} at={0} style={lift}><Guest size={380} /></Put>
      <Put x={480} y={510} at={say('two lattes', -0.2)} tilt={-1}><Bubble size={56}>Two lattes and a scone.</Bubble></Put>
      <Put x={1320} y={830} at={say('first thought', -0.3)} style={lift}><ModelHead size={300} /></Put>
      <Put x={1520} y={370} at={say('first thought')} style={lift}><Thought w={520} h={330}><ThoughtText size={60}>check the stock first</ThoughtText></Thought></Put>
      <Put x={1650} y={850} at={say('its action')} tilt={-2} style={lift}><Entry w={350} h={120} size={44} colour={P.blue}>stock: scone</Entry></Put>
    </>
  );
};

const SoldOut: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={300} at={say('The program', 0.1)} tilt={-1} style={lift}><Entry w={560} h={150} size={72} colour={P.green}>0 scones left</Entry></Put>
      <Put x={420} y={590} at={say('none left', -0.2)} style={lift}><Scone size={380} gone /></Put>
      <Strip x={420} y={830} size={56} tone="ink" tilt={-1} at={say('the observation')}>observation</Strip>
      <Thread from={[740, 420]} to={[960, 420]} bend={0.1} width={16} arrow at={say('it leads to')} />
      <Put x={1360} y={380} at={say('a new thought', -0.2)} style={lift}><Thought w={740} h={430}><ThoughtText size={54}>order the lattes, offer something else</ThoughtText></Thought></Put>
      <Put x={1400} y={820} at={say('order the lattes')} style={lift}><Cup size={220} /></Put>
      <Put x={1670} y={820} at={say('order the lattes', 0.2)} style={lift}><Cup size={220} colour={P.brown} /></Put>
    </>
  );
};

const Found: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={470} at={0} tilt={-2} style={lift}><Memo w={560} size={54} lines={[{ text: 'a fact' }, { text: 'made up', strikeAt: say('fewer made-up') }, { text: 'a fact' }]} /></Put>
      <Put x={640} y={560} at={say('looking things up')} style={lift}><Magnifier size={360} colour={P.steel} /></Put>
      <Strip x={500} y={850} size={58} tone="red" tilt={-1} at={say('fewer made-up')}>fewer made-up facts</Strip>
      <Put x={1410} y={480} at={say('Those were')} tilt={3} style={lift}><RowCard head="2022" w={500} colour={P.slate} rows={[{ k: 'the models of then' }, { k: "today's numbers", v: 'not the same', at: say("don't expect"), mark: true }]} /></Put>
    </>
  );
};

const Fragile: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={330} at={0} tilt={-1} style={lift}><Memo w={760} size={62} colour={P.blue} lines={[{ text: 'Act: check stock' }]} /></Put>
      <Mark x={1010} y={330} ok size={150} at={say('plain text')} />
      <Put x={520} y={640} at={say('worded one', -0.2)} tilt={1} style={lift}><Memo w={760} size={62} colour={P.blue} lines={[{ text: 'I will check stock', mark: true }]} /></Put>
      <Put x={1480} y={480} at={say('plain text', 0.2)} style={lift}><CodeLaptop size={520} /></Put>
      <Mark x={1010} y={640} size={150} at={say("couldn't run")} />
      <Strip x={1480} y={810} size={60} tone="red" tilt={-1} at={say("couldn't run")}>can't read this</Strip>
    </>
  );
};

const ActionToday: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={320} y={470} at={0} style={lift}><ModelHead size={350} /></Put>
      <Put x={880} y={460} at={say('An action')} tilt={-1} style={lift}><RowCard head="tool call" w={560} colour={P.blue} rows={[{ k: 'name', v: 'check stock', at: say('arrives as data', -0.2) }, { k: 'inputs', v: 'scone', at: say('arrives as data', 0.2) }]} /></Put>
      <Thread from={[1180, 460]} to={[1290, 460]} bend={0} tone="cream" width={15} arrow at={say('so there')} />
      <Put x={1560} y={460} at={say('so there')} style={lift}><CodeLaptop size={480} /></Put>
      <Mark x={1560} y={410} ok size={190} at={say('text to cut', -0.2)} />
      <Strip x={880} y={860} size={62} tone="red" tilt={-1} at={say('is a tool call')}>action = tool call</Strip>
    </>
  );
};

const PlacesToday: FC = () => {
  const say = useSay();
  const rows = [['Action', P.blue, 'tool call', 0], ['Observation', P.green, 'tool result', say('is a tool result', -0.2)], ['Thought', P.red, 'reasoning', say('own reasoning', -0.2)]] as const;
  return (
    <>
      {rows.map(([old, c, now, at], i) => (
        <div key={old}>
          <Put x={450} y={270 + i * 210} at={i === 2 ? say('And the thought') : 0} tilt={i % 2 ? 1 : -1} style={lift}><Memo w={580} size={60} colour={P.stone} lines={[{ text: `${old}: …` }]} /></Put>
          <Thread from={[770, 270 + i * 210]} to={[950, 270 + i * 210]} bend={0} width={15} arrow at={at} />
          <Put x={1290} y={270 + i * 210} at={at + 4} style={lift}><Entry w={620} h={140} size={72} colour={c}>{now}</Entry></Put>
        </div>
      ))}
      <Strip x={1290} y={880} size={58} tone="ink" tilt={-1} at={say('by themselves', -0.3)}>without being asked</Strip>
    </>
  );
};

const Asking: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Strip x={480} y={190} size={52} tone="cream" tilt={-1} at={0}>you might think</Strip>
        <Put x={480} y={500} at={say('you still have')} tilt={-2} style={lift}><Memo w={620} size={58} lines={[{ text: 'Always write a' }, { text: '"Thought:" line.', mark: true }]} /></Put>
      </Half>
      <Half side="right" kind="paper">
        {[0, 1, 2].map((i) => <Put key={i} x={1110 + i * 110} y={330} at={say('cost tokens', i * 0.15 - 0.2)} style={lift}><Coin size={150} /></Put>)}
        <Strip x={1220} y={500} size={50} tone="ink" tilt={-1} at={say('cost tokens')}>costs tokens</Strip>
        <Put x={1640} y={510} at={say('the customer')} tilt={3} style={lift}><Phone size={290} blank><div /></Phone></Put>
        <Put x={1640} y={480} at={say('seeing them', -0.4)} style={lift}><Thought w={200} h={140}><ThoughtText size={36}>hmm…</ThoughtText></Thought></Put>
        <Strip x={1440} y={900} size={50} tone="red" tilt={-1} at={say('seeing them', -0.2)}>the customer sees it</Strip>
      </Half>
    </>
  );
};

const Effort: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={450} at={0} style={lift}><ScoreDial size={560} hideScore score={70} /></Put>
      <Strip x={480} y={780} size={62} tone="red" tilt={-1} at={say('reasoning effort')}>reasoning effort</Strip>
      <Put x={1160} y={560} at={say('a small model')} style={lift}><ModelHead size={240} colour={P.leaf} /></Put>
      <Put x={1560} y={470} at={say('a short plan', -0.2)} tilt={2} style={lift}><PlanBoard w={430} size={46} lines={[{ text: 'check stock' }, { text: 'order' }]} rows={3} /></Put>
      <Strip x={1390} y={780} size={54} tone="cream" tilt={1} at={say('before it acts')}>small model: plan first</Strip>
    </>
  );
};

const LookFirst: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={390} y={450} at={0} tilt={-1} style={lift}><Entry w={520} h={170} size={82} colour={P.green}>result</Entry></Put>
      <Put x={960} y={450} at={say('Each result')} style={lift}><Eye size={420} /></Put>
      <Thread from={[1190, 450]} to={[1310, 450]} bend={0} width={16} arrow at={say('the next step')} />
      <Put x={1560} y={450} at={say('the next step')} tilt={1} style={lift}><Entry w={460} h={170} size={76} colour={P.blue}>next step</Entry></Put>
      <Strip x={960} y={800} size={66} tone="red" tilt={-1} at={say('why it matters')}>look before you decide</Strip>
    </>
  );
};

const LookUp: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={450} at={say('Looking facts', 0.1)} style={lift}><Globe size={400} /></Put>
      <Put x={640} y={530} at={say('searched')} style={lift}><Magnifier size={330} /></Put>
      <Strip x={480} y={850} size={60} tone="cream" tilt={-1} at={say('searched')}>Wikipedia, 2022</Strip>
      <Put x={1210} y={520} at={say('assistant', -0.3)} style={lift}><ModelHead size={320} /></Put>
      <Put x={1580} y={470} at={say('prices from', -0.2)} style={lift}><SpecialsBoard size={380} /></Put>
      <Strip x={1410} y={850} size={60} tone="red" tilt={1} at={say('prices from')}>prices: the menu</Strip>
    </>
  );
};

const TrackPlan: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={420} at={0} style={lift}><Thought w={620} h={400}><ThoughtText size={56}>stock… then order… then…</ThoughtText></Thought></Put>
      <Strip x={450} y={800} size={56} tone="ink" tilt={-1} at={say('used thoughts')}>the paper: thoughts</Strip>
      <Thread from={[800, 420]} to={[920, 420]} bend={0} width={15} arrow at={say('while the café')} />
      <Put x={1190} y={430} at={say('a plan tool', -0.2)} tilt={1} style={lift}><PlanBoard w={460} size={48} lines={[{ text: 'check stock', tickAt: -1 }, { text: 'order' }, { text: 'answer' }]} /></Put>
      <Put x={1630} y={500} at={say('people can see')} style={lift}><Staff size={340} /></Put>
      <Strip x={1330} y={800} size={56} tone="red" tilt={1} at={say('people can see')}>the café: a plan tool</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={770} at={0} style={lift}><ModelHead size={350} /></Put>
      <Put x={660} y={270} at={say('Many do it', -0.1)} style={lift}><Thought w={470} h={320}><ThoughtText size={76}>think</ThoughtText></Thought></Put>
      <Put x={1420} y={270} at={say('after each action')} tilt={-1} style={lift}><Entry w={500} h={150} size={78} colour={P.blue}>act</Entry></Put>
      <Thread from={[1420, 360]} to={[1420, 480]} bend={0} tone="cream" width={16} arrow at={say('they look at')} />
      <Put x={1420} y={575} at={say('they look at', 0.1)} tilt={1} style={lift}><Entry w={500} h={150} size={78} colour={P.green}>look</Entry></Put>
      <Thread from={[1150, 590]} to={[830, 420]} bend={-0.15} width={16} arrow at={say('before they')} />
      <Strip x={1330} y={830} size={64} tone="red" tilt={-1} at={say('before they')}>then think again</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1540} y={690} at={6} style={lift}><Thought w={400} h={270}><ThoughtText size={80}>hmm…</ThoughtText></Thought></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: NameYouMeet, ground: 'map' },
  { Scene: OldAdvice, ground: 'wood' },
  { Scene: Separate },
  { Scene: Together, ground: 'night' },
  { Scene: CafeOrder, push: true },
  { Scene: SoldOut },
  { Scene: Found, ground: 'dark' },
  { Scene: Fragile, ground: 'wood' },
  { Scene: ActionToday, ground: 'blueprint' },
  { Scene: PlacesToday },
  { Scene: Asking },
  { Scene: Effort, ground: 'night' },
  { Scene: LookFirst, ground: 'map' },
  { Scene: LookUp, ground: 'wood' },
  { Scene: TrackPlan },
  { Scene: Answer, ground: 'dark' },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 12.3',
  title: 'Does an agent ==think before it acts?==',
  Art: () => <Motif />,
};
