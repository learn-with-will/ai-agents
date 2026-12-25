// AI Agents 9.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red cup is the motif: Sam's usual order. Sam is the Guest bust in every scene.
import type { FC } from 'react';
import {
  Bars, Bubble, CafeSet, CodeLaptop, Croissant, Cup, Database, EndCard, Globe, Guest, Half, lift, Mark, Memo, Missing, ModelHead, Notebook, P, Put,
  RowCard, Slip, Staff, StepCard, Strip, Thread, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={590} tilt={-3} style={lift}><Cup size={560} /></Put>;
const Usual: FC<{ w?: number; size?: number }> = ({ w = 460, size = 50 }) => <Memo w={w} size={size} colour={P.red} lines={[{ text: 'Sam:' }, { text: 'two oat lattes' }]} />;

const SamUsual: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={420} y={690} at={0} style={lift}><Guest size={460} /></Put>
      <Strip x={420} y={960} size={56} tone="ink" tilt={-1} at={6}>Sam</Strip>
      <Put x={830} y={800} at={say('two oat lattes')} style={lift}><Cup size={250} /></Put>
      <Put x={1100} y={800} at={say('two oat lattes', 0.3)} style={lift}><Cup size={250} /></Put>
      <Put x={1550} y={690} at={say('A barista')} style={lift}><Staff size={460} /></Put>
      <Put x={1480} y={300} at={say('learns that')} tilt={1}><Bubble size={70}>The usual?</Bubble></Put>
      <Strip x={1550} y={960} size={56} tone="red" tilt={1} at={say('within a week')}>within a week</Strip>
    </>
  );
};

const SameAgain: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={960} y={190} size={62} tone="cream" tilt={-1} at={say('starts with an empty')}>every chat starts empty</Strip>
      {(['Monday', 'Friday'] as const).map((d, i) => (
        <div key={d}>
          <Put x={510 + i * 900} y={520} at={i ? say('so on Friday') : 0} tilt={i ? 1.5 : -1.5} style={lift}>
            <div style={{ width: 660, height: 440, background: P.cream, borderTop: `84px solid ${i ? P.red : P.slate}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div style={{ position: 'absolute', top: -72, left: 30, color: P.cream, fontFamily: '"Playfair Display"', fontWeight: 900, fontSize: 50, lineHeight: 1.1 }}>{d}</div>
              <Bubble size={52} w={540} tone="blue">Hello! What can I get you?</Bubble>
            </div>
          </Put>
        </div>
      ))}
      <Strip x={960} y={880} size={64} tone="red" tilt={1} at={say('exactly as')}>exactly the same</Strip>
    </>
  );
};

const ShortTerm: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={500} at={0} style={lift}><ModelHead size={400} /></Put>
      <Put x={900} y={200} anchor="corner" at={say('everything said')} outAt={say("it's gone", 0.2)} style={lift}><Bars w={620} h={108} gap={12} size={50} items={[{ text: 'Two oat lattes, please.' }, { text: 'Anything else?', colour: P.blue }, { text: 'No, thanks.' }]} /></Put>
      <Thread from={[860, 380]} to={[650, 440]} bend={0.1} width={12} arrow at={say('right there')} outAt={say("it's gone", 0.2)} />
      <Put x={1210} y={380} at={say("it's gone", 0.4)} enter="fade"><Missing w={620} h={350} size={70} colour={P.slate}>gone</Missing></Put>
      <Slip x={1210} y={760} size={86} at={say('short-term memory')}>short-term memory</Slip>
    </>
  );
};

const LongTerm: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={440} at={0} style={lift}><CodeLaptop size={560} /></Put>
      <Strip x={400} y={690} size={54} tone="cream" tilt={-1} at={say('your program')}>your program</Strip>
      <Thread from={[700, 430]} to={[950, 430]} bend={0.1} tone="cream" width={13} arrow at={say('store it')} />
      <Put x={1140} y={430} at={say('in a file')} tilt={-2} style={lift}><Memo w={300} size={50} lines={[{ text: 'file' }, { text: '...' }]} /></Put>
      <Put x={1570} y={430} at={say('or a database')} style={lift}><Database size={340} colour={P.manilaDark} /></Put>
      <Slip x={1200} y={800} size={96} at={say('long-term memory')}>long-term memory</Slip>
    </>
  );
};

const ReadsText: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={470} at={0} style={lift}><Database size={320} colour={P.manilaDark} /></Put>
      <Put x={340} y={470} at={say('saves some text')} moveAt={say('puts it back')} to={[950, 470]} tilt={-1.5} style={lift}><Usual /></Put>
      <Strip x={900} y={740} size={48} tone="cream" tilt={-1} at={say('a later request')}>in a later request</Strip>
      <Thread from={[1200, 460]} to={[1360, 460]} bend={0} tone="cream" width={13} arrow at={say('the model reads')} />
      <Put x={1570} y={450} at={5} style={lift}><ModelHead size={350} /></Put>
      <Strip x={1560} y={740} size={48} tone="red" tilt={1} at={say('like anything else')}>it just reads</Strip>
    </>
  );
};

const Kinds: FC<{ on: [number, number, number] }> = ({ on }) => (
  <>
    {([['facts', 'Oat milk: Tuesdays', <Cup size={240} colour={P.slate} />], ['past events', 'No croissants at 8', <Croissant size={270} />], ['know-how', 'instructions + tools', <Wrench size={120} />]] as const).map(([name, text, art], i) => (
      <div key={name}>
        <Put x={390 + i * 570} y={420} at={i * 5 - 1} tilt={[-1, 1, -1][i]} style={lift}><StepCard name="" w={490} h={500} size={56} colour={P.stone}><Missing w={300} h={260} size={120} colour={P.stone}>?</Missing></StepCard></Put>
        <Put x={390 + i * 570} y={420} at={on[i]} tilt={[-1, 1, -1][i]} enter="fade"><StepCard name={name} w={490} h={500} size={56} colour={P.red}>{art}</StepCard></Put>
        <Strip x={390 + i * 570} y={790} size={36} tone="ink" tilt={i % 2 ? 1 : -1} at={on[i] < 0 ? -1 : on[i] + 12}>{text}</Strip>
      </div>
    ))}
  </>
);
const Never = 100_000;
const Facts: FC = () => {
  const say = useSay();
  return (
    <>
      <Kinds on={[say('There are facts'), Never, Never]} />
      <Strip x={960} y={930} size={56} tone="red" tilt={-1} at={say('three kinds')}>3 kinds of memory</Strip>
    </>
  );
};
const Events: FC = () => {
  const say = useSay();
  return <Kinds on={[-1, say('past events'), say('how to do things')]} />;
};

const Care: FC = () => {
  const say = useSay();
  const rows: [string, string, string, string, string][] = [['fact', 'A fact', 'update it', 'so you update', P.red], ['events', 'Events pile up', 'clear out old ones', 'so old ones', P.blue], ['know-how', 'and a new', 'review changes', 'should be reviewed', P.leaf]];
  return (
    <>
      {rows.map(([name, a, verb, b, c], i) => (
        <div key={name}>
          <Put x={480} y={250 + i * 270} at={i ? say(a) : 0} tilt={[-1.5, 1, -1][i]} style={lift}><Bars w={560} h={150} size={76} items={[{ text: name, colour: c }]} /></Put>
          <Thread from={[790, 250 + i * 270]} to={[1010, 250 + i * 270]} bend={0} tone="cream" width={13} arrow at={say(b)} />
          <Strip x={1410} y={250 + i * 270} size={58} tone="cream" tilt={[1, -1, 1][i]} at={say(b, 0.15)}>{verb}</Strip>
        </div>
      ))}
    </>
  );
};

const CodeLoads: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={420} at={0} style={lift}><Guest size={400} /></Put>
      <Strip x={360} y={690} size={52} tone="cream" tilt={-1} at={say("When Sam's")}>Sam is back</Strip>
      <Thread from={[570, 420]} to={[690, 420]} bend={0} tone="cream" width={12} arrow at={say('your code can')} />
      <Put x={930} y={440} at={say('your code can', -0.2)} style={lift}><CodeLaptop size={440} /></Put>
      <Strip x={930} y={690} size={52} tone="cream" tilt={1} at={say('look up')}>your code</Strip>
      <Thread from={[1160, 420]} to={[1260, 420]} bend={0} tone="cream" width={12} arrow at={say('add it to')} />
      <Put x={1530} y={440} at={say('look up')} tilt={1.5} style={lift}><RowCard head="instructions" w={500} rows={[{ k: 'who you are' }, { k: 'usual order', v: 'two oat lattes', at: say('add it to'), mark: true }]} /></Put>
      <Strip x={960} y={890} size={60} tone="red" tilt={-1} at={say('add it to', 0.4)}>loaded at the start</Strip>
    </>
  );
};

const AgentLooks: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={470} at={0} style={lift}><ModelHead size={390} /></Put>
      <Thread from={[620, 460]} to={[800, 460]} bend={0.1} width={13} arrow at={say('a tool that')} />
      <Put x={940} y={460} at={say('a tool that', -0.2)} tilt={10} style={lift}><Wrench size={190} /></Put>
      <Thread from={[1090, 460]} to={[1270, 460]} bend={0.1} width={13} arrow at={say('reads its notes')} />
      <Put x={1500} y={460} at={say('reads its notes')} tilt={2} style={lift}><Notebook size={360} label="notes" /></Put>
      <Strip x={440} y={840} size={58} tone="ink" tilt={-1} at={say('it decides')}>it decides</Strip>
      <Strip x={1330} y={840} size={58} tone="red" tilt={1} at={say('now and then')}>only now and then</Strip>
    </>
  );
};

const MoreMemory: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        {Array.from({ length: 12 }, (_, i) => <Put key={i} x={250 + (i % 3) * 230} y={260 + Math.floor(i / 3) * 145} at={i * 3} tilt={(i * 31) % 18 - 9} style={lift}><Memo w={230} size={32} colour={i % 4 === 1 ? P.red : P.stone} lines={[{ text: ['a fact', 'old fact', 'an event', 'a wish'][i % 4], strikeAt: i % 4 === 1 ? say('will be wrong') : undefined }]} /></Put>)}
        <Strip x={480} y={900} size={62} tone="red" tilt={-1} at={say('will be wrong')}>some are wrong</Strip>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1440} y={350} at={say('But every memory')} tilt={-1.5} style={lift}><Usual w={520} size={56} /></Put>
        <Put x={1440} y={620} at={say('But every memory', 0.3)} tilt={1.5} style={lift}><Memo w={520} size={56} lines={[{ text: 'Oat milk:' }, { text: 'Tuesdays' }]} /></Put>
        <Strip x={1430} y={900} size={50} tone="ink" tilt={1} at={say('takes up context')}>a few current facts</Strip>
      </Half>
    </>
  );
};

const Worth: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={370} at={0} tilt={-1.5} style={lift}><Usual w={640} size={66} /></Put>
      <Mark x={520} y={620} ok size={180} at={say('is fine')} />
      <Strip x={520} y={820} size={64} tone="red" tilt={-1} at={say('if Sam agrees')}>if Sam agrees</Strip>
      <Put x={1400} y={370} at={say('Delivery days')} tilt={1.5} style={lift}><Memo w={640} size={66} lines={[{ text: 'Oat milk:' }, { text: 'Tuesdays' }]} /></Put>
      <Mark x={1400} y={620} ok size={180} at={say('are fine too')} />
      <Strip x={1400} y={820} size={64} tone="cream" tilt={1} at={say('own information')}>the café's own</Strip>
    </>
  );
};

const LeaveOut: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={420} at={0} tilt={-3} style={lift}><div style={{ width: 600, height: 370, borderRadius: 28, background: P.steel, position: 'relative' }}><div style={{ position: 'absolute', top: 60, width: '100%', height: 74, background: P.ink }} /><div style={{ position: 'absolute', left: 44, bottom: 56, color: P.cream, fontFamily: '"JetBrains Mono"', fontWeight: 700, fontSize: 52 }}>•••• •••• ••••</div></div></Put>
      <Mark x={520} y={440} size={280} at={say('stay out')} />
      <Strip x={520} y={780} size={62} tone="red" tilt={-1} at={say('stay out')}>never stored</Strip>
      <Put x={1400} y={420} at={say('something forgotten', -0.4)} tilt={2} style={lift}><Memo w={620} size={62} colour={P.red} lines={[{ text: 'Sam:', strikeAt: say('you delete') }, { text: 'two oat lattes', strikeAt: say('you delete', 0.15) }]} /></Put>
      <Strip x={1400} y={780} size={62} tone="cream" tilt={1} at={say('you delete')}>deleted</Strip>
    </>
  );
};

const Allergies: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={400} at={0} tilt={-2} style={lift}><Memo w={600} size={62} colour={P.stone} lines={[{ text: 'Old note:' }, { text: 'no allergies' }]} /></Put>
      <Mark x={480} y={600} size={160} at={say('never relies')} />
      <Strip x={480} y={780} size={56} tone="ink" tilt={-1} at={say('An outdated')}>may be out of date</Strip>
      <Thread from={[830, 420]} to={[1130, 460]} bend={0.1} width={13} arrow at={say('sends the question')} />
      <Put x={1430} y={500} at={say('sends the question', -0.2)} style={lift}><Staff size={500} /></Put>
      <Strip x={1430} y={860} size={62} tone="red" tilt={1} at={say('to the staff')}>ask every time</Strip>
    </>
  );
};

const AskFirst: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={640} at={0} style={lift}><Staff size={440} /></Put>
      <Put x={560} y={240} at={say('tell your customers')} tilt={-1}><Bubble size={62}>May I save your usual?</Bubble></Put>
      <Put x={960} y={640} at={say('ask them')} style={lift}><Guest size={440} /></Put>
      <Strip x={960} y={920} size={54} tone="ink" tilt={-1} at={say('ask them')}>ask first</Strip>
      <Put x={1540} y={490} at={say('The law')} style={lift}><Globe size={400} /></Put>
      <Strip x={1500} y={850} size={52} tone="red" tilt={1} at={say('check the rules')}>check the rules</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={560} at={0} tilt={-2} style={lift}><StepCard name="Sam's usual" w={680} h={620} size={76} colour={P.red}><Cup size={440} /></StepCard></Put>
      <Strip x={1385} y={350} size={54} tone="ink" tilt={-1} at={say('A few current')}>a few current facts</Strip>
      <Strip x={1385} y={530} size={54} tone="ink" tilt={1} at={say('your permission')}>with permission</Strip>
      <Strip x={1385} y={710} size={54} tone="red" tilt={-1} at={say('and deleted')}>deleted on request</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={720} at={6} tilt={-3} style={lift}><Cup size={380} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif, still: 6.5 },
  { Scene: SamUsual, push: true, still: 7.6 },
  { Scene: SameAgain, ground: 'wood', still: 9.7 },
  { Scene: ShortTerm, still: 10.4 },
  { Scene: LongTerm, ground: 'blueprint', still: 9.3 },
  { Scene: ReadsText, ground: 'night', still: 9.4 },
  { Scene: Facts, still: 9.5 },
  { Scene: Events, still: 9.3 },
  { Scene: Care, ground: 'wood', still: 10.5 },
  { Scene: CodeLoads, ground: 'blueprint', still: 9.4 },
  { Scene: AgentLooks, ground: 'map', still: 8.2 },
  { Scene: MoreMemory, still: 9.6 },
  { Scene: Worth, ground: 'wood', still: 10.5 },
  { Scene: LeaveOut, ground: 'dark', still: 6.3 },
  { Scene: Allergies, still: 9.9 },
  { Scene: AskFirst, ground: 'map', still: 9.9 },
  { Scene: Answer, still: 8.4 },
  { Scene: Next, ground: 'night', still: 6.0 },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 9.1',
  title: 'What should an agent ==remember about you?==',
  Art: () => <Motif />,
};
