// AI Agents 7.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red cookie cutter is the motif: it is the schema, and a cookie is an answer in that shape.
import type { FC } from 'react';
import {
  Barrier, Bubble, CafeSet, Checklist, CodeLaptop, Cookie, CookieCutter, EndCard, Envelope, Figure, Guest, Half, lift, Magnifier, Mark, Missing,
  ModelHead, P, Put, RowCard, Signpost, Slip, Strike, Strip, Thread, Till, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={570} tilt={8} style={lift}><CookieCutter size={500} /></Put>;
/** Sam's order, once it has the shape. */
const SamsOrder: FC<{ w?: number }> = ({ w = 460 }) => (
  <RowCard head="Order" w={w} rows={[{ k: 'customer name', v: 'Sam' }, { k: 'lines', v: <>2 flat white<br />1 croissant</> }, { k: 'pickup time', v: '8:30' }]} />
);

const Email: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={390} y={790} at={say('by email', -0.3)} tilt={-3} style={lift}><Envelope size={470} /></Put>
      <Put x={1400} y={800} at={3} style={lift}><Guest size={400} /></Put>
      <Put x={1440} y={330} at={say('for two flat', -0.3)} tilt={1}><Bubble size={52} w={720}>Two flat whites and a croissant for 8:30, please!</Bubble></Put>
      <Strip x={1400} y={955} size={50} tone="red" tilt={-1} at={say('Sam writes')}>Sam</Strip>
    </>
  );
};

const TillCant: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={330} at={0} tilt={-3} style={lift}><Envelope size={400} /></Put>
      <Thread from={[350, 460]} to={[380, 580]} bend={0} tone="cream" width={12} arrow at={say('straight away')} />
      <Put x={400} y={780} at={5} style={lift}><Till size={420} /></Put>
      <Mark x={690} y={720} size={170} at={say("the till can't")} />
      <Put x={1340} y={440} at={say('It needs', -0.2)} tilt={1.5} style={lift}><RowCard head="the till needs" w={740} rows={[{ k: 'a name', at: say('a name') }, { k: 'a list of items', at: say('a list of items') }, { k: 'a time', at: say('and a time') }]} /></Put>
      <Strip x={1340} y={890} size={56} tone="red" tilt={-1} at={say('always in the same')}>always the same shape</Strip>
    </>
  );
};

const AskNicely: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={620} at={0} style={lift}><ModelHead size={380} /></Put>
      <Put x={435} y={240} at={say('answer in JSON', -0.3)} tilt={-1.5}><Bubble size={64} tone="blue">Answer in JSON.</Bubble></Put>
      {[0, 1, 2].map((i) => (
        <div key={i}>
          <Put x={950 + i * 340} y={430 + i * 90} at={say('most of the time', -0.2 + i * 0.3)} tilt={i - 1} style={lift}><RowCard head="order" w={300} rows={[{ k: 'name' }, { k: 'items' }, { k: 'time' }]} /></Put>
          <Mark x={1060 + i * 340} y={660 + i * 90} ok size={120} at={say('most of the time', 0.1 + i * 0.3)} />
        </div>
      ))}
    </>
  );
};

const OneDay: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={260} at={say('a reply opens', -0.3)} tilt={-1}><Bubble size={62}>Sure! Here's the order:</Bubble></Put>
      <Put x={420} y={690} at={0} style={lift}><ModelHead size={320} /></Put>
      <Put x={1010} y={640} at={say('or a field', -0.2)} tilt={1.5} style={lift}><RowCard head="order" w={460} rows={[{ k: 'name' }, { k: 'items' }]} /></Put>
      <Put x={1010} y={850} at={say('is missing')}><Missing w={440} h={110} size={48}>time?</Missing></Put>
      <Put x={1560} y={560} at={say('your code fails', -0.4)} style={lift}><Till size={390} /></Put>
      <Mark x={1560} y={560} size={260} at={say('your code fails')} />
      <Strip x={1570} y={850} size={46} tone="red" tilt={-1} at={say('the lunch rush')}>at lunch, too</Strip>
    </>
  );
};

const TheShape: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={480} at={0} tilt={-6} style={lift}><CookieCutter size={560} /></Put>
      <Strip x={520} y={870} size={64} tone="cream" tilt={-1} at={say('a schema')}>a schema</Strip>
      <Thread from={[850, 480]} to={[1090, 480]} bend={0} tone="cream" width={13} arrow at={say("The model's answer")} />
      <Put x={1410} y={480} at={say("The model's answer", 0.2)} tilt={4} style={lift}><Cookie size={510} /></Put>
      <Strip x={1410} y={870} size={64} tone="red" tilt={1} at={say('has to follow')}>an answer that fits</Strip>
    </>
  );
};

const Describe: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={490} y={440} at={0} style={lift}><CodeLaptop size={660} /></Put>
      <Strip x={490} y={800} size={60} tone="cream" tilt={-1} at={say('In Python')}>in Python</Strip>
      <Put x={1410} y={400} at={say('as a class', -0.2)} tilt={1.5} style={lift}><RowCard head="Order" w={620} rows={[{ k: '' }, { k: '' }, { k: '' }]} /></Put>
      <Slip x={1410} y={830} size={100} at={say('called Pydantic')}>Pydantic</Slip>
    </>
  );
};

const AnOrder: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={500} at={0} tilt={-1} style={lift}><RowCard head="Order" w={800} rows={[{ k: 'customer name', v: 'text, or nothing', at: say('a customer name') }, { k: 'pickup time', v: 'text, or nothing', at: say('a pickup time') }, { k: 'lines', v: 'a list of these', at: say('some lines') }]} /></Put>
      <Thread from={[975, 720]} to={[1140, 560]} bend={-0.15} width={12} arrow at={say('and each line')} />
      <Put x={1470} y={490} at={say('and each line', 0.1)} tilt={1.5} style={lift}><RowCard head="line" w={600} rows={[{ k: 'item', v: 'flat white', at: say('an item') }, { k: 'quantity', v: '2', at: say('how many of it') }]} /></Put>
    </>
  );
};

const NoName: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={530} y={400} at={0} tilt={-1.5} style={lift}><RowCard head="Order" w={640} rows={[{ k: 'customer name', v: 'null', at: say('null'), mark: true }, { k: 'lines' }]} /></Put>
      <Mark x={830} y={600} ok size={170} at={say('null', 0.3)} />
      <Strip x={530} y={790} size={62} tone="ink" tilt={-1} at={say('which means')}>nothing given</Strip>
      <Put x={1400} y={260} at={say('That beats')} tilt={1.5} style={lift}><RowCard head="Order" w={600} colour={P.steel} rows={[{ k: 'lines' }]} /></Put>
      <Put x={1400} y={480} at={say('a field')}><Missing w={600} h={150} size={56} colour={P.ink}>a name?</Missing></Put>
      <Mark x={1690} y={600} size={150} at={say('sometimes missing')} />
      <Strip x={1400} y={790} size={62} tone="red" tilt={1} at={say('sometimes missing')}>sometimes missing</Strip>
    </>
  );
};

const SendIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={320} at={say('the message', -0.3)} tilt={-3} style={lift}><Envelope size={380} /></Put>
      <Put x={330} y={740} at={say('and the schema')} tilt={6} style={lift}><CookieCutter size={330} /></Put>
      <Thread from={[560, 340]} to={[770, 460]} bend={0.1} width={12} arrow at={say('go to the model')} />
      <Thread from={[530, 720]} to={[770, 600]} bend={-0.1} width={12} arrow at={say('go to the model', 0.15)} />
      <Put x={950} y={530} at={2} style={lift}><ModelHead size={300} /></Put>
      <Thread from={[1130, 530]} to={[1230, 530]} bend={0} width={12} arrow at={say("and Sam's order", -0.2)} />
      <Put x={1520} y={490} at={say("and Sam's order")} tilt={1.5} style={lift}><SamsOrder w={540} /></Put>
      <Strip x={1520} y={890} size={54} tone="red" tilt={-1} at={say('in the shape')}>in your shape</Strip>
    </>
  );
};

const CheckIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={450} at={0} tilt={-1.5} style={lift}><SamsOrder w={680} /></Put>
      <Put x={810} y={650} at={say('checks the answer')} style={lift}><Magnifier size={420} colour={P.manila} /></Put>
      <Mark x={290} y={870} ok size={180} at={say('on your side', -0.2)} />
      <Strip x={620} y={960} size={58} tone="cream" tilt={-1} at={say('on your side')}>your side</Strip>
      <Thread from={[1010, 420]} to={[1170, 420]} bend={0} tone="cream" width={13} arrow at={say('and turns it')} />
      <Put x={1480} y={440} at={say('and turns it', 0.2)} style={lift}><CodeLaptop size={560} /></Put>
      <Strip x={1480} y={760} size={62} tone="red" tilt={1} at={say('your code can use')}>ready to use</Strip>
    </>
  );
};

const Fewer: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={420} at={0} tilt={-5} style={lift}><Cookie size={430} /></Put>
        <Strip x={480} y={800} size={56} tone="cream" tilt={-1} at={say('skip that check')}>no checks needed</Strip>
        <Strike x={480} y={800} w={740} tilt={-2} at={say('You do need')} />
      </Half>
      <Half side="right" kind="paper">
        <Checklist x={1440} y={430} w={760} size={62} tilt={1} at={say('You do need', -0.2)} items={[{ text: 'brackets', ok: true, at: say('You do need', 0.2) }, { text: 'field names', ok: true, at: say('fewer checks') }, { text: 'makes sense?', at: say("a schema can't") }]} />
        <Strip x={1440} y={800} size={56} tone="red" tilt={-1} at={say('promise everything')}>still your job</Strip>
      </Half>
    </>
  );
};

const RuleIgnored: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={420} at={0} tilt={-1.5} style={lift}><RowCard head="your rule" w={640} rows={[{ k: 'quantity', v: '1 or more', at: say('a limit on', -0.3), mark: true }]} /></Put>
      <Put x={1100} y={600} at={say('a limit on')} style={lift}><Barrier size={380} lift={1} /></Put>
      <Put x={1550} y={510} at={say('and with some')} style={lift}><ModelHead size={340} /></Put>
      <Strip x={480} y={740} size={52} tone="cream" tilt={-1} at={say('not every provider')}>not every provider</Strip>
      <Strip x={1500} y={850} size={62} tone="red" tilt={1} at={say('may still ignore')}>may be ignored</Strip>
    </>
  );
};

const CutOff: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={420} at={0} outAt={say('cut off')} style={lift}><Cookie size={440} /></Put>
      <Put x={500} y={420} at={say('cut off')} enter="fade" style={lift}><Cookie size={440} broken /></Put>
      <Strip x={500} y={780} size={64} tone="ink" tilt={-1} at={say('cut off')}>cut off</Strip>
      <Put x={1090} y={420} at={say('or refused')}><Missing w={420} h={400} size={66} colour={P.ink}>nothing</Missing></Put>
      <Strip x={1090} y={780} size={64} tone="ink" tilt={1} at={say('or refused')}>refused</Strip>
      <Put x={1590} y={420} at={say('So decide', -0.2)} style={lift}><CodeLaptop size={420} /></Put>
      <Strip x={1590} y={780} size={62} tone="red" tilt={-1} at={say('your code does')}>then what?</Strip>
    </>
  );
};

const WrongValue: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={470} at={0} tilt={-5} style={lift}><Cookie size={560} text="400" /></Put>
      <Strip x={480} y={880} size={64} tone="cream" tilt={-1} at={3}>right shape</Strip>
      <Figure x={1370} y={410} to={400} at={say('four hundred')} size={420} />
      <Strip x={1130} y={720} size={64} tone="cream" tilt={-1} at={say('perfectly valid')}>valid</Strip>
      <Strip x={1560} y={720} size={64} tone="red" tilt={1} at={say('whether or not')}>but right?</Strip>
    </>
  );
};

const OatMilk: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={530} y={250} at={say('that only asked')} tilt={-1}><Bubble size={62}>Do you have oat milk?</Bubble></Put>
      <Put x={380} y={690} at={0} style={lift}><Guest size={400} /></Put>
      <Put x={890} y={620} at={say('The schema only')} tilt={8} style={lift}><CookieCutter size={320} /></Put>
      <Thread from={[1060, 600]} to={[1200, 540]} bend={0.1} width={12} arrow at={say('so the model')} />
      <Put x={1500} y={480} at={say('so the model', 0.2)} tilt={1.5} style={lift}><RowCard head="Order" w={540} rows={[{ k: 'item', v: 'oat milk', at: say('for one oat') }, { k: 'quantity', v: '1', at: say('for one oat', 0.2) }]} /></Put>
      <Mark x={1740} y={730} size={170} at={say('oat milk.', 0.2)} />
    </>
  );
};

const WayOut: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={520} at={0} style={lift}><Signpost size={600} left="order" right="other" /></Put>
      <Strip x={480} y={950} size={56} tone="ink" tilt={-1} at={say('sort them')}>sort them first</Strip>
      <Strip x={910} y={380} size={56} tone="cream" tilt={2} at={say('or give the schema', -0.1)}>or</Strip>
      <Put x={1430} y={480} at={say('or give the schema')} tilt={1.5} style={lift}><RowCard head="Reply" w={740} rows={[{ k: 'an order' }, { k: 'or', v: "this isn't an order", at: say("this isn't", -0.1), mark: true }]} /></Put>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={440} at={-1} tilt={-6} style={lift}><CookieCutter size={480} /></Put>
      <Strip x={420} y={800} size={62} tone="ink" tilt={-1} at={say('Send a schema')}>send a schema</Strip>
      <Thread from={[700, 440]} to={[900, 440]} bend={0.1} width={13} arrow at={say('with the request')} />
      <Put x={1160} y={440} at={say('with the request', 0.2)} tilt={4} style={lift}><Cookie size={400} /></Put>
      <Put x={1290} y={530} at={say('and check')} style={lift}><Magnifier size={460} colour={P.slate} /></Put>
      <Mark x={1650} y={420} ok size={220} at={say('what comes back')} />
      <Strip x={1330} y={860} size={62} tone="red" tilt={1} at={say('and check')}>check the answer</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={650} at={6} tilt={8} style={lift}><CookieCutter size={380} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Email, push: true },
  { Scene: TillCant, ground: 'wood' },
  { Scene: AskNicely },
  { Scene: OneDay, ground: 'dark' },
  { Scene: TheShape, ground: 'night' },
  { Scene: Describe, ground: 'blueprint' },
  { Scene: AnOrder },
  { Scene: NoName, ground: 'map' },
  { Scene: SendIt },
  { Scene: CheckIt, ground: 'wood' },
  { Scene: Fewer },
  { Scene: RuleIgnored, ground: 'blueprint' },
  { Scene: CutOff },
  { Scene: WrongValue, ground: 'night' },
  { Scene: OatMilk, still: 9.4 },
  { Scene: WayOut, ground: 'map' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 7.1',
  title: 'How do you get answers ==code can read?==',
  Art: () => <Motif />,
};
