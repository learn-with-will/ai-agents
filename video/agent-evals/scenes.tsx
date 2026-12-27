// AI Agents 17.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red test tube is the motif: a test that runs the same way every time. Blue head = the order assistant, blue card = tool call.
import type { FC } from 'react';
import {
  Barrier, Bubble, CafeSet, CodeLaptop, CroissantTray, Dots, EndCard, Entry, Guest, Half, lift, LoopArrow, Magnifier, Mark, Memo, Missing, ModelHead, OrderPad, P, Put, RowCard, Scone, ScoreCard, Shield, SpecialsBoard,
  Staff, Strike, Strip, Tag, TestTube, Thread, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={570} tilt={9} style={lift}><TestTube size={780} /></Put>;

const ByOwner: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1560} y={800} at={0} style={lift}><Staff size={400} /></Put>
      <Put x={600} y={625} at={say('shortened', -0.4)} tilt={-1.5}><RowCard head="Instructions" w={500} colour={P.green} rows={[{ k: '1' }, { k: '2' }, { k: '3' }]} /></Put>
      <Strike x={500} y={699} w={330} tilt={-1.5} at={say('shortened', 0.5)} />
      <Strike x={528} y={814} w={380} tilt={-1.5} at={say('shortened', 0.8)} />
      {[0, 1, 2].map((i) => <Mark key={i} x={1230 + i * 180} y={360} ok size={150} at={say('three orders', i * 0.25)} />)}
    </>
  );
};

const GlutenFree: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={600} at={0} style={lift}><ModelHead size={380} /></Put>
      <Put x={960} y={720} at={say('the scones', -0.4)} style={lift}><Scone size={360} /></Put>
      <Put x={860} y={290} at={say('was told that', -0.1)} tilt={-1}><Bubble size={64}>The scones are gluten-free!</Bubble></Put>
      <Put x={1560} y={660} at={say('a customer', -0.1)} style={lift}><Guest size={420} /></Put>
      <Mark x={960} y={690} size={280} at={say('gluten-free', 0.4)} />
    </>
  );
};

const ByHand: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={400} at={0} tilt={-2}><Memo w={560} size={56} colour={P.blue} lines={[{ text: 'Two lattes, please' }]} /></Put>
      <Mark x={620} y={530} ok size={150} at={say('by hand', 0.1)} />
      <Put x={1320} y={400} at={say('you forget', -0.1)}><Missing w={680} h={230} size={62}>2 latte pls ??</Missing></Put>
      <Strip x={1320} y={600} size={54} tone="red" tilt={1} at={say('awkward cases', -0.1)}>forgotten</Strip>
      <Put x={860} y={840} at={say("you don't try", -0.2)} enter="fade"><Dots size={110} gap={0.4} marks={[1, null, null, null, null, null, null, null, null, null]} at={say("you don't try")} step={4} /></Put>
    </>
  );
};

const AnEval: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={450} y={250} size={72} tone="cream" tilt={-1} at={0}>looked fine</Strip>
      <Strike x={450} y={250} w={600} at={say("isn't a number", 0.1)} />
      <Put x={520} y={670} at={say('write an eval', -0.2)} tilt={6} style={lift}><TestTube size={560} /></Put>
      {['task 1', 'task 2', 'task 3'].map((t, i) => (
        <div key={t}>
          <Put x={1100} y={340 + i * 200} at={say('the same tasks', i * 0.15 - 0.1)}><Entry w={440} h={130} size={60} colour={P.slate}>{t}</Entry></Put>
          <Mark x={1420} y={340 + i * 200} ok={i !== 1} size={120} at={say('checks the', i * 0.2)} />
        </div>
      ))}
      <Put x={1650} y={540} at={say('the same way', -0.1)} style={lift}><LoopArrow size={260} spin={1.2} /></Put>
    </>
  );
};

const Ordinary: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={360} at={0} style={lift}><CodeLaptop size={500} /></Put>
      <Strip x={330} y={360} size={76} tone="ink" tilt={-1} at={say('the same input', -0.1)}>2 + 3</Strip>
      <Thread from={[520, 360]} to={[700, 360]} bend={0} width={14} arrow at={say('the same input', 0.2)} />
      <Thread from={[1220, 360]} to={[1400, 360]} bend={0} width={14} arrow at={say('gives the same', -0.1)} />
      <Strip x={1560} y={360} size={92} tone="green" tilt={1} at={say('the same output', -0.1)}>5</Strip>
      <Strip x={530} y={800} size={72} tone="green" tilt={-1} at={say('all you do', -0.1)}>expected 5</Strip>
      <Strip x={960} y={800} size={92} tone="red" at={say('compare the two', -0.1)}>=</Strip>
      <Strip x={1310} y={800} size={72} tone="green" tilt={1} at={say('compare the two', 0.1)}>got 5</Strip>
    </>
  );
};

const RunsDiffer: FC = () => {
  const say = useSay();
  return (
    <>
      {([['today', 3, 340, 'three steps', P.blue], ['tomorrow', 4, 680, 'four tomorrow', P.red]] as const).map(([t, n, y, p, c], r) => (
        <div key={t}>
          <Strip x={320} y={y} size={58} tone="cream" tilt={-1} at={r ? say(p, -0.2) : 0}>{t}</Strip>
          {Array.from({ length: n }, (_, i) => (
            <div key={i}>
              <Put x={690 + i * 300} y={y} at={say(p, i * 0.15)}><Entry w={220} h={170} size={52} colour={c}>{`step ${i + 1}`}</Entry></Put>
              {i > 0 && <Thread from={[690 + i * 300 - 185, y]} to={[690 + i * 300 - 118, y]} bend={0} tone="cream" width={12} at={say(p, i * 0.15)} dur={5} />}
            </div>
          ))}
        </div>
      ))}
      <Strip x={960} y={920} size={56} tone="cream" tilt={-1} at={say('the very same order', -0.1)}>the very same order</Strip>
    </>
  );
};

const BothRight: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={680} y={290} at={say('Its replies', 0)} tilt={-1}><Bubble size={66}>Two lattes are ordered, €7.00.</Bubble></Put>
      <Put x={680} y={620} at={say('different words', -0.3)} tilt={1}><Bubble size={66}>Done: 2 lattes, that's €7.00.</Bubble></Put>
      <Mark x={1420} y={290} ok size={200} at={say('both be right', -0.1)} />
      <Mark x={1420} y={620} ok size={200} at={say('both be right', 0.2)} />
      <Strip x={960} y={890} size={62} tone="red" tilt={-1} at={say('word for word', -0.1)}>word for word? one fails</Strip>
    </>
  );
};

const CarryOver: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <div key={i}>
          <Put x={300 + i * 330} y={330} at={i * 5}><Entry w={240} h={190} size={56} colour={P.slate}>{`step ${i + 1}`}</Entry></Put>
          {i > 0 && <Thread from={[300 + i * 330 - 205, 330]} to={[300 + i * 330 - 125, 330]} bend={0} width={14} arrow at={say('can lead to', i * 0.12 - 0.3)} dur={5} />}
        </div>
      ))}
      <Mark x={300} y={500} size={140} at={say('a wrong step', -0.1)} />
      <Thread from={[1420, 330]} to={[1500, 330]} bend={0} width={14} arrow at={say('order even', -0.2)} dur={6} />
      <Put x={1650} y={340} at={say('order even', -0.2)} tilt={3} style={lift}><OrderPad w={270} /></Put>
      <Mark x={1650} y={350} size={220} at={say('order even', 0.3)} />
      <Put x={860} y={750} at={say('the last reply', -0.2)} tilt={-1}><Bubble size={72}>All done, enjoy!</Bubble></Put>
      <Strip x={1500} y={800} size={54} tone="cream" tilt={1} at={say('sounds perfect', -0.1)}>sounds perfect</Strip>
    </>
  );
};

const TaskTrial: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={360} at={0} tilt={-1.5}><Memo w={800} size={72} colour={P.blue} lines={[{ text: 'Twenty croissants' }, { text: 'for the office.' }]} /></Put>
      <Strip x={560} y={640} size={76} tone="cream" tilt={-1} at={say('is a task', -0.1)}>one task</Strip>
      {[0, 1, 2].map((i) => <Put key={i} x={1220 + i * 210} y={430} at={say('every attempt', i * 0.2 - 0.1)} tilt={[-3, 2, 5][i]} style={lift}><TestTube size={480} /></Put>)}
      <Strip x={1430} y={810} size={76} tone="red" tilt={1} at={say('called a trial', -0.1)}>three trials</Strip>
    </>
  );
};

const CleanStart: FC = () => {
  const say = useSay();
  return (
    <div style={{ transform: 'translateY(90px)' }}>
      <Put x={400} y={420} at={0} style={lift}><CodeLaptop size={500} /></Put>
      <Strip x={400} y={690} size={76} tone="red" tilt={-1} at={say('the harness', -0.1)}>harness</Strip>
      <Thread from={[690, 420]} to={[840, 420]} bend={0} tone="cream" width={15} arrow at={say('resets the', -0.1)} />
      <Put x={1160} y={400} at={say('the test shop', -0.2)} style={lift}><CroissantTray w={540} count={12} /></Put>
      <Strip x={1160} y={640} size={52} tone="cream" tilt={-1} at={say('the same stock', -0.1)}>same stock</Strip>
      <Put x={1640} y={430} at={say('no orders', -0.3)} tilt={2} style={lift}><OrderPad w={290} /></Put>
      <Strip x={1630} y={690} size={52} tone="cream" tilt={1} at={say('no orders')}>no orders</Strip>
    </div>
  );
};

const AsUsual: FC = () => {
  const say = useSay();
  return (
    <div style={{ transform: 'translateY(90px)' }}>
      <Put x={420} y={330} at={0} tilt={-1.5}><Memo w={580} size={52} colour={P.blue} lines={[{ text: 'Twenty croissants' }, { text: 'for the office.' }]} /></Put>
      <Thread from={[730, 340]} to={[850, 340]} bend={0} width={14} arrow at={say('like a customer', -0.2)} />
      <Put x={1030} y={350} at={say('like a customer', -0.1)} style={lift}><ModelHead size={310} /></Put>
      <Strip x={1030} y={600} size={52} tone="ink" tilt={-1} at={say('as usual', -0.1)}>as usual</Strip>
      <Thread from={[1210, 350]} to={[1320, 350]} bend={0} width={14} arrow at={say('the harness records', -0.1)} />
      <Put x={1560} y={300} at={say('the harness records', 0)} tilt={1}><Memo w={420} size={56} colour={P.red} lines={[{ text: 'Trial 1' }]} /></Put>
      <Put x={1560} y={500} at={say('every tool call', -0.1)}><Entry w={420} h={120} size={50} colour={P.blue}>check_stock</Entry></Put>
      <Strip x={1530} y={680} size={50} tone="red" tilt={1} at={say('every tool call', 0.3)}>written down</Strip>
    </div>
  );
};

const Outcome: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={500} at={0} tilt={-1.5} style={lift}><OrderPad w={560} /></Put>
      <Put x={740} y={640} at={say('reads the', -0.1)} style={lift}><Magnifier size={360} colour={P.stone} /></Put>
      <Strip x={1370} y={340} size={92} tone="red" tilt={-1} at={say('the outcome', -0.1)}>the outcome</Strip>
      <Strip x={1370} y={560} size={64} tone="cream" tilt={1} at={say('still be empty', -0.1)}>no orders</Strip>
      <Mark x={1370} y={770} ok size={220} at={say('still be empty', 0.3)} />
    </>
  );
};

const TwoRoads: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={300} y={520} at={0} style={lift}><ModelHead size={310} /></Put>
      <Thread from={[480, 450]} to={[1350, 450]} bend={0.32} tone="ink" width={12} dashed at={say('the path', 0)} dur={26} />
      <Strip x={910} y={150} size={54} tone="ink" tilt={-1} at={say('step by step', -0.1)}>the way you expected</Strip>
      <Thread from={[480, 600]} to={[1350, 600]} bend={-0.3} width={15} arrow at={say('find a good way', -0.1)} dur={26} />
      <Strip x={910} y={900} size={54} tone="red" tilt={1} at={say("didn't think of", -0.1)}>another good way</Strip>
      <Put x={1560} y={520} at={6} tilt={2} style={lift}><OrderPad w={330} /></Put>
      <Strip x={910} y={520} size={58} tone="green" tilt={-1} at={say('the outcome first', -0.1)}>outcome first</Strip>
    </>
  );
};

const ARule: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={170} size={80} tone="red" tilt={-1} at={say('a rule', -0.1)}>this step is a rule</Strip>
      <Put x={520} y={570} at={0} tilt={-2} style={lift}><SpecialsBoard size={430} /></Put>
      <Strip x={520} y={920} size={56} tone="ink" tilt={-1} at={say('read the menu', -0.1)}>1. read the menu</Strip>
      <Thread from={[800, 560]} to={[1080, 560]} bend={0.1} width={17} arrow at={say('before it names', -0.1)} />
      <Put x={1390} y={570} at={say('names a price', -0.1)} tilt={-4} style={lift}><Tag size={520} text="price" /></Put>
      <Strip x={1390} y={920} size={56} tone="ink" tilt={1} at={say('names a price', 0.2)}>2. name a price</Strip>
    </>
  );
};

const TwoKinds: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={420} at={0} tilt={-2}><ScoreCard w={600} size={170} value="low" label="hard tasks" colour={P.blue} /></Put>
      <Strip x={450} y={760} size={52} tone="cream" tilt={-1} at={say('where to improve', -0.1)}>where to improve</Strip>
      <Put x={1210} y={420} at={say('Others protect', -0.1)} tilt={2}><ScoreCard w={600} size={145} value="~100%" label="what already works" colour={P.red} tone={P.redInk} /></Put>
      <Put x={1690} y={430} at={say('what already works', 0.2)} style={lift}><Shield size={330} /></Put>
      <Strip x={1250} y={760} size={52} tone="red" tilt={1} at={say('should stay close', -0.1)}>nothing gets worse</Strip>
    </>
  );
};

const InTime: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={330} at={0} tilt={-1}><Bubble size={56}>They're gluten-free!</Bubble></Put>
      <Put x={420} y={680} at={4} style={lift}><ModelHead size={300} /></Put>
      <Put x={1010} y={600} at={say('With one of those', 0)} tilt={6} style={lift}><TestTube size={600} /></Put>
      <Mark x={730} y={450} size={190} at={say('the gluten mistake', 0)} />
      <Put x={1290} y={690} at={say('have shown up', -0.1)} style={lift}><Barrier size={300} /></Put>
      <Put x={1620} y={640} at={say('any customer', -0.2)} style={lift}><Guest size={360} /></Put>
      <Strip x={1400} y={280} size={56} tone="red" tilt={1} at={say('have shown up', 0.2)}>found first</Strip>
    </>
  );
};

const HowMany: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={400} at={0} tilt={-3}><ScoreCard w={520} size={170} value="100s" label="of cases" /></Put>
        <Strike x={480} y={400} w={620} at={say("Anthropic's article", 0)} />
        <Strip x={480} y={760} size={54} tone="cream" tilt={-1} at={say('You might think', 0.1)}>you might think</Strip>
      </Half>
      <Half side="right" kind="paper" at={say("Anthropic's article", -0.2)}>
        <Put x={1430} y={400} at={say('twenty to fifty', -0.2)} tilt={2}><ScoreCard w={640} size={170} value="20–50" label="simple tasks" colour={P.red} tone={P.redInk} /></Put>
        <Strip x={1430} y={760} size={54} tone="red" tilt={1} at={say('real failures', -0.1)}>from real failures</Strip>
      </Half>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={520} at={0} tilt={7} style={lift}><TestTube size={780} /></Put>
      <Strip x={420} y={400} size={66} tone="ink" tilt={-1} at={say('the same tasks', -0.1)}>the same tasks</Strip>
      <Strip x={420} y={570} size={66} tone="ink" tilt={1} at={say('every time', -0.1)}>every time</Strip>
      <Strip x={1500} y={400} size={66} tone="red" tilt={1} at={say('what it achieved', -0.1)}>1. outcome</Strip>
      <Strip x={1500} y={570} size={66} tone="ink" tilt={-1} at={say('judge how', -0.1)}>2. path</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1600} y={560} at={6} tilt={9} style={lift}><TestTube size={680} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: ByOwner, push: true },
  { Scene: GlutenFree, ground: 'night' },
  { Scene: ByHand, ground: 'wood' },
  { Scene: AnEval, ground: 'dark' },
  { Scene: Ordinary },
  { Scene: RunsDiffer, ground: 'blueprint' },
  { Scene: BothRight },
  { Scene: CarryOver, ground: 'night' },
  { Scene: TaskTrial, ground: 'wood' },
  { Scene: CleanStart, ground: 'blueprint' },
  { Scene: AsUsual },
  { Scene: Outcome, ground: 'night' },
  { Scene: TwoRoads, ground: 'map' },
  { Scene: ARule },
  { Scene: TwoKinds, ground: 'wood' },
  { Scene: InTime, ground: 'night' },
  { Scene: HowMany, ground: 'dark' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 17.1',
  title: 'How do you know ==your agent still works?==',
  Art: () => <Motif />,
};
