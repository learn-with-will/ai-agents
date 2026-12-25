// AI Agents 12.4, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red calculator is the motif: a check done in code. Green wrap = vegan main, yellow glass = lemonade. Blue = tool call, green = result.
import type { FC } from 'react';
import {
  Barrier, Bubble, CafeSet, Calculator, Checklist, CodeLaptop, EndCard, Entry, Envelope, Guest, Half, KitchenScale, Lemonade, lift, Mark, Memo, ModelHead, P, Put, RowCard,
  Staff, StopSign, Strip, Tag, Thread, useSay, Wrap,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={560} tilt={5} style={lift}><Calculator size={480} /></Put>;

const Lunch: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1290} y={790} at={0} style={lift}><Guest size={380} /></Put>
      <Strip x={440} y={560} size={80} tone="ink" tilt={-1} at={say('lunch for twenty')}>20 people</Strip>
      <Strip x={440} y={715} size={80} tone="red" tilt={1} at={say('four of them')}>4 vegan</Strip>
      <Put x={800} y={770} at={say('a main and', -0.2)} tilt={-3} style={lift}><Wrap size={180} /></Put>
      <Put x={1020} y={770} at={say('a lemonade', -0.2)} tilt={2} style={lift}><Lemonade size={160} /></Put>
      <Put x={1660} y={780} at={say('The agent')} style={lift}><ModelHead size={280} /></Put>
      <Put x={1510} y={330} at={say('adds up', -0.2)} tilt={2} style={lift}><RowCard head="quote" w={400} rows={[{ k: 'items' }, { k: 'price', v: '€ …', mark: true }]} /></Put>
    </>
  );
};

const Slip: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={420} at={0} style={lift}><ModelHead size={330} /></Put>
      <Put x={280} y={810} at={say('choosing items')} tilt={-3} style={lift}><Wrap size={150} /></Put>
      <Put x={490} y={810} at={say('choosing items', 0.2)} tilt={2} style={lift}><Lemonade size={130} /></Put>
      <Put x={950} y={300} at={say('The order costs')} tilt={-2} style={lift}><Tag size={540} text="€172" /></Put>
      <Put x={950} y={650} at={say('if the quote')} tilt={2} style={lift}><Tag size={540} text="€150" /></Put>
      <Strip x={1550} y={300} size={50} tone="cream" tilt={1} at={say('The order costs', 0.6)}>the real price</Strip>
      <Strip x={1550} y={650} size={50} tone="cream" tilt={-1} at={say('if the quote', 0.4)}>the quote</Strip>
      <Strip x={950} y={900} size={76} tone="red" tilt={-1} at={say('the café loses')}>€22 lost</Strip>
    </>
  );
};

const CheckYourWork: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={450} at={say('The obvious', 0.1)} tilt={-2} style={lift}><Memo w={680} size={66} lines={[{ text: 'Check your work.' }]} /></Put>
      <Thread from={[850, 450]} to={[1100, 450]} bend={0.1} width={16} arrow at={say('tell the model')} />
      <Put x={1390} y={450} at={say('tell the model')} style={lift}><ModelHead size={420} /></Put>
      <Strip x={520} y={760} size={52} tone="red" tilt={-1} at={say('less than', -0.3)}>less than you'd hope</Strip>
    </>
  );
};

const NothingNew: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={470} at={0} tilt={-2} style={lift}><Memo w={440} size={64} colour={P.green} lines={[{ text: 'answer' }]} /></Put>
      <Mark x={540} y={370} ok size={150} at={5} />
      <Thread from={[610, 470]} to={[740, 470]} bend={0} width={16} arrow at={say('to review')} />
      <Put x={960} y={470} at={say('asked models')} style={lift}><ModelHead size={380} /></Put>
      <Strip x={960} y={790} size={58} tone="ink" tilt={-1} at={say('anything new', -0.3)}>nothing new to go on</Strip>
      <Thread from={[1190, 470]} to={[1310, 470]} bend={0} width={16} arrow at={say('sometimes changed')} />
      <Put x={1550} y={470} at={say('sometimes changed')} tilt={2} style={lift}><Memo w={440} size={64} colour={P.red} lines={[{ text: 'answer' }]} /></Put>
      <Mark x={1730} y={370} size={150} at={say('to a wrong one')} />
    </>
  );
};

const FailedTest: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={500} at={0} style={lift}><ModelHead size={400} /></Put>
      <Put x={390} y={490} at={say('such as a', -0.1)} tilt={-2} style={lift}><Entry w={520} h={170} size={76} colour={P.green}>test failed</Entry></Put>
      <Thread from={[665, 490]} to={[745, 490]} bend={0} width={16} arrow at={say('failed test', 0.3)} />
      <Thread from={[1180, 470]} to={[1280, 470]} bend={0} width={16} arrow at={say('tried again', -0.3)} />
      <Put x={1540} y={470} at={say('tried again', -0.2)} tilt={2} style={lift}><Memo w={440} size={64} colour={P.green} lines={[{ text: '2nd try' }]} /></Put>
      <Mark x={1720} y={370} ok size={150} at={say('tried again', 0.2)} />
      <Strip x={960} y={880} size={66} tone="red" tilt={-1} at={say('better results')}>better results</Strip>
    </>
  );
};

const SomethingNew: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1330} y={470} at={0} style={lift}><ModelHead size={460} /></Put>
      <Put x={420} y={470} at={say('Feedback works')} moveAt={say('something the', -0.3)} to={[640, 470]} tilt={-3} style={lift}><Envelope size={540} /></Put>
      <Thread from={[930, 470]} to={[1070, 470]} bend={0} width={18} arrow at={say('something the', 0.4)} />
      <Strip x={960} y={850} size={72} tone="red" tilt={-1} at={say("didn't know", -0.2)}>something new</Strip>
    </>
  );
};

const AreYouSure: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={420} at={3} tilt={-1}><Bubble size={82}>Are you sure?</Bubble></Put>
        <Strip x={480} y={780} size={66} tone="cream" tilt={1} at={say('adds nothing')}>adds nothing</Strip>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1250} y={460} at={say('while a total')} tilt={-3} style={lift}><Tag size={400} text="€150" /></Put>
        <Put x={1640} y={450} at={say("doesn't add up", -0.2)} tilt={3} style={lift}><Calculator size={280} /></Put>
        <Strip x={1440} y={780} size={66} tone="red" tilt={-1} at={say('is a fact')}>that's a fact</Strip>
      </Half>
    </>
  );
};

const CodeChecks: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={470} at={0} style={lift}><CodeLaptop size={680} /></Put>
      <Put x={500} y={420} at={say('find facts')} tilt={3} style={lift}><Calculator size={240} /></Put>
      <Checklist x={1370} y={470} w={760} size={62} tilt={1} at={say('It can check')} items={[{ text: 'enough stock?', ok: true, at: say('enough stock') }, { text: 'a main for all?', ok: true, at: say('every guest') }, { text: 'the right total?', ok: true, at: say('whether the total') }]} />
      <Strip x={1370} y={800} size={60} tone="red" tilt={-1} at={say('total is right', 0.2)}>exact answers</Strip>
    </>
  );
};

const WrongQuote: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={470} at={0} tilt={-2} style={lift}><RowCard head="quote" w={480} rows={[{ k: 'vegan wraps', v: '9', at: say('nine vegan'), mark: true }, { k: 'chicken', v: '11' }, { k: 'total', v: '€120.00' }]} /></Put>
      <Thread from={[670, 470]} to={[790, 470]} bend={0} width={16} arrow at={say('The check', -0.3)} />
      <Put x={960} y={470} at={say('The check', -0.2)} tilt={2} style={lift}><Calculator size={280} text="…" /></Put>
      <Thread from={[1125, 470]} to={[1220, 470]} bend={0} width={16} arrow at={say('there were only')} />
      <Put x={1530} y={350} at={say('there were only')} tilt={1} style={lift}><Entry w={540} h={160} size={66} colour={P.green}>only 6 wraps</Entry></Put>
      <Put x={1530} y={580} at={say('the total was')} tilt={-1} style={lift}><Entry w={540} h={160} size={66} colour={P.green}>wrong total</Entry></Put>
      <Strip x={1510} y={850} size={54} tone="red" tilt={-1} at={say('wrong too')}>both mistakes</Strip>
    </>
  );
};

const SayRight: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={300} at={0} tilt={-1} style={lift}><Memo w={1160} size={80} colour={P.green} lines={[{ text: 'The total is 124.50,', mark: true }, { text: 'not 120.00.' }]} /></Put>
      <Mark x={1650} y={300} ok size={180} at={say('the correct total', 0.3)} />
      <Put x={960} y={650} at={say('A useful check', 0.2)} tilt={1} style={lift}><Memo w={1160} size={80} colour={P.stone} lines={[{ text: 'Wrong.' }]} /></Put>
      <Mark x={1650} y={650} size={180} at={say('A useful check', 0.6)} />
      <Strip x={960} y={900} size={64} tone="red" tilt={-1} at={say('what would be')}>say what would be right</Strip>
    </>
  );
};

const AsTool: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={440} at={0} style={lift}><ModelHead size={350} /></Put>
      <Thread from={[550, 380]} to={[780, 380]} bend={0} tone="cream" width={16} arrow at={say('as a tool')} />
      <Put x={960} y={430} at={say('gets this check')} tilt={2} style={lift}><Calculator size={290} /></Put>
      <Put x={1570} y={450} at={say('the customer')} style={lift}><Guest size={400} /></Put>
      <Thread from={[1140, 380]} to={[1370, 380]} bend={0} tone="cream" width={16} arrow at={say('that has passed', -0.2)} />
      <Mark x={1250} y={280} ok size={120} at={say('that has passed')} />
      <Thread from={[900, 680]} to={[400, 680]} bend={-0.18} width={16} arrow at={say('if there are')} />
      <Strip x={660} y={880} size={62} tone="red" tilt={-1} at={say('fix them')}>fix it, check again</Strip>
    </>
  );
};

const Happened: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={500} at={0} style={lift}><ModelHead size={360} /></Put>
      {([['1st call', 300, 'the first call'], ['2nd call', 640, 'the second call']] as const).map(([t, y, p], i) => (
        <div key={t}>
          <Thread from={[550, y + (i ? -40 : 60)]} to={[660, y]} bend={0} width={15} arrow at={say(p)} />
          <Put x={870} y={y} at={say(p)} tilt={i ? 1 : -1} style={lift}><Entry w={380} h={150} size={70} colour={P.blue}>{t}</Entry></Put>
        </div>
      ))}
      <Mark x={1150} y={300} size={150} at={say('call failed', 0.2)} />
      <Put x={1510} y={300} at={say('The error')} tilt={2} style={lift}><Memo w={520} size={54} colour={P.green} lines={[{ text: 'error:' }, { text: 'wrong input', at: say('which one') }]} /></Put>
      <Mark x={1150} y={640} ok size={150} at={say('went through')} />
      <Put x={1510} y={640} at={say('went through', -0.2)} tilt={-2} style={lift}><Tag size={440} text="€172" /></Put>
    </>
  );
};

const Limit: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={470} at={0} style={lift}><ModelHead size={350} /></Put>
      {[1, 2].map((n) => <Put key={n} x={740} y={260 + n * 140} at={n === 1 ? say('might keep') : say('After two')} tilt={n === 1 ? -1 : 1} style={lift}><Entry w={320} h={112} size={60} colour={P.blue}>{`fix ${n}`}</Entry></Put>)}
      <Put x={1110} y={560} at={say('two fixes')} style={lift}><StopSign size={300} /></Put>
      <Put x={1560} y={600} at={say('a member of')} style={lift}><Staff size={430} /></Put>
      <Put x={1460} y={220} at={say('will confirm')} tilt={1}><Bubble size={52}>I'll confirm the price.</Bubble></Put>
      <Strip x={560} y={840} size={62} tone="red" tilt={-1} at={say('a limit as')}>set a limit</Strip>
    </>
  );
};

const Stricter: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1].map((i) => <Put key={i} x={250 + i * 240} y={440} at={say('every quote', i * 0.2 - 0.3)} tilt={i ? 1 : -2} style={lift}><Memo w={210} size={46} lines={[{ text: 'quote' }, { text: '€ …' }]} /></Put>)}
      <Thread from={[620, 440]} to={[720, 440]} bend={0} width={15} arrow at={say('every quote')} />
      <Put x={1000} y={440} at={0} style={lift}><CodeLaptop size={500} /></Put>
      <Put x={1000} y={400} at={say('run the check')} tilt={3} style={lift}><Calculator size={180} /></Put>
      <Put x={1370} y={500} at={say('before the', -0.3)} style={lift}><Barrier size={220} /></Put>
      <Put x={1640} y={470} at={say('customer sees')} style={lift}><Guest size={330} /></Put>
      <Strip x={960} y={830} size={66} tone="red" tilt={-1} at={say("you don't rely")}>your code always checks</Strip>
    </>
  );
};

const CantCheck: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={470} y={640} at={0} style={lift}><KitchenScale size={420} load={0} /></Put>
      <Put x={470} y={290} at={say('such as whether')} tilt={-1}><Bubble size={62}>So glad to help!</Bubble></Put>
      <Mark x={780} y={600} size={170} at={say('sounds friendly', 0.2)} />
      <Put x={1160} y={560} at={say('a second model')} style={lift}><ModelHead size={320} colour={P.leaf} /></Put>
      <Put x={1570} y={500} at={say('clear criteria', -0.2)} tilt={2} style={lift}><RowCard head="criteria" w={430} colour={P.leaf} rows={[{ k: 'friendly?' }, { k: 'names the problem?' }]} /></Put>
      <Strip x={1370} y={860} size={58} tone="red" tilt={-1} at={say('can help', -0.3)}>a second model call</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={470} at={0} style={lift}><ModelHead size={400} /></Put>
      <Put x={920} y={450} at={say('Yes, as long')} tilt={3} style={lift}><Calculator size={350} /></Put>
      <Thread from={[730, 450]} to={[630, 450]} bend={0} width={18} arrow at={say('comes from outside')} />
      <Put x={1480} y={350} at={say('a wrong total')} tilt={-1} style={lift}><Entry w={560} h={160} size={70} colour={P.green}>wrong total</Entry></Put>
      <Put x={1480} y={570} at={say('too little stock')} tilt={1} style={lift}><Entry w={560} h={160} size={70} colour={P.green}>too little stock</Entry></Put>
      <Strip x={960} y={870} size={70} tone="red" tilt={-1} at={say('too little stock', 0.3)}>news from outside</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1600} y={720} at={6} tilt={6} style={lift}><Calculator size={260} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Lunch, push: true },
  { Scene: Slip, ground: 'dark' },
  { Scene: CheckYourWork, ground: 'wood' },
  { Scene: NothingNew },
  { Scene: FailedTest, ground: 'night' },
  { Scene: SomethingNew, ground: 'map' },
  { Scene: AreYouSure },
  { Scene: CodeChecks, ground: 'blueprint' },
  { Scene: WrongQuote },
  { Scene: SayRight, ground: 'wood' },
  { Scene: AsTool, ground: 'night' },
  { Scene: Happened, ground: 'map' },
  { Scene: Limit },
  { Scene: Stricter, ground: 'blueprint' },
  { Scene: CantCheck, ground: 'wood' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 12.4',
  title: 'Can an agent ==check its own work?==',
  Art: () => <Motif />,
};
