// AI Agents 13.5, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red pen is the motif: the evaluator, which marks what the writer wrote. Blue head = the writer, green head = the evaluator.
import type { FC, ReactNode } from 'react';
import {
  Bar, Bubble, CafeSet, Calculator, Checklist, CodeLaptop, Coin, Cup, EndCard, Entry, Guest, Half, lift, LoopArrow, Magnifier, Mark, Memo, Missing, ModelHead, P,
  PlanBoard, Put, Question, RedPen, Staff, StopSign, Strip, Thread, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Writer: FC<{ size: number }> = ({ size }) => <ModelHead size={size} />;
const Evaluator: FC<{ size: number }> = ({ size }) => <ModelHead size={size} colour={P.green} />;
/** The evaluator with its red pen, centred on the head. */
const WithPen: FC<{ x: number; y: number; size: number; at?: number; penAt?: number }> = ({ x, y, size, at, penAt }) => (
  <>
    <Put x={x} y={y} at={at} style={lift}><Evaluator size={size} /></Put>
    <Put x={x + size * 0.68} y={y + size * 0.2} at={penAt ?? at} style={lift}><RedPen size={size * 0.62} /></Put>
  </>
);
const Name: FC<{ x: number; y: number; at?: number; children: ReactNode; tone?: 'ink' | 'cream' }> = ({ x, y, at, children, tone = 'ink' }) => <Strip x={x} y={y} size={50} tone={tone} tilt={-1} at={at}>{children}</Strip>;

const Motif: FC = () => <Put x={1490} y={540} tilt={4} style={lift}><RedPen size={520} /></Put>;

const BadReview: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1640} y={790} at={0} style={lift}><Guest size={420} /></Put>
      <Put x={1290} y={360} at={say('gets a bad')} tilt={-1}><Bubble size={58} side="right">My latte was cold and<br />nobody said sorry.<br />Never again.</Bubble></Put>
      <Put x={500} y={740} at={say('whose latte')} style={lift}><Cup size={360} colour={P.slate} /></Put>
    </>
  );
};

const GoodReply: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={640} y={440} at={0} tilt={-1.5} style={lift}><PlanBoard w={860} size={70} colour={P.slate} lines={[{ text: 'short', tickAt: say('is short') }, { text: 'says sorry', at: say('It apologizes'), tickAt: say('It apologizes', 0.2) }, { text: 'what went wrong', at: say('what went wrong', -0.3), tickAt: say('what went wrong') }, { text: 'offers to talk', at: say('offers to talk', -0.2), tickAt: say('offers to talk', 0.1) }]} /></Put>
      <Put x={1470} y={440} at={say('a free coffee', -0.5)} style={lift}><Cup size={360} colour={P.marker} /></Put>
      <Mark x={1450} y={420} size={300} at={say('a free coffee')} />
      <Strip x={1460} y={780} size={58} tone="red" tilt={-1} at={say('a free coffee', 0.2)}>no free coffee</Strip>
    </>
  );
};

const CodeCant: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={420} at={0} style={lift}><CodeLaptop size={430} /></Put>
      <Put x={800} y={420} at={say('count the words', -0.3)} style={lift}><Calculator size={290} text="words" /></Put>
      <Strip x={580} y={760} size={58} tone="cream" tilt={-1} at={say('count the words')}>counts words</Strip>
      <Mark x={930} y={750} ok size={140} at={say('count the words', 0.2)} />
      <Put x={1470} y={400} at={say("It can't tell", 0.1)} style={lift}><Question size={300} /></Put>
      <Strip x={1460} y={760} size={54} tone="red" tilt={1} at={say('real problem', -0.3)}>the real problem?</Strip>
    </>
  );
};

const SecondCall: FC = () => {
  const say = useSay();
  return (
    <>
      <WithPen x={560} y={470} size={440} at={0} penAt={say('can tell')} />
      <Put x={1370} y={440} at={say('as long as')} tilt={2} style={lift}><PlanBoard w={620} size={64} lines={['look for this', 'and this', 'and this'].map((text, i) => ({ text, at: say('it should look', i * 0.3 - 0.3) }))} /></Put>
      <Name x={560} y={850} tone="cream" at={say('A second model', 0.3)}>the evaluator</Name>
    </>
  );
};

const BackForth: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={370} y={480} at={0} style={lift}><Writer size={350} /></Put>
      <Name x={370} y={790} at={0}>writer</Name>
      <WithPen x={1460} y={480} size={350} at={say('and the evaluator', -0.1)} />
      <Name x={1460} y={790} at={say('and the evaluator')}>evaluator</Name>
      <Thread from={[590, 370]} to={[1240, 370]} bend={0.14} width={15} arrow at={say('drafts a reply')} />
      <Put x={915} y={240} at={say('drafts a reply', 0.1)} tilt={-1} style={lift}><Entry w={330} h={120} size={64} colour={P.blue}>draft</Entry></Put>
      <Thread from={[1240, 610]} to={[590, 610]} bend={0.14} width={15} arrow at={say('goes back to')} />
      <Put x={915} y={740} at={say('its feedback')} tilt={1} style={lift}><Entry w={420} h={120} size={64} colour={P.red}>feedback</Entry></Put>
    </>
  );
};

const Vague: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={640} at={0} style={lift}><Evaluator size={360} /></Put>
      <Put x={500} y={260} at={say('whether a reply', -0.4)} tilt={-1} style={lift}><Entry w={720} h={140} size={64}>Is this a good reply?</Entry></Put>
      <Put x={1010} y={480} at={say('will be vague', -0.4)} tilt={1}><Bubble size={56}>Quite nice …</Bubble></Put>
      <Put x={1550} y={640} at={say('and the writer')} style={lift}><Writer size={320} /></Put>
      <Put x={1550} y={270} at={say("can't do much")} style={lift}><Question size={170} /></Put>
      <Strip x={1010} y={880} size={62} tone="red" tilt={-1} at={say("can't do much", 0.2)}>no help</Strip>
    </>
  );
};

const Concrete: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={780} y={490} at={0} tilt={-1.5} style={lift}><PlanBoard w={1120} size={82} lines={[{ text: 'Does it say sorry?', at: say('Does the reply') }, { text: 'Name what went wrong?', at: say('Does it name') }, { text: 'Offer anything free?', at: say('Does it offer') }]} /></Put>
      <Put x={1590} y={500} at={say('ask about things')} style={lift}><RedPen size={330} /></Put>
      <Strip x={780} y={900} size={58} tone="ink" tilt={-1} at={say('it can find')}>yes or no</Strip>
    </>
  );
};

const EmptyList: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={440} at={0} tilt={-1.5} style={lift}><Memo w={680} size={58} colour={P.red} lines={[{ text: 'Say sorry.' }, { text: 'Name what went', at: say('a list of advice', 0.3) }, { text: 'wrong.', at: say('a list of advice', 0.3) }]} /></Put>
      <Strip x={530} y={760} size={52} tone="ink" tilt={-1} at={say('for the writer')}>advice for the writer</Strip>
      <Put x={1400} y={440} at={say('and when that', 0.1)} tilt={1.5}><Missing w={580} h={320} size={62} colour={P.stone}>nothing to fix</Missing></Put>
      <Mark x={1660} y={330} ok size={230} at={say('has passed', -0.2)} />
      <Strip x={1400} y={760} size={70} tone="red" tilt={1} at={say('has passed')}>passed</Strip>
    </>
  );
};

const CountInCode: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={540} y={450} at={0} style={lift}><Calculator size={420} text="words" /></Put>
      <Mark x={830} y={260} ok size={190} at={say('is something code')} />
      <Strip x={540} y={840} size={62} tone="red" tilt={-1} at={say("that's the length")}>under 60 words</Strip>
      <Put x={1370} y={460} at={say('Counting words')} style={{ ...lift, opacity: 0.55 }}><Evaluator size={360} /></Put>
      <Strip x={1370} y={840} size={56} tone="cream" tilt={1} at={say('than a model')}>code is better at it</Strip>
    </>
  );
};

const Limit: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={440} at={0} style={lift}><LoopArrow size={440} spin={2.4} stopAt={say('the loop ends')} /></Put>
      {[1, 2, 3].map((n, i) => <Strip key={n} x={250 + i * 170} y={800} size={90} tone={n === 3 ? 'red' : 'cream'} tilt={i % 2 ? 1 : -1} at={say('After three rounds', i * 0.3)}>{n}</Strip>)}
      <Put x={1000} y={560} at={say('the loop ends')} style={lift}><StopSign size={290} /></Put>
      <Put x={1540} y={470} at={say('and the owner')} style={lift}><Staff size={430} /></Put>
      <Strip x={1490} y={830} size={52} tone="red" tilt={-1} at={say('reads the reply')}>the owner reads it</Strip>
    </>
  );
};

const TestIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={540} y={450} at={say('We gave it')} tilt={-1.5} style={lift}><Memo w={800} size={64} colour={P.stone} lines={[{ text: 'Please come back,' }, { text: 'your next coffee', at: say('your next coffee') }, { text: 'is on us!', at: say('your next coffee', 0.4) }]} /></Put>
      <Strip x={560} y={760} size={52} tone="red" tilt={-1} at={say('a bad reply')}>a bad reply, on purpose</Strip>
      <Thread from={[960, 450]} to={[1130, 450]} bend={0} width={15} arrow at={say('We gave it', 0.4)} />
      <WithPen x={1400} y={450} size={360} at={0} />
    </>
  );
};

const FoundAll: FC = () => {
  const say = useSay();
  return (
    <>
      <WithPen x={400} y={470} size={360} at={0} />
      <Checklist x={1290} y={450} w={1020} size={74} at={say('There was no', -0.3)} items={[{ text: 'no apology', at: say('no apology') }, { text: 'not what went wrong', at: say('nothing about') }, { text: 'a free coffee', at: say('and the free') }]} />
      <Strip x={1290} y={830} size={70} tone="red" tilt={-1} at={say("shouldn't have")}>all three found</Strip>
    </>
  );
};

const Passed: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={460} at={0} style={lift}><Writer size={330} /></Put>
      <Thread from={[530, 460]} to={[650, 460]} bend={0} width={15} arrow at={say('its first draft')} />
      <Put x={960} y={450} at={say('its first draft', -0.1)} tilt={1} style={lift}><Memo w={570} size={46} colour={P.blue} lines={[{ text: "We're sorry your" }, { text: 'latte was cold and' }, { text: 'no one apologized.' }]} /></Put>
      <Thread from={[1260, 460]} to={[1380, 460]} bend={0} width={15} arrow at={say('passed at once', -0.3)} />
      <Put x={1570} y={460} at={say('passed at once', -0.2)} style={lift}><Evaluator size={300} /></Put>
      <Mark x={1265} y={280} ok size={180} at={say('passed at once')} />
      <Strip x={960} y={820} size={70} tone="red" tilt={-1} at={say('after one round')}>1 round</Strip>
    </>
  );
};

const Pointless: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Strip x={480} y={170} size={52} tone="cream" tilt={-1} at={0}>you might think</Strip>
        <Put x={280} y={560} at={0} style={lift}><Writer size={250} /></Put>
        <Put x={700} y={560} at={say('the same model')} style={lift}><Writer size={250} /></Put>
        <Thread from={[425, 560]} to={[550, 560]} bend={0} tone="cream" width={14} arrow at={say('checks what')} />
        <Strip x={480} y={850} size={62} tone="cream" tilt={1} at={say('pointless', 0.1)}>pointless</Strip>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1440} y={350} at={say('nothing new')}><Missing w={560} h={230} size={66} colour={P.stone}>nothing new</Missing></Put>
        <Thread from={[1440, 480]} to={[1440, 560]} bend={0} width={14} arrow at={say('nothing new', 0.2)} />
        <Put x={1440} y={700} at={say('In the last')} style={lift}><Writer size={230} /></Put>
        <Strip x={1440} y={910} size={58} tone="red" tilt={-1} at={say('did badly', -0.2)}>it did badly</Strip>
      </Half>
    </>
  );
};

const OneJob: FC = () => {
  const say = useSay();
  return (
    <>
      <WithPen x={860} y={470} size={400} at={0} />
      <Put x={340} y={440} at={say('gets criteria')} tilt={-2} style={lift}><PlanBoard w={440} size={48} lines={[{ text: 'sorry?' }, { text: 'problem?' }, { text: 'free things?' }]} /></Put>
      <Strip x={340} y={760} size={56} tone="ink" tilt={-1} at={say('gets criteria', 0.2)}>criteria</Strip>
      <Put x={1570} y={420} at={say('to look for', -0.2)} style={lift}><Magnifier size={330} /></Put>
      <Strip x={1540} y={760} size={56} tone="ink" tilt={1} at={say('look for problems')}>one job</Strip>
      <Strip x={930} y={900} size={58} tone="red" tilt={-1} at={say('still miss some', -0.2)}>it can still miss some</Strip>
    </>
  );
};

const AddCriterion: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1290} y={480} at={0} tilt={1.5} style={lift}><PlanBoard w={860} size={68} lines={[{ text: 'says sorry' }, { text: 'names the problem' }, { text: 'nothing for free' }, { text: 'nothing made up', at: say('add a criterion', -0.1), markAt: say('add a criterion', 0.1) }]} /></Put>
      <Put x={440} y={380} at={say('A made-up promise', 0.1)} tilt={-1.5} style={lift}><Entry w={600} h={150} size={54}>a made-up promise</Entry></Put>
      <Thread from={[440, 490]} to={[440, 690]} bend={0} tone="cream" width={15} arrow at={say('could get through')} />
      <Strip x={440} y={760} size={62} tone="red" tilt={1} at={say('could get through', 0.2)}>nobody asked</Strip>
    </>
  );
};

const TwoCalls: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2].map((i) => (
        <div key={i}>
          <Bar x={200} y={240 + i * 190} w={400} h={140} label="write" at={i === 0 ? 0 : say('costs two calls', i * 0.35)} />
          <Bar x={615} y={240 + i * 190} w={400} h={140} label="check" colour={P.green} at={i === 0 ? say('costs two calls') : say('costs two calls', i * 0.35 + 0.15)} />
        </div>
      ))}
      <Strip x={610} y={830} size={62} tone="red" tilt={-1} at={say('two calls', 0.3)}>2 calls a round</Strip>
      <Put x={1450} y={400} at={say('so keep this')} style={lift}><Coin size={330} /></Put>
      <Strip x={1450} y={720} size={56} tone="cream" tilt={1} at={say('texts that matter', -0.2)}>texts that matter</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={520} at={0} tilt={4} style={lift}><RedPen size={470} /></Put>
      {([['clear criteria', 'the criteria are'], ['limited rounds', 'the rounds are'], ['then a person', 'goes to a person']] as const).map(([t, p], i) => <Strip key={t} x={1320} y={300 + i * 210} size={84} tone={i === 2 ? 'red' : 'ink'} tilt={i % 2 ? 1 : -1} at={say(p)}>{t}</Strip>)}
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={700} at={6} tilt={4} style={lift}><RedPen size={340} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: BadReview, push: true },
  { Scene: GoodReply, ground: 'wood' },
  { Scene: CodeCant, ground: 'blueprint' },
  { Scene: SecondCall, ground: 'night' },
  { Scene: BackForth },
  { Scene: Vague, ground: 'dark' },
  { Scene: Concrete, ground: 'map' },
  { Scene: EmptyList },
  { Scene: CountInCode, ground: 'wood' },
  { Scene: Limit, ground: 'dark' },
  { Scene: TestIt },
  { Scene: FoundAll, ground: 'night' },
  { Scene: Passed, ground: 'map' },
  { Scene: Pointless },
  { Scene: OneJob },
  { Scene: AddCriterion, ground: 'blueprint' },
  { Scene: TwoCalls, ground: 'wood' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 13.5',
  title: 'Can one model call ==check another?==',
  Art: () => <Motif />,
};
