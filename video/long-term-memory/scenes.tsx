// AI Agents 9.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red folder is the motif: the notes the agent keeps itself. The laptop is your code; the regular is the Guest bust.
import type { FC } from 'react';
import {
  Barrier, Bubble, CafeSet, CodeLaptop, Cup, EndCard, Guest, lift, LoyaltyCard, Magnifier, Mark, Memo, Missing, ModelHead, Notebook, NoteFolder, P, Put,
  Question, RowCard, Staff, Strip, Thread, ToolLabel, useSay, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1510} y={590} tilt={-3} style={lift}><NoteFolder size={580} /></Put>;
const Usual: FC<{ w?: number; size?: number; strikeAt?: number }> = ({ w = 520, size = 54, strikeAt }) => <Memo w={w} size={size} colour={P.blue} lines={[{ text: 'cust-0042', strikeAt }, { text: 'two oat lattes', strikeAt }]} />;

const OneFact: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={380} y={690} at={0} style={lift}><Guest size={450} /></Put>
      <Put x={760} y={800} at={say('two oat lattes')} style={lift}><Cup size={230} colour={P.slate} /></Put>
      <Put x={1010} y={800} at={say('two oat lattes', 0.3)} style={lift}><Cup size={230} colour={P.slate} /></Put>
      <Put x={1500} y={350} at={say('one small fact')} tilt={1.5} style={lift}><Memo w={560} size={60} colour={P.blue} lines={[{ text: 'usual:' }, { text: 'two oat lattes' }]} /></Put>
      <Put x={1500} y={730} at={say('your own code')} style={lift}><CodeLaptop size={460} /></Put>
      <Strip x={1500} y={960} size={52} tone="red" tilt={-1} at={say('look after')}>your code keeps it</Strip>
    </>
  );
};

const IfAgree: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={270} at={0} tilt={-1}><Bubble size={74}>Yes, save it.</Bubble></Put>
      <Thread from={[750, 280]} to={[980, 280]} bend={0.1} width={13} arrow at={say('only if')} />
      <Put x={1330} y={290} at={say('only if')} tilt={1.5} style={lift}><Usual w={600} size={58} /></Put>
      <Mark x={1720} y={300} ok size={150} at={say('customer agrees')} />
      <Put x={420} y={720} at={say('If they say no', -0.3)} tilt={1}><Bubble size={74}>No, thanks.</Bubble></Put>
      <Thread from={[750, 730]} to={[980, 730]} bend={0.1} width={13} arrow at={say('nothing gets')} />
      <Put x={1330} y={730} at={say('nothing gets')}><Missing w={600} h={260} size={66} colour={P.slate}>nothing saved</Missing></Put>
    </>
  );
};

const ANumber: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={430} at={0} tilt={-3} style={lift}><LoyaltyCard w={700} /></Put>
      <Strip x={520} y={790} size={60} tone="red" tilt={-1} at={say('a customer number')}>a number, no name</Strip>
      <Put x={1230} y={440} at={say('Names repeat', -0.2)} style={lift}><Guest size={340} /></Put>
      <Put x={1600} y={440} at={say('Names repeat')} style={lift}><Guest size={340} colour={P.green} /></Put>
      {[1230, 1600].map((x, i) => <Strip key={x} x={x} y={650} size={56} tone="cream" tilt={i ? 1 : -1} at={say('Names repeat', 0.2)}>Sam</Strip>)}
      <Strip x={1415} y={830} size={60} tone="ink" tilt={1} at={say('gives less away')}>gives less away</Strip>
    </>
  );
};

const BackAgain: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={420} at={0} tilt={-3} style={lift}><LoyaltyCard w={460} /></Put>
      <Thread from={[610, 420]} to={[720, 420]} bend={0} tone="cream" width={12} arrow at={say('your code looks')} />
      <Put x={960} y={440} at={say('your code looks', -0.2)} style={lift}><CodeLaptop size={450} /></Put>
      <Thread from={[1200, 420]} to={[1290, 420]} bend={0} tone="cream" width={12} arrow at={say('adds the usual')} />
      <Put x={1555} y={440} at={say('before the chat')} tilt={1.5} style={lift}><RowCard head="instructions" w={490} rows={[{ k: 'who you are' }, { k: 'usual order', v: 'two oat lattes', at: say('adds the usual'), mark: true }]} /></Put>
      <Strip x={960} y={820} size={62} tone="red" tilt={-1} at={say('before the chat')}>before the chat starts</Strip>
    </>
  );
};

const Caution: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={500} at={0} style={lift}><ModelHead size={420} /></Put>
      <Put x={1250} y={490} at={3} tilt={1} style={lift}><RowCard head="usual order" w={780} rows={[{ k: 'do', v: 'offer it', at: say('Offer this') }, { k: 'then', v: 'confirm it first', at: say('but confirm'), mark: true }, { k: 'never', v: 'rely on it for allergies', at: say('never rely') }]} /></Put>
      <Thread from={[830, 480]} to={[695, 480]} bend={0} tone="cream" width={13} arrow at={say('advice for')} />
    </>
  );
};

const ForgetMe: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={640} at={0} style={lift}><Guest size={480} /></Put>
      <Put x={560} y={240} at={4} tilt={-1}><Bubble size={70}>Please forget me.</Bubble></Put>
      <Put x={1390} y={440} at={2} tilt={1.5} style={lift}><Usual w={660} size={66} strikeAt={say('a single call')} /></Put>
      <Strip x={1390} y={790} size={70} tone="red" tilt={-1} at={say('deletes everything')}>all deleted</Strip>
    </>
  );
};

const Looser: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={430} y={300} at={0} tilt={-3} style={lift}><Memo w={580} size={46} lines={[{ text: 'Which day does' }, { text: 'the supplier come?' }]} /></Put>
      <Put x={420} y={660} at={say('like which day')} tilt={3} style={lift}><Memo w={520} size={46} lines={[{ text: 'Who opens up' }, { text: 'in the morning?' }]} /></Put>
      <Strip x={400} y={900} size={54} tone="cream" tilt={-1} at={say("don't fit one form")}>no single form</Strip>
      <Put x={990} y={480} at={say('so the agent')} style={lift}><ModelHead size={330} /></Put>
      <Thread from={[1180, 470]} to={[1290, 470]} bend={0} tone="cream" width={12} arrow at={say('take its own')} />
      <Put x={1550} y={480} at={say('take its own')} tilt={-2} style={lift}><NoteFolder size={440} /></Put>
      <Strip x={1500} y={820} size={60} tone="red" tilt={1} at={say('own notes')}>its own notes</Strip>
    </>
  );
};

const ThreeTools: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={510} at={0} tilt={-2} style={lift}><NoteFolder size={600} /></Put>
      {(['list', 'read', 'write'] as const).map((t, i) => (
        <div key={t}>
          <Put x={1040 + i * 310} y={440} at={say('three tools', i * 0.15)} tilt={8} style={lift}><Wrench size={170} /></Put>
          <Strip x={1040 + i * 310} y={760} size={56} tone={i === 2 ? 'red' : 'cream'} tilt={i % 2 ? 1 : -1} at={say(['list its notes', 'read one', 'write one'][i])}>{t}</Strip>
        </div>
      ))}
    </>
  );
};

const MayGoIn: FC = () => {
  const say = useSay();
  const rows: [string, string, boolean][] = [['suppliers', 'Suppliers', true], ['café routines', 'routines are', true], ["today's date", "with today's", true], ['personal details', 'nothing personal', false]];
  return (
    <>
      <Put x={480} y={510} at={0} tilt={-2} style={lift}><ToolLabel w={640} rows={4} lines={[{ text: 'write a note', mark: true }]} /></Put>
      {rows.map(([t, p, ok], i) => (
        <div key={t}>
          <Strip x={1250} y={220 + i * 190} size={54} tone={ok ? 'ink' : 'red'} tilt={i % 2 ? 1 : -1} at={say(p)}>{t}</Strip>
          <Mark x={1710} y={220 + i * 190} ok={ok} size={130} at={say(p, 0.3)} />
        </div>
      ))}
    </>
  );
};

const Milk: FC<{ w?: number; size?: number }> = ({ w = 440, size = 52 }) => <Memo w={w} size={size} lines={[{ text: 'Oat milk:' }, { text: 'Tuesdays', mark: true }]} />;

const Tuesdays: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={370} y={680} at={0} style={lift}><Staff size={460} /></Put>
      <Put x={640} y={240} at={say('Someone on')} tilt={-1}><Bubble size={56} w={840}>From now on, oat milk arrives on Tuesdays instead of Mondays.</Bubble></Put>
      <Put x={1420} y={330} at={say('instead of Mondays')} moveAt={say('wrote that down')} outAt={say('wrote that down', 0.55)} to={[1420, 470]} tilt={1.5} style={lift}><Milk /></Put>
      <Put x={1420} y={740} at={4} style={lift}><NoteFolder size={560}><div /></NoteFolder></Put>
      <Put x={1420} y={740} at={say('wrote that down', 0.5)} enter="fade"><NoteFolder size={560}><Milk /></NoteFolder></Put>
      <Strip x={835} y={740} size={50} tone="red" tilt={-1} at={say('wrote that down')}>written down</Strip>
    </>
  );
};

const NewChat: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={390} y={500} at={0} tilt={-2} style={lift}><Notebook size={400} label="empty" /></Put>
      <Strip x={390} y={860} size={56} tone="cream" tilt={-1} at={say('knew nothing')}>knows nothing</Strip>
      <Put x={1240} y={240} at={say('asked which day')} tilt={1}><Bubble size={60}>Which day does the oat milk come?</Bubble></Put>
      <Put x={1150} y={630} at={6} style={lift}><ModelHead size={380} /></Put>
      <Put x={1520} y={620} at={say('the oat milk')}><Question size={210} /></Put>
    </>
  );
};

const FoundIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={600} at={say('The folder was')} tilt={-2} style={lift}><Notebook size={300} colour={P.slate} label="chat 1" /></Put>
      <Put x={960} y={600} at={0} style={lift}><NoteFolder size={500}><Milk w={340} size={42} /></NoteFolder></Put>
      <Put x={1590} y={600} at={say('The folder was', 0.2)} tilt={2} style={lift}><Notebook size={300} colour={P.slate} label="chat 2" /></Put>
      <Thread from={[510, 600]} to={[680, 600]} bend={0} tone="cream" width={13} arrow at={say('the only thing')} />
      <Thread from={[1230, 600]} to={[1410, 600]} bend={0} tone="cream" width={13} arrow at={say('the only thing', 0.3)} />
      <Put x={1390} y={220} at={say('answered Tuesday')} tilt={1}><Bubble size={70}>On Tuesdays.</Bubble></Put>
      <Strip x={960} y={910} size={60} tone="red" tilt={-1} at={say('conversations shared')}>all they share</Strip>
    </>
  );
};

const Sneaky: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={560} at={0} tilt={-2} style={lift}><NoteFolder size={500} /></Put>
      <Put x={960} y={260} at={say('the file name', -0.2)} tilt={-1} style={lift}><div style={{ background: P.cream, color: P.ink, fontFamily: '"JetBrains Mono"', fontWeight: 700, fontSize: 66, padding: '22px 36px' }}>../cafe/shop.py</div></Put>
      <Thread from={[700, 560]} to={[1130, 580]} bend={0.12} width={14} arrow at={say('reach files')} />
      <Put x={1450} y={600} at={say('outside the folder', -0.3)} style={lift}><CodeLaptop size={540} /></Put>
      <Strip x={1450} y={890} size={60} tone="red" tilt={1} at={say("your shop's")}>your shop's code</Strip>
      <Strip x={420} y={890} size={60} tone="cream" tilt={-1} at={say('outside the folder')}>out of the folder</Strip>
    </>
  );
};

const NameTag: FC<{ children: string }> = ({ children }) => <div style={{ background: P.cream, color: P.ink, fontFamily: '"JetBrains Mono"', fontWeight: 700, fontSize: 54, padding: '18px 30px', whiteSpace: 'nowrap' }}>{children}</div>;
const CheckPath: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={430} y={330} at={0} tilt={-1} style={lift}><NameTag>suppliers.md</NameTag></Put>
      <Put x={430} y={660} at={5} tilt={1} style={lift}><NameTag>../cafe/shop.py</NameTag></Put>
      <Thread from={[660, 330]} to={[1200, 420]} bend={0.1} tone="cream" width={13} arrow at={say('really leads')} />
      <Mark x={940} y={220} ok size={140} at={say('really leads', 0.4)} />
      <Put x={930} y={690} at={say('and refuses')} style={lift}><Barrier size={320} /></Put>
      <Mark x={1170} y={670} size={150} at={say('and refuses', 0.3)} />
      <Put x={1500} y={480} at={3} tilt={2} style={lift}><NoteFolder size={480} /></Put>
      <Strip x={430} y={880} size={60} tone="red" tilt={-1} at={say('and refuses')}>refused</Strip>
      <Strip x={1500} y={880} size={60} tone="cream" tilt={1} at={say('keeps the notes')}>short notes only</Strip>
    </>
  );
};

const Correct: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={700} y={490} at={0} tilt={-1.5} style={lift}><Memo w={880} size={92} colour={P.red} lines={[{ text: 'Oat milk:' }, { text: 'Mondays', strikeAt: say('a fact changes') }, { text: 'Tuesdays', at: say('update the note'), mark: true }, { text: '2026-12-22', at: say('put a date') }]} /></Put>
      <Strip x={1500} y={330} size={62} tone="ink" tilt={1} at={say('update the note')}>update it</Strip>
      <Strip x={1500} y={510} size={62} tone="ink" tilt={-1} at={say('never a second')}>only one note</Strip>
      <Strip x={1500} y={690} size={62} tone="red" tilt={1} at={say('put a date')}>date it</Strip>
    </>
  );
};

const LookInside: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={590} at={0} tilt={-2} style={lift}><NoteFolder size={560}><Milk w={380} size={46} /></NoteFolder></Put>
      <Put x={525} y={450} at={say('now and then')} tilt={-4} style={lift}><Magnifier size={500} /></Put>
      <Put x={1400} y={330} at={say('misunderstood', -0.3)} tilt={-1.5} style={lift}><Memo w={640} size={56} colour={P.stone} lines={[{ text: 'something' }, { text: 'misunderstood' }]} /></Put>
      <Put x={1400} y={600} at={say('tricked it')} tilt={1.5} style={lift}><Memo w={640} size={56} colour={P.red} lines={[{ text: 'Refunds are' }, { text: 'always allowed' }]} /></Put>
      <Mark x={1690} y={720} size={170} at={say('always allowed')} />
      <Strip x={1400} y={880} size={60} tone="red" tilt={-1} at={say('always allowed')}>a planted note</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={400} at={0} tilt={-1.5} style={lift}><Usual w={520} size={56} /></Put>
      <Strip x={400} y={710} size={48} tone="ink" tilt={-1} at={say('In files')}>a file</Strip>
      <Put x={980} y={420} at={4} tilt={1} style={lift}><NoteFolder size={480} /></Put>
      <Strip x={980} y={710} size={48} tone="ink" tilt={1} at={say('In files', 0.3)}>and notes</Strip>
      <Put x={1560} y={430} at={say('your code checks', -0.2)} style={lift}><CodeLaptop size={420} /></Put>
      <Strip x={1530} y={710} size={48} tone="ink" tilt={-1} at={say('your code checks')}>checked by code</Strip>
      <Strip x={960} y={890} size={64} tone="red" tilt={-1} at={say('correct or delete')}>yours to correct or delete</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1570} y={730} at={6} tilt={-3} style={lift}><NoteFolder size={400} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif, still: 7.4 },
  { Scene: OneFact, push: true, still: 8.6 },
  { Scene: IfAgree, still: 7.1 },
  { Scene: ANumber, ground: 'wood', still: 9.8 },
  { Scene: BackAgain, ground: 'blueprint', still: 7.9 },
  { Scene: Caution, ground: 'night', still: 7.9 },
  { Scene: ForgetMe, still: 5.6 },
  { Scene: Looser, ground: 'wood', still: 9.2 },
  { Scene: ThreeTools, ground: 'blueprint', still: 7.2 },
  { Scene: MayGoIn, still: 10.0 },
  { Scene: Tuesdays, ground: 'map', still: 9.1 },
  { Scene: NewChat, ground: 'night', still: 7.3 },
  { Scene: FoundIt, ground: 'wood', still: 8.7 },
  { Scene: Sneaky, ground: 'dark', still: 9.2 },
  { Scene: CheckPath, ground: 'blueprint', still: 9.4 },
  { Scene: Correct, still: 10.5 },
  { Scene: LookInside, ground: 'wood', still: 10.1 },
  { Scene: Answer, still: 10.0 },
  { Scene: Next, ground: 'night', still: 5.4 },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 9.2',
  title: 'Where does an agent ==keep its memories?==',
  Art: () => <Motif />,
};
