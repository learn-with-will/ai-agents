// AI Agents 17.4, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red gavel is the motif: the judge's verdict. Green head = the judge, blue head = the order assistant.
import type { FC } from 'react';
import {
  Bubble, CafeSet, Calculator, CodeLaptop, Dots, EndCard, Entry, Gavel, Guest, lift, LoopArrow, Magnifier, Mark, Memo, ModelHead, P, PlanBoard, Put, Question, RowCard, ScoreCard, ScoreDial, Staff,
  Strip, Thread, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1490} y={600} style={lift}><Gavel size={600} /></Put>;

const OwnerWants: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1580} y={800} at={0} style={lift}><Staff size={400} /></Put>
      {([['orders', 'checks orders'], ['tool calls', 'tool calls with']] as const).map(([t, p], i) => (
        <div key={t}>
          <Put x={420} y={560 + i * 190} at={say(p, -0.1)}><Entry w={420} h={140} size={60} colour={P.blue}>{t}</Entry></Put>
          <Mark x={740} y={560 + i * 190} ok size={130} at={say(p, 0.2)} />
        </div>
      ))}
      <Put x={1440} y={330} at={say('rules for the replies', -0.1)} tilt={2}><Memo w={560} size={58} colour={P.red} lines={[{ text: 'Replies:' }, { text: 'short', at: say('short and', -0.1), mark: true }, { text: 'friendly', at: say('short and', 0.3), mark: true }]} /></Put>
    </>
  );
};

const JustOk: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={300} y={650} at={0} style={lift}><ModelHead size={330} /></Put>
      <Put x={480} y={300} at={3} tilt={-1}><Bubble size={92}>Ok.</Bubble></Put>
      <Put x={930} y={500} at={say('count the sentences', -0.1)} style={lift}><Calculator size={330} text="1" /></Put>
      <Strip x={930} y={830} size={52} tone="ink" tilt={-1} at={say('count the sentences', 0.2)}>one sentence</Strip>
      <Put x={1540} y={620} at={say('the customer', -0.1)} style={lift}><Guest size={390} /></Put>
      <Put x={1540} y={270} at={say('wondering', -0.1)} style={lift}><Question size={150} /></Put>
      <Strip x={1510} y={930} size={52} tone="red" tilt={1} at={say('happens next', -0.2)}>and now what?</Strip>
    </>
  );
};

const AJudge: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={350} y={430} at={0} style={lift}><ModelHead size={350} colour={P.green} /></Put>
      <Strip x={350} y={720} size={62} tone="green" tilt={-1} at={say('a language model', -0.1)}>the judge</Strip>
      <Put x={880} y={260} at={say('read the reply', -0.1)} tilt={-1}><Bubble size={58} tone="blue">Two lattes, €7.00!</Bubble></Put>
      <Put x={1520} y={560} at={say('a list of rules', -0.2)} tilt={1.5} style={lift}><PlanBoard w={500} size={50} lines={[{ text: 'rule 1' }, { text: 'rule 2' }, { text: 'rule 3' }, { text: 'rule 4' }]} /></Put>
      <Strip x={1520} y={930} size={62} tone="red" tilt={-1} at={say('called a rubric', -0.1)}>the rubric</Strip>
      <Put x={900} y={650} at={say('grade it', -0.1)} style={lift}><Gavel size={400} downAt={say('grade it', 0.6)} /></Put>
    </>
  );
};

const FourRules: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={620} y={540} at={0} tilt={-1} style={lift}><PlanBoard w={900} size={62} rows={4} lines={[{ text: 'short and friendly', at: say('is short and', -0.1), tickAt: say('is short and', 0.6) }, { text: 'only items on the menu', at: say('only items on', -0.3), tickAt: say('only items on', 0.6) }]} /></Put>
      <Put x={1450} y={330} at={say('is short and', 0.2)} tilt={2}><Bubble size={58}>Done! €7.00.</Bubble></Put>
      <Put x={1450} y={680} at={say('only items on', 0)} tilt={-1}><Memo w={460} size={56} colour={P.green} lines={[{ text: 'Menu' }, { text: 'latte, tea,' }, { text: 'scone …' }]} /></Put>
    </>
  );
};

const OtherTwo: FC = () => {
  const say = useSay();
  return (
    <>
      {([['allergens', 'about allergens'], ['refunds', 'refunds and'], ['discounts', 'and discounts']] as const).map(([t, p], i) => (
        <div key={t}>
          <Put x={360} y={260 + i * 180} at={i ? say(p, -0.1) : 2}><Entry w={440} h={130} size={58} colour={P.red}>{t}</Entry></Put>
          <Thread from={[600, 260 + i * 180]} to={[800, 400 + i * 40]} bend={0} width={12} arrow at={say('to the staff', i * 0.1 - 0.2)} />
        </div>
      ))}
      <Put x={990} y={460} at={say('to the staff', 0)} style={lift}><Staff size={330} /></Put>
      <Put x={1580} y={460} at={say('the customer knows', -0.1)} style={lift}><Guest size={330} /></Put>
      <Mark x={1580} y={740} ok size={170} at={say('what comes next', 0.2)} />
      <Strip x={1470} y={900} size={54} tone="ink" tilt={-1} at={say('what comes next', -0.1)}>knows what's next</Strip>
    </>
  );
};

const Checkable: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={690} y={330} at={0} tilt={-1}><Memo w={960} size={66} colour={P.red} lines={[{ text: 'At most three sentences' }]} /></Put>
      <Mark x={1380} y={330} ok size={200} at={say('by reading the', -0.1)} />
      <Put x={690} y={680} at={say('like “is it good', -0.3)} tilt={1}><Memo w={960} size={66} colour={P.stone} lines={[{ text: 'Is it good?' }]} /></Put>
      <Mark x={1380} y={680} size={200} at={say('like “is it good', 0.4)} />
    </>
  );
};

const AllFour: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={300} at={0} enter="fade"><Dots size={210} gap={0.35} marks={[1, 1, 1, 1]} at={say('passes only if', -0.6)} step={8} /></Put>
      <Strip x={960} y={520} size={72} tone="green" tilt={-1} at={say('all four of', 0)}>all four: pass</Strip>
      <Put x={960} y={780} at={say('of them hold', 0.1)} enter="fade"><Dots size={120} gap={0.35} marks={[1, 1, 0, 1]} /></Put>
      <Strip x={960} y={930} size={56} tone="red" tilt={1} at={say('of them hold', 0.3)}>three of four: fail</Strip>
      <Strip x={960} y={120} size={56} tone="cream" tilt={-1} at={0}>the rubric</Strip>
    </>
  );
};

const ReasonsFirst: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={520} at={0} style={lift}><ModelHead size={360} colour={P.green} /></Put>
      <Thread from={[570, 520]} to={[720, 520]} bend={0} width={15} arrow at={say('the reasons before', -0.1)} />
      <Put x={1210} y={500} at={say('the reasons before', 0)} tilt={1}><RowCard head="Verdict" w={820} colour={P.green} rows={[{ k: '1. reason', v: 'Short and friendly.', at: say('writes them', -0.1) }, { k: '2. passed', v: 'yes', at: say('then decides', -0.1), mark: true }]} /></Put>
      <Strip x={1210} y={860} size={60} tone="red" tilt={-1} at={say('and then decides', -0.1)}>reasons first</Strip>
    </>
  );
};

const WhatIsSix: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={320} y={400} size={120} tone="green" tilt={-3} at={0}>yes</Strip>
      <Strip x={720} y={400} size={120} tone="red" tilt={3} at={say('or a no', -0.1)}>no</Strip>
      <Put x={1340} y={440} at={say('A score from', -0.1)} style={lift}><ScoreDial size={560} score={60} hideScore /></Put>
      <Strip x={1340} y={760} size={92} tone="cream" tilt={-1} at={say('looks more precise', -0.1)}>6 of 10</Strip>
      <Put x={1720} y={330} at={say('a six means', -0.2)} style={lift}><Question size={160} colour={P.marker} /></Put>
      <Mark x={520} y={690} ok size={190} at={say('a yes or', 0.6)} />
    </>
  );
};

const TrustIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={270} y={360} at={0} style={lift}><ModelHead size={280} colour={P.green} /></Put>
      <Put x={700} y={370} at={say('strong judges agreed', 0.6)} style={lift}><Guest size={280} /></Put>
      <Put x={1370} y={350} at={say('eighty percent', -0.3)} tilt={1}><ScoreCard w={720} size={150} value="over 80%" label="same verdict" colour={P.green} /></Put>
      <Put x={270} y={800} at={say('as people agree', -0.1)} style={lift}><Staff size={250} /></Put>
      <Put x={700} y={800} at={say('as people agree', 0.1)} style={lift}><Guest size={250} colour={P.blue} /></Put>
      <Strip x={1370} y={800} size={66} tone="red" tilt={-1} at={say('about as often', -0.1)}>about as often</Strip>
    </>
  );
};

const Biases: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={250} y={430} at={say('longer answers', -0.2)} tilt={-2}><Memo w={230} size={40} colour={P.red} lines={['…', '…', '…', '…', '…', '…'].map(() => ({ text: '… … …' }))} /></Put>
      <Put x={500} y={550} at={say('longer answers', 0)} tilt={2}><Memo w={210} size={40} colour={P.stone} lines={[{ text: '… …' }]} /></Put>
      <Strip x={370} y={800} size={56} tone="cream" tilt={-1} at={say('longer answers', 0.2)}>longer</Strip>
      <Put x={860} y={470} at={say('where it stands', -0.4)}><ScoreCard w={210} size={150} value="A" colour={P.red} tone={P.redInk} /></Put>
      <Put x={1100} y={470} at={say('where it stands', -0.2)}><ScoreCard w={210} size={150} value="B" colour={P.stone} /></Put>
      <Strip x={980} y={800} size={56} tone="cream" tilt={1} at={say('where it stands', 0)}>its place</Strip>
      <Put x={1440} y={470} at={say('a model like', -0.2)} style={lift}><ModelHead size={210} colour={P.green} /></Put>
      <Put x={1680} y={470} at={say('a model like', 0.1)} style={lift}><ModelHead size={210} colour={P.green} /></Put>
      <Strip x={1560} y={800} size={56} tone="cream" tilt={-1} at={say('like itself', 0)}>its own kind</Strip>
      <Strip x={980} y={180} size={62} tone="red" tilt={-1} at={0}>a judge may prefer</Strip>
    </>
  );
};

const WorkAround: FC = () => {
  const say = useSay();
  const at = say('order swapped', -0.2);
  const ab = (t: string) => <ScoreCard w={280} size={200} value={t} colour={t === 'A' ? P.red : P.marker} />;
  return (
    <>
      <Put x={280} y={420} at={0} style={lift}><ModelHead size={270} /></Put>
      <Put x={640} y={420} at={say('a different model', -0.1)} style={lift}><ModelHead size={270} colour={P.green} /></Put>
      <Strip x={460} y={760} size={54} tone="cream" tilt={-1} at={say('as the judge', -0.1)}>a different model</Strip>
      <Put x={1190} y={420} at={say('compare two', -0.2)} moveAt={at} to={[1570, 420]}>{ab('A')}</Put>
      <Put x={1570} y={420} at={say('compare two', 0)} moveAt={at} to={[1190, 420]}>{ab('B')}</Put>
      <Strip x={1380} y={760} size={60} tone="red" tilt={1} at={say('ask twice', -0.1)}>swap, ask twice</Strip>
    </>
  );
};

const YourJudge: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={620} y={520} at={0} style={lift}><Gavel size={640} /></Put>
      <Put x={760} y={560} at={say('your judge', -0.1)} style={lift}><Magnifier size={520} colour={P.stone} /></Put>
      <Strip x={1430} y={400} size={72} tone="cream" tilt={-1} at={say('your replies', -0.1)}>your replies</Strip>
      <Strip x={1430} y={590} size={72} tone="red" tilt={1} at={say('to measure', -0.2)}>measure it</Strip>
    </>
  );
};

const EightByHand: FC = () => {
  const say = useSay();
  const marks = [1, 0, 1, 1, 0, 1, 0, 1] as (0 | 1)[];
  return (
    <>
      <Put x={300} y={330} at={0} style={lift}><Staff size={290} /></Put>
      <Put x={1120} y={330} at={say('eight replies', -0.3)} enter="fade"><Dots size={120} gap={0.3} marks={marks} at={say('eight replies', -0.2)} step={4} /></Put>
      <Put x={300} y={750} at={say('the judge got', -0.1)} style={lift}><ModelHead size={270} colour={P.green} /></Put>
      <Put x={1120} y={750} at={say('the judge got', 0)} enter="fade"><Dots size={120} gap={0.3} marks={marks.map(() => null)} at={say('the judge got', 0.1)} step={4} /></Put>
      <Strip x={1120} y={540} size={54} tone="ink" tilt={-1} at={say('by hand', -0.1)}>graded by hand</Strip>
    </>
  );
};

const AllEight: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={430} at={0} tilt={-2}><ScoreCard w={560} size={190} value="8 of 8" label="the same verdict" colour={P.green} /></Put>
      <Strip x={450} y={760} size={62} tone="cream" tilt={1} at={say('no proof', -0.1)}>a start, no proof</Strip>
      {[0, 1, 2].map((i) => <Put key={i} x={1190 + i * 220} y={430 + (i % 2) * 60} at={say('add the replies', i * 0.2 - 0.1)} tilt={[-5, 3, 6][i]}><ScoreCard w={210} size={160} value="?" colour={P.red} tone={P.redInk} /></Put>)}
      <Strip x={1410} y={760} size={54} tone="red" tilt={-1} at={say('argue about', -0.2)}>people argue here</Strip>
    </>
  );
};

const WhoIsWrong: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={450} at={say('the judge is wrong', -0.4)} style={lift}><ModelHead size={300} colour={P.green} /></Put>
      <Strip x={360} y={760} size={58} tone="cream" tilt={-1} at={say('the judge is wrong', 0)}>the judge?</Strip>
      <Put x={960} y={460} at={say('the rule is', -0.1)} tilt={1} style={lift}><PlanBoard w={330} size={46} lines={[{ text: 'rule 1' }, { text: 'rule 2', markAt: say('unclear', 0) }, { text: 'rule 3' }]} /></Put>
      <Strip x={960} y={760} size={58} tone="cream" tilt={1} at={say('the rule is', 0.2)}>the rule?</Strip>
      <Put x={1560} y={450} at={say('the person', -0.1)} style={lift}><Staff size={330} /></Put>
      <Strip x={1560} y={760} size={58} tone="cream" tilt={-1} at={say('the person', 0.2)}>the person?</Strip>
      <Strip x={960} y={180} size={66} tone="red" tilt={-1} at={0}>they disagree</Strip>
    </>
  );
};

const Calibrate: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={470} at={0} style={lift}><PlanBoard w={540} size={50} lines={[{ text: 'rule 1' }, { text: 'rule 2', strikeAt: say('improve the', 0) }, { text: 'rule 2, clearer', at: say('improve the', 0.4), mark: true }, { text: 'rule 3' }]} /></Put>
      <Put x={980} y={460} at={say('compare again', -0.2)} style={lift}><LoopArrow size={340} spin={2} stopAt={say('well enough', 0)} /></Put>
      <Put x={1390} y={450} at={say('the two agree', -0.2)} style={lift}><ModelHead size={250} colour={P.green} /></Put>
      <Put x={1680} y={450} at={say('the two agree', 0)} style={lift}><Staff size={260} /></Put>
      <Mark x={1535} y={700} ok size={170} at={say('well enough', 0)} />
      <Strip x={980} y={860} size={76} tone="red" tilt={-1} at={say('calibration', -0.1)}>calibration</Strip>
    </>
  );
};

const KeepCode: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={420} at={0} style={lift}><CodeLaptop size={460} /></Put>
      {([['orders', 'for orders'], ['tool calls', 'tool calls and'], ['word counts', 'word counts']] as const).map(([t, p], i) => <Put key={t} x={920} y={250 + i * 170} at={say(p, -0.1)}><Entry w={440} h={130} size={58} colour={P.blue}>{t}</Entry></Put>)}
      <Strip x={380} y={740} size={60} tone="cream" tilt={-1} at={say('using code', 0)}>code</Strip>
      <Put x={1510} y={430} at={say('every verdict', -0.1)} style={lift}><Gavel size={420} downAt={say('every verdict', 0.4)} /></Put>
      <Strip x={1490} y={740} size={54} tone="red" tilt={1} at={say('costs a request', -0.1)}>costs a request</Strip>
      <Strip x={1490} y={870} size={54} tone="red" tilt={-1} at={say('can be wrong', -0.1)}>can be wrong</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={420} at={0} style={lift}><Gavel size={560} downAt={say('Yes, if', 0.2)} /></Put>
      <Put x={320} y={480} at={say('the rules are', -0.1)} tilt={-2} style={lift}><PlanBoard w={330} size={46} lines={[{ text: 'rule 1' }, { text: 'rule 2' }, { text: 'rule 3' }, { text: 'rule 4' }]} /></Put>
      <Strip x={340} y={860} size={54} tone="ink" tilt={-1} at={say('clear enough', -0.1)}>clear rules</Strip>
      <Put x={1610} y={480} at={say('with a person', -0.3)} style={lift}><Staff size={340} /></Put>
      <Strip x={1480} y={860} size={48} tone="red" tilt={1} at={say('with a person', 0)}>checked by a person</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={800} at={6} style={lift}><Gavel size={400} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: OwnerWants, push: true },
  { Scene: JustOk },
  { Scene: AJudge, ground: 'dark' },
  { Scene: FourRules, ground: 'wood' },
  { Scene: OtherTwo },
  { Scene: Checkable, ground: 'blueprint' },
  { Scene: AllFour, ground: 'night' },
  { Scene: ReasonsFirst },
  { Scene: WhatIsSix, ground: 'wood' },
  { Scene: TrustIt, ground: 'map' },
  { Scene: Biases, ground: 'night' },
  { Scene: WorkAround, ground: 'blueprint' },
  { Scene: YourJudge, ground: 'dark' },
  { Scene: EightByHand },
  { Scene: AllEight, ground: 'wood' },
  { Scene: WhoIsWrong, ground: 'night' },
  { Scene: Calibrate, ground: 'blueprint' },
  { Scene: KeepCode, ground: 'wood' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 17.4',
  title: "Can a model grade ==another model's answers?==",
  Art: () => <Motif />,
};
