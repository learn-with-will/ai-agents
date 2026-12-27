// AI Agents 14.3, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red baton is the motif: work passed from one agent to the next. Blue head = in charge, red heads = helpers, green head = the complaints agent.
import type { FC } from 'react';
import {
  AppWindow, Bars, Baton, Bubble, CafeSet, Carry, ChunkCard, CookieCutter, Database, EndCard, Entry, FileSheet, Guest, Helper, lift, Mark, Memo, Missing, ModelHead, Notebook, NoteFolder, OpenCase, P, Plug,
  Put, Question, RowCard, Slip, Strip, Tag, Thread, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => (
  <>
    <Put x={1330} y={690} style={lift}><ModelHead size={270} /></Put>
    <Put x={1670} y={690} style={lift}><Helper size={270} /></Put>
    <Put x={1500} y={430} tilt={-12} style={lift}><Baton size={440} /></Put>
  </>
);

const FewLines: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1].map((i) => <Put key={i} x={390} y={300 + i * 330} at={i * 6} tilt={i ? 1.5 : -2}><Memo w={500} size={48} colour={P.red} lines={[{ text: i ? 'latte: 40' : 'scone: 0' }, { text: i ? 'flat white: 40' : 'croissant: 12' }]} /></Put>)}
      <Strip x={390} y={880} size={52} tone="cream" tilt={-1} at={say('a few lines', -0.1)}>a few lines</Strip>
      {[0, 1, 2, 3].map((i) => <Put key={i} x={860 + i * 34} y={400 + i * 42} at={say('a dozen recipes', i * 0.15 - 0.2)} tilt={i - 2}><ChunkCard title="Recipe" w={340} rules={3} /></Put>)}
      {[0, 1, 2].map((i) => <Put key={i} x={1330 + i * 34} y={400 + i * 50} at={say('the stock of', i * 0.15)} tilt={2 - i}><ChunkCard title="Stock" w={320} colour={P.green} rules={4} /></Put>)}
      {[0, 1, 2].map((i) => <Put key={i} x={940 + i * 300} y={860} at={say('three supplier', i * 0.25)} tilt={[-3, 2, -2][i]} style={lift}><Tag size={250} text="quote" /></Put>)}
    </>
  );
};

const Shrinking: FC = () => {
  const say = useSay();
  const x = [370, 960, 1530];
  return (
    <>
      <Put x={x[0]} y={440} at={0} tilt={-1.5}><Memo w={480} size={48} colour={P.green} lines={[{ text: 'wrap: 10' }, { text: '10 vegan!', mark: true }, { text: 'lemonade: 40' }, { text: 'sandwich: 30' }, { text: 'croissant: 12' }]} /></Put>
      <Thread from={[625, 440]} to={[735, 440]} bend={0} width={15} arrow at={say('its conversation', -0.3)} />
      <Put x={x[1]} y={440} at={say('its conversation', -0.1)} tilt={1}><Memo w={420} size={48} colour={P.green} lines={[{ text: 'wraps' }, { text: 'lemonade' }, { text: 'sandwiches' }]} /></Put>
      <Thread from={[1185, 440]} to={[1305, 440]} bend={0} width={15} arrow at={say('get lost')} />
      <Put x={x[2]} y={440} at={say('get lost', 0.2)} tilt={-1}><Memo w={420} size={48} colour={P.green} lines={[{ text: 'food, drinks' }]} /></Put>
      <Strip x={x[2]} y={760} size={60} tone="red" tilt={-1} at={say('sums them up', -0.3)}>details lost</Strip>
    </>
  );
};

const ReturnIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={460} at={0} style={lift}><Helper size={380} /></Put>
      <Put x={1520} y={460} at={5} style={lift}><ModelHead size={380} /></Put>
      <Thread from={[640, 470]} to={[1270, 470]} width={15} arrow at={say('comes back')} />
      <Carry from={[700, 400]} to={[1080, 370]} at={say('comes back', 0.2)} dur={26} keep><Entry w={330} h={120} size={56} colour={P.green}>12 left</Entry></Carry>
      <Strip x={1520} y={850} size={62} tone="ink" tilt={1} at={say('stays in charge', -0.2)}>in charge</Strip>
      <Strip x={620} y={850} size={66} tone="red" tilt={-1} at={say('The first way', 0.2)}>1. return it</Strip>
    </>
  );
};

const InFull: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={470} at={0} style={lift}><ModelHead size={390} /></Put>
      <Put x={960} y={540} at={say('but the lead', -0.4)} style={lift}>
        <OpenCase w={560} h={720}><Bars up w={460} h={80} size={46} items={[{ text: 'request', colour: P.marker }, { text: 'report', colour: P.red, at: say('reads every') }, { text: 'report', colour: P.red, at: say('reads every', 0.4) }, { text: 'long report', h: 340, colour: P.slate, at: say('in full') }]} /></OpenCase>
      </Put>
      <Strip x={1580} y={410} size={62} tone="ink" tilt={1} at={say('in full', 0.2)}>read in full</Strip>
      <Strip x={1580} y={640} size={62} tone="red" tilt={-1} at={say('have to be short', -0.1)}>keep it short</Strip>
    </>
  );
};

const Angry: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1500} y={800} at={0} style={lift}><Guest size={420} colour="#5a2a2c" /></Put>
      <Put x={1480} y={430} at={say('an angry customer', -0.2)} tilt={-1}><Bubble size={58} side="right">This is all wrong!</Bubble></Put>
      <Put x={420} y={660} at={say('The order assistant', -0.1)} style={lift}><ModelHead size={330} /></Put>
      <Mark x={420} y={930} size={150} at={say("isn't made")} />
      <Put x={900} y={660} at={say('to an agent', -0.1)} style={lift}><ModelHead size={330} colour={P.green} /></Put>
      <Thread from={[610, 700]} to={[715, 700]} bend={0} width={16} arrow at={say('hands the', 0.1)} />
    </>
  );
};

const Handoff: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={560} at={0} style={lift}><Guest size={360} /></Put>
      <Put x={1020} y={330} at={0} style={lift} dimAt={say('a different agent')}><ModelHead size={290} /></Put>
      <Put x={1020} y={790} at={5} style={lift}><ModelHead size={290} colour={P.green} /></Put>
      <Carry from={[1330, 380]} to={[1310, 670]} at={say('a handoff', -0.1)} dur={40} bend={-0.15} keep><div style={{ transform: 'rotate(-14deg)' }}><Baton size={330} /></div></Carry>
      <Thread from={[540, 520]} to={[830, 770]} bend={0.12} tone="cream" width={14} arrow at={say('keeps writing')} />
      <Thread from={[840, 850]} to={[540, 660]} bend={0.12} width={14} arrow at={say('agent answers')} />
      <Strip x={1500} y={240} size={66} tone="red" tilt={1} at={say('the second way', -0.1)}>2. hand over</Strip>
      <Put x={1650} y={760} at={say('its own instructions')} tilt={-3}><Memo w={320} size={42} colour={P.green} lines={[{ text: 'You handle' }, { text: 'complaints' }]} /></Put>
      <Put x={1650} y={930} at={say('and tools', -0.1)} tilt={80} style={lift}><Wrench size={60} /></Put>
    </>
  );
};

const GoesAlong: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={440} at={0} tilt={-2} style={lift}><Notebook size={380} label="All of it" /></Put>
      <Strip x={520} y={800} size={56} tone="cream" tilt={-1} at={say('Everything means')}>everything</Strip>
      <Strip x={520} y={910} size={52} tone="red" tilt={1} at={say('old tool results')}>old results too</Strip>
      <Put x={1390} y={470} at={say('and a summary', -0.1)} tilt={3}><Memo w={520} size={62} lines={[{ text: 'Not happy.' }]} /></Put>
      <Strip x={1390} y={800} size={56} tone="cream" tilt={1} at={say('and a summary', 0.2)}>a summary</Strip>
      <Strip x={1390} y={910} size={52} tone="red" tilt={-1} at={say('lose details', -0.2)}>details lost</Strip>
    </>
  );
};

const Middle: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={600} y={300} at={0} tilt={-1}><Bubble size={52}>This is all wrong!</Bubble></Put>
      <Put x={680} y={510} at={say("customer's own", 0.2)} tilt={1}><Bubble size={52}>I want to complain.</Bubble></Put>
      <Put x={600} y={780} at={say('a short note', -0.1)} tilt={-2}><Memo w={560} size={50} colour={P.red} lines={[{ text: 'Note: a complaint,' }, { text: 'not an order' }]} /></Put>
      <Thread from={[1010, 560]} to={[1240, 560]} bend={0.08} width={16} arrow at={say('so nobody', -0.3)} />
      <Put x={1480} y={540} at={say('so nobody', -0.2)} style={lift}><ModelHead size={390} colour={P.green} /></Put>
      <Mark x={1710} y={320} ok size={180} at={say('repeat everything', -0.1)} />
    </>
  );
};

const Shared: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={820} y={500} at={say('keeping data', -0.4)} style={lift}><FileSheet w={270} name="file" colour={P.red} /></Put>
      <Put x={1140} y={500} at={say('a database', -0.2)} style={lift}><Database size={270} /></Put>
      {([[330, 300, 1, 520, 400, 660, 460], [330, 780, 0, 520, 720, 660, 580], [1610, 540, 1, 1450, 520, 1320, 510]] as const).map(([x, y, red, x1, y1, x2, y2], i) => (
        <div key={i}>
          <Put x={x} y={y} at={i * 5} style={lift}>{red ? <Helper size={270} /> : <ModelHead size={270} />}</Put>
          <Thread from={[x1, y1]} to={[x2, y2]} bend={0} tone="cream" width={13} arrow at={say('several agents', i * 0.2)} />
        </div>
      ))}
      <Strip x={970} y={880} size={66} tone="red" tilt={-1} at={say('shared state', -0.1)}>3. share it</Strip>
    </>
  );
};

const Twelve: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={450} at={0} style={lift}><Helper size={340} /></Put>
      <Thread from={[530, 560]} to={[690, 620]} bend={0} width={14} arrow at={say('can save')} />
      <Put x={950} y={630} at={say('can save', -0.2)} style={lift}><NoteFolder size={470} label="12 recipes" /></Put>
      <Put x={1590} y={450} at={say('and tell', -0.2)} style={lift}><ModelHead size={340} /></Put>
      <Thread from={[530, 330]} to={[1390, 330]} bend={0.12} width={12} arrow at={say('tell the lead')} />
      <Put x={960} y={240} at={say('where they are', -0.2)} tilt={-1.5}><Memo w={670} size={46} lines={[{ text: "They're in the folder." }]} /></Put>
      <Thread from={[1440, 620]} to={[1210, 690]} bend={0} width={14} arrow at={say('can open')} />
      <Strip x={1590} y={850} size={50} tone="cream" tilt={1} at={say('needs a detail')}>open if needed</Strip>
    </>
  );
};

const OneOwner: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={430} at={0} style={lift}><FileSheet w={420} name="stock" colour={P.slate}><div style={{ padding: '26px 30px', fontFamily: '"Special Elite"', fontSize: 62, color: P.ink, lineHeight: 1.5 }}>latte: 40<br />scone: 0</div></FileSheet></Put>
      <Put x={350} y={450} at={say('two agents', -0.2)} style={lift}><Helper size={330} /></Put>
      <Put x={1570} y={450} at={say('two agents')} style={lift}><Helper size={330} /></Put>
      <Thread from={[545, 450]} to={[735, 450]} bend={0} width={15} arrow at={say('change the')} />
      <Thread from={[1375, 450]} to={[1185, 450]} bend={0} width={15} arrow at={say('change the', 0.2)} />
      <Mark x={960} y={510} size={260} at={say('can overwrite')} outAt={say('give each file', -0.3)} />
      <Strip x={960} y={830} size={70} tone="red" tilt={-1} at={say('one owner', -0.2)}>one owner</Strip>
      <Mark x={1570} y={450} size={250} at={say('one owner')} />
    </>
  );
};

const Plenty: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={530} at={0} style={lift}><Helper size={350} /></Put>
      <Slip x={920} y={410} size={92} at={say('there are plenty', -0.2)} w={520}>Plenty of lattes!</Slip>
      <Put x={1570} y={550} at={say('the next agent', -0.2)} style={lift}><ModelHead size={350} /></Put>
      <Put x={1570} y={230} at={say('to guess')} style={lift}><Question size={140} /></Put>
      <Strip x={930} y={800} size={68} tone="red" tilt={1} at={say('to guess', 0.2)}>10? 40?</Strip>
    </>
  );
};

const FixedForm: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={470} at={0} style={lift}><CookieCutter size={440} /></Put>
      <Thread from={[680, 470]} to={[850, 470]} bend={0} width={16} arrow at={say('it says latte', -0.2)} />
      <Put x={1180} y={460} at={say('it says latte', -0.1)} tilt={1}><RowCard head="stock" w={560} colour={P.green} rows={[{ k: 'item', v: 'latte' }, { k: 'portions', v: '40', at: say('forty portions'), mark: true }]} /></Put>
      <Mark x={1590} y={420} ok size={200} at={say('can check')} />
      <Strip x={420} y={840} size={62} tone="red" tilt={-1} at={say('In a fixed form', 0.4)}>4. fix the form</Strip>
      <Strip x={1300} y={840} size={54} tone="ink" tilt={1} at={say('It works with')}>works with 1, 2 and 3</Strip>
    </>
  );
};

const Supplier: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={440} at={0} style={lift}><AppWindow name="Corner Café" w={700} h={470} size={54}><ModelHead size={200} /><Helper size={160} /><Helper size={160} /></AppWindow></Put>
      <Put x={1500} y={440} at={say('A supplier could', -0.1)} style={lift}><AppWindow name="Supplier" w={440} h={470} size={54} colour={P.brown}><ModelHead size={220} colour={P.stone} /></AppWindow></Put>
      <Thread from={[870, 450]} to={[1260, 450]} bend={0.1} width={18} arrow at={say('for that', -0.1)} />
      <Strip x={1060} y={760} size={96} tone="red" tilt={-1} at={say('A2A', -0.1)}>A2A</Strip>
      <Strip x={1060} y={890} size={46} tone="cream" tilt={1} at={say('an open standard')}>an open standard</Strip>
    </>
  );
};

const NotMcp: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={300} at={0} style={lift}><ModelHead size={250} /></Put>
      <Put x={860} y={310} at={say('with MCP', -0.2)} style={lift}><Plug size={430} /></Put>
      <Put x={1350} y={300} at={say('to tools', -0.1)} tilt={6} style={lift}><Wrench size={105} /></Put>
      <Put x={1590} y={300} at={say('and data', -0.1)} style={lift}><Database size={190} /></Put>
      <Put x={340} y={760} at={say('A2A connects', -0.4)} style={lift}><ModelHead size={250} /></Put>
      <Thread from={[510, 770]} to={[1290, 770]} bend={0} width={18} arrow at={say('A2A connects')} />
      <Strip x={900} y={770} size={84} tone="red" tilt={-1} at={say('A2A connects', 0.2)}>A2A</Strip>
      <Put x={1470} y={760} at={say('agents to each')} style={lift}><ModelHead size={250} colour={P.stone} /></Put>
    </>
  );
};

const NotYet: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={540} y={450} at={0} style={lift}><AppWindow name="Corner Café" w={760} h={500} size={56}><ModelHead size={220} /><Helper size={170} /><Helper size={170} /></AppWindow></Put>
      <Mark x={900} y={230} ok size={190} at={say("doesn't need")} />
      <Strip x={540} y={840} size={58} tone="cream" tilt={-1} at={say('its catering', -0.1)}>all in one program</Strip>
      <Put x={1480} y={450} at={say('It would matter')}><Missing w={440} h={440} size={54}>somebody else's agent</Missing></Put>
      <Thread from={[950, 480]} to={[1240, 480]} bend={0.08} tone="cream" width={13} dashed at={say('had to talk')} />
      <Strip x={1480} y={840} size={58} tone="red" tilt={1} at={say('had to talk', 0.3)}>then, A2A</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={470} y={400} at={0} tilt={-12} style={lift}><Baton size={520} /></Put>
      <Put x={320} y={720} at={0} style={lift}><ModelHead size={250} /></Put>
      <Put x={620} y={720} at={4} style={lift}><Helper size={250} /></Put>
      {([['short? return it', 'Return it'], ['someone else? hand over', 'hand over'], ['large? share it', 'share it'], ['numbers? fix the form', 'fix the form']] as const).map(([t, p], i) => <Strip key={t} x={1310} y={270 + i * 180} size={56} tone={i % 2 ? 'red' : 'ink'} tilt={i % 2 ? 1 : -1} at={say(p, -0.1)}>{t}</Strip>)}
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1540} y={800} at={6} tilt={-12} style={lift}><Baton size={420} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: FewLines, ground: 'wood' },
  { Scene: Shrinking, ground: 'night' },
  { Scene: ReturnIt },
  { Scene: InFull, ground: 'map' },
  { Scene: Angry, push: true },
  { Scene: Handoff, ground: 'blueprint' },
  { Scene: GoesAlong, ground: 'wood' },
  { Scene: Middle },
  { Scene: Shared, ground: 'night' },
  { Scene: Twelve, ground: 'wood' },
  { Scene: OneOwner, ground: 'dark' },
  { Scene: Plenty },
  { Scene: FixedForm, ground: 'map' },
  { Scene: Supplier, ground: 'blueprint' },
  { Scene: NotMcp },
  { Scene: NotYet, ground: 'night' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 14.3',
  title: 'How do agents ==pass on their work?==',
  Art: () => <Motif />,
};
