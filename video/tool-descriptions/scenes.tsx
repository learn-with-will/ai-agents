// AI Agents 6.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red tool label is the motif: all the model gets to read about a tool. It fills up as the lesson goes on.
import type { FC } from 'react';
import {
  Bubble, CafeSet, Clipboard, CodeLaptop, Croissant, CroissantTray, EndCard, Envelope, FileSheet, Guest, Half, lift, Magnifier, Mark, ModelHead,
  Note, P, Put, Question, RowCard, Scatter, Scone, SearchBox, Slip, Staff, StepCard, Strike, Strip, Thread, ToolLabel, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const FULL = [{ text: 'what it does' }, { text: 'when to use it' }, { text: 'the inputs' }, { text: 'its limits' }];
const Tied: FC = () => (
  <>
    <Put x={1720} y={650} tilt={14} style={lift}><Wrench size={180} /></Put>
    <Put x={1470} y={570} tilt={-4} style={lift}><ToolLabel w={400} /></Put>
  </>
);

const Fifty: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1330} y={800} at={0} style={lift}><Guest size={400} /></Put>
      <Put x={1430} y={420} at={say('for fifty', -0.4)} tilt={1}><Bubble size={64}>Fifty croissants.</Bubble></Put>
      <Put x={480} y={840} at={say('the model looked', -0.2)} style={lift}><SearchBox w={740} size={76} text="croissants" typeAt={say('looked up')} /></Put>
    </>
  );
};

const NoMatch: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={440} at={0} tilt={-2} style={lift}><StepCard name="croissant" w={440} h={480} size={60} colour={P.red}><Croissant size={300} /></StepCard></Put>
      <Note x={420} y={790} size={52} at={say('only knows')}>on the menu</Note>
      <Put x={1190} y={270} at={5} style={lift}><SearchBox w={760} size={76} text="croissants" /></Put>
      <Mark x={1690} y={270} size={150} at={say('nothing matched')} />
      <Put x={1020} y={780} at={say('the customer was', -0.3)} style={lift}><ModelHead size={290} /></Put>
      <Put x={1470} y={620} at={say('the customer was')} tilt={1}><Bubble size={56} w={540}>We don't sell croissants.</Bubble></Put>
    </>
  );
};

const Unseen: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={460} at={0} style={lift}><CodeLaptop size={620} /></Put>
      <Strip x={450} y={810} size={62} tone="cream" tilt={-1} at={say('what it was')}>your code</Strip>
      <Put x={1480} y={470} at={say('The trouble')} style={lift}><ModelHead size={360} /></Put>
      <Thread from={[1240, 470]} to={[850, 470]} bend={0} tone="cream" dashed width={12} at={say('never sees', -0.4)} />
      <Mark x={1045} y={470} size={190} at={say('never sees')} />
      <Strip x={1480} y={810} size={62} tone="red" tilt={1} at={say('never sees')}>can't see it</Strip>
    </>
  );
};

const Sees: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={580} y={500} at={0} tilt={-2} style={lift}><ToolLabel w={680} rows={3} lines={[{ text: 'a name', at: say('a name') }, { text: 'a description', at: say('a description') }, { text: 'the inputs', at: say('the inputs') }]} /></Put>
      <Put x={1430} y={600} at={3} style={lift}><ModelHead size={380} /></Put>
      <Put x={1690} y={300} at={say('leave something')}><Question size={150} /></Put>
      <Strip x={1430} y={900} size={64} tone="red" tilt={-1} at={say('it has to guess')}>it has to guess</Strip>
    </>
  );
};

const Colleague: FC = () => {
  const say = useSay();
  const names: [string, number][] = [['OpenAI', 200], ['Google', 450], ['Anthropic', 700]];
  return (
    <>
      <Put x={1440} y={490} at={0} style={lift}><Staff size={480} /></Put>
      {names.map(([n, y], i) => <Slip key={n} x={400} y={y} size={84} tilt={i % 2 ? 1.5 : -1.5} at={say(n)}>{n}</Slip>)}
      {names.map(([n, y], i) => <Thread key={n} from={[690, y]} to={[1130, 400 + i * 60]} bend={0} width={9} arrow at={say('to describe the tool') + i * 4} />)}
      <Strip x={1440} y={880} size={66} tone="red" tilt={-1} at={say('someone new')}>new on the team</Strip>
    </>
  );
};

const WhatItDoes: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={660} at={0} style={lift}><Staff size={520} /></Put>
      <Strip x={960} y={980} size={54} tone="ink" tilt={-1} at={say('their first day')}>first day</Strip>
      <Put x={480} y={280} at={say('what the tool')} tilt={-2}><Bubble size={66} side="right">What does it do?</Bubble></Put>
      <Put x={1440} y={280} at={say('what they get')} tilt={2}><Bubble size={66}>What do I get back?</Bubble></Put>
    </>
  );
};

const WhenHow: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={390} y={420} at={0} tilt={-1.5} style={lift}><StepCard name="use it" w={460} h={470} size={64} colour={P.green}><Wrench size={125} colour={P.red} /></StepCard></Put>
      <Mark x={590} y={640} ok size={170} at={say('when to use it')} />
      <Put x={960} y={420} at={say('when to leave')} tilt={1} style={lift}><StepCard name="leave it" w={460} h={470} size={64} colour={P.red}><Wrench size={125} ghost /></StepCard></Put>
      <Mark x={1160} y={640} size={150} at={say('leave it alone')} />
      <Put x={1530} y={420} at={say('what to type')} tilt={-1} style={lift}><StepCard name="type this" w={460} h={470} size={64}><SearchBox w={390} size={56} text="latte" typeAt={say('with an example', -0.2)} /></StepCard></Put>
      <Strip x={1530} y={790} size={58} tone="red" tilt={-1} at={say('with an example')}>an example</Strip>
    </>
  );
};

const Cannot: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={510} at={0} tilt={-2} style={lift}><StepCard name="menu search" w={560} h={600} size={64}><Clipboard size={290} colour={P.slate} /></StepCard></Put>
      <Thread from={[790, 500]} to={[1050, 500]} bend={0} width={12} arrow at={say('so its description')} />
      <Put x={1410} y={480} at={3} tilt={2} style={lift}><ToolLabel w={620} lines={[{ text: 'what it does' }, { text: 'when to use it' }, { text: 'the inputs' }, { text: 'no allergens', at: say('so its description'), mark: true }]} /></Put>
    </>
  );
};

const Nuts: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={640} at={0} style={lift}><ModelHead size={380} /></Put>
      <Put x={560} y={240} at={say('may well search', -0.3)} style={lift}><SearchBox w={640} size={80} text="nuts" typeAt={say('may well search', 0.3)} /></Put>
      <Put x={1430} y={330} at={say('for nuts', 0.4)} tilt={2} style={lift}><StepCard name="nothing found" w={540} h={420} size={56}><Clipboard size={200} colour={P.slate} /></StepCard></Put>
      <Put x={960} y={690} at={say('read something')} tilt={-1}><Bubble size={70}>So it's nut-free?</Bubble></Put>
      <Strip x={1410} y={890} size={56} tone="red" tilt={-1} at={say('whatever comes')}>it doesn't know that</Strip>
    </>
  );
};

const Pair: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={490} at={say('how many tools', -0.6)} tilt={-2} style={lift}><StepCard name="menu" w={500} h={520} size={70} colour={P.red}><Clipboard size={250} colour={P.slate} /></StepCard></Put>
      <Put x={1420} y={490} at={say('how many tools', -0.2)} tilt={2} style={lift}><StepCard name="stock" w={500} h={520} size={70} colour={P.red}><Scone size={350} /></StepCard></Put>
      <Thread from={[775, 490]} to={[1140, 490]} bend={0.15} tone="cream" width={13} arrow at={say('and then checked')} />
      <Strip x={960} y={890} size={68} tone="red" tilt={-1} at={say('checked the stock')}>always together</Strip>
      <Strip x={960} y={120} size={54} tone="cream" at={0}>your tools</Strip>
    </>
  );
};

const OneTool: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={250} at={0} tilt={-1}><Slip x={0} y={0} size={84}>one tool</Slip></Put>
      <Put x={450} y={540} at={say('You give it', -0.3)} style={lift}><SearchBox w={600} size={84} text="crois" typeAt={say('part of a name', -0.2)} /></Put>
      <Strip x={450} y={730} size={54} tone="cream" tilt={-1} at={say('part of a name')}>part of a name</Strip>
      <Thread from={[790, 540]} to={[1080, 540]} bend={0} tone="cream" width={13} arrow at={say('you get back')} />
      <Put x={1430} y={520} at={say('you get back', 0.2)} tilt={1.5} style={lift}><RowCard head="croissant" w={600} rows={[{ k: 'price', v: '€2.60', at: say('with their prices') }, { k: 'stock', v: '12 left', at: say('and stock') }]} /></Put>
    </>
  );
};

const ShortList: FC = () => {
  const say = useSay();
  const crowd = say('a long list', -0.2);
  return (
    <>
      <Put x={600} y={560} at={0} outAt={crowd} style={lift}><Envelope size={560} /></Put>
      {[0, 1, 2].map((i) => <Put key={i} x={480 + i * 120} y={330} at={say('every definition') + i * 5} outAt={crowd} tilt={-10 + i * 10} style={lift}><Wrench size={95} colour={i === 1 ? P.red : P.steel} /></Put>)}
      <Strip x={1370} y={560} size={62} tone="ink" tilt={-1} at={say('with every request')} outAt={crowd}>sent every time</Strip>
      <Scatter count={40} at={crowd + 4} over={24} seed="tools" size={[46, 62]} gap={1.7} keepOut={[[560, 760, 800, 200], [1690, 0, 230, 160]]} render={(i, s) => <Wrench size={s} colour={i === 17 ? P.red : P.steel} />} />
      <Strip x={960} y={860} size={72} tone="red" tilt={-1} at={say('to pick the right')}>which one?</Strip>
    </>
  );
};

const Example: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={580} y={480} at={0} tilt={-1.5} style={lift}>
        <RowCard head="query" mono w={820} colour={P.slate} rows={[{ k: 'what it is', v: 'Part of an item name', at: say('its description') }, { k: 'example', v: "'latte' or 'crois'", at: say('gives an example'), mark: true }]} />
      </Put>
      <Put x={1450} y={450} at={say('of croissant', -0.5)} style={lift}><Croissant size={460} /></Put>
      <Strip x={1450} y={720} size={60} tone="red" tilt={1} at={say('the first few')}>first few letters</Strip>
    </>
  );
};

const Again: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={220} at={0} tilt={-1}><Bubble size={62}>Fifty croissants.</Bubble></Put>
      <Put x={420} y={510} at={say('the model searches', -0.2)} style={lift}><SearchBox w={600} size={84} text="crois" typeAt={say('searches for')} /></Put>
      <Thread from={[745, 510]} to={[960, 420]} bend={0.1} width={13} arrow at={say('finds the croissant', -0.2)} />
      <Put x={1370} y={360} at={say('finds the croissant')} style={lift}><CroissantTray w={780} /></Put>
      <Strip x={1370} y={580} size={62} tone="red" tilt={-1} at={say('twelve are left')}>12 left</Strip>
      <Put x={840} y={830} at={8} style={lift}><ModelHead size={240} /></Put>
      <Put x={1330} y={800} at={say('can tell', 0.4)} tilt={1}><Bubble size={60}>Would you like all 12?</Bubble></Put>
    </>
  );
};

const OneLine: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={430} at={0} tilt={-2} style={lift}><ToolLabel w={560} colour={P.steel} lines={[{ text: 'how many left', at: say('how many are') }]} /></Put>
        <Strip x={480} y={920} size={58} tone="cream" tilt={-1} at={say('one short line')}>one line will do?</Strip>
        <Strike x={480} y={920} w={740} tilt={-2} at={say('But saying')} />
      </Half>
      <Half side="right" kind="paper">
        <Put x={1440} y={430} at={say('only tells it')} tilt={2} style={lift}><ToolLabel w={560} lines={[{ text: 'what it does', at: say('what the tool does') }, { text: 'when?', at: say('and nothing about') }, { text: 'type what?', at: say('and nothing about', 0.35) }, { text: 'its limits?', at: say('and nothing about', 0.7) }]} /></Put>
        <Strip x={1440} y={920} size={58} tone="red" tilt={1} at={say('and nothing about')}>still open</Strip>
      </Half>
    </>
  );
};

const Watch: FC = () => {
  const say = useSay();
  const row = (w: number) => <div style={{ width: `${w}%`, height: 20, marginBottom: 34, background: '#8f8a7a' }} />;
  return (
    <>
      <Put x={420} y={420} at={0} tilt={-2} style={lift}><FileSheet w={440} name="script" colour={P.slate}><div style={{ padding: 44 }}>{row(80)}{row(35)}{row(92)}{row(28)}</div></FileSheet></Put>
      <Strip x={420} y={900} size={60} tone="cream" tilt={-1} at={say('too short')}>too short</Strip>
      <Put x={1230} y={470} at={say('To find out')} style={lift}><ModelHead size={360} /></Put>
      <Put x={1580} y={500} at={say('To find out', 0.3)} tilt={16} style={lift}><Wrench size={130} colour={P.red} /></Put>
      <Strip x={1370} y={900} size={64} tone="red" tilt={1} at={say('you have to watch')}>watch it work</Strip>
      <Put x={1290} y={480} at={say('you have to watch')} style={lift}><Magnifier size={620} colour={P.manila} /></Put>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={540} at={0} style={lift}><ModelHead size={350} /></Put>
      <Put x={900} y={470} at={-1} tilt={-2} style={lift}><ToolLabel w={560} rows={3} lines={[{ text: 'name', at: say('the name') }, { text: 'description', at: say('the description') }, { text: 'inputs', at: say('the inputs') }]} /></Put>
      <Put x={1570} y={500} at={say('so write them')} style={lift}><Staff size={400} /></Put>
      <Strip x={1540} y={820} size={54} tone="red" tilt={1} at={say("someone who's new")}>for someone new</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={600} at={6} tilt={4} style={lift}><ToolLabel w={400} lines={FULL} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Tied },
  { Scene: Fifty, push: true },
  { Scene: NoMatch },
  { Scene: Unseen, ground: 'wood' },
  { Scene: Sees, ground: 'night' },
  { Scene: Colleague },
  { Scene: WhatItDoes, ground: 'map' },
  { Scene: WhenHow },
  { Scene: Cannot, ground: 'dark' },
  { Scene: Nuts },
  { Scene: Pair, ground: 'wood' },
  { Scene: OneTool, ground: 'blueprint', still: 7.9 },
  { Scene: ShortList },
  { Scene: Example, ground: 'map' },
  { Scene: Again, still: 10.6 },
  { Scene: OneLine },
  { Scene: Watch, ground: 'night' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 6.1',
  title: 'What does a model know ==about your tools?==',
  Art: () => <Tied />,
};
