// AI Agents 16.3, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red sandbox is the motif: a separate place for the program an agent wrote (the slate file). No provider is named.
import type { FC } from 'react';
import {
  ApiKey, Barrier, Bubble, CafeSet, Calculator, Cloud, CodeCard, CodeLaptop, EndCard, Envelope, Eye, FileSheet, Gate, Globe, Half, Hook, Laptop, lift, Lock, Magnifier, Mark, Memo, Memory, Missing,
  ModelHead, P, PackageBox, Put, SandBox, Script, Server, ServerRoomSet, Staff, StepCard, Stopwatch, Strike, Strip, Thread, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

/** The program the agent wrote. */
const Program: FC<{ size?: number }> = ({ size = 160 }) => <Script size={size} colour={P.slate} label="run" />;
const Sales: FC<{ w?: number }> = ({ w = 260 }) => <FileSheet w={w} name="sales" colour={P.green} />;

const Motif: FC = () => <Put x={1530} y={660} tilt={-1} style={lift}><SandBox size={560}><Program size={170} /></SandBox></Put>;

const Rainy: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1540} y={810} at={0} style={lift}><Staff size={390} /></Put>
      <Put x={1470} y={440} at={say('which items', -0.2)} tilt={-1}><Bubble size={50} side="right">What sold best?</Bubble></Put>
      <Put x={1470} y={190} at={say('rainy days', -0.2)} style={lift}><Cloud size={300} colour="#8fa0a8" /></Put>
      {[0, 1, 2, 3].map((i) => <Put key={i} x={1390 + i * 55} y={300} at={say('rainy days', i * 0.08)}><div style={{ width: 9, height: 44, borderRadius: 5, background: P.blue, transform: 'rotate(14deg)' }} /></Put>)}
    </>
  );
};

const ShortProgram: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={340} y={430} at={0} style={lift}><ModelHead size={340} /></Put>
      <Put x={920} y={430} at={say('a short program', -0.2)} tilt={-2} style={lift}><Program size={290} /></Put>
      <Thread from={[560, 430]} to={[740, 430]} bend={0} width={13} tone="cream" arrow at={say('a short program', 0)} />
      <Put x={1510} y={430} at={say('the sales files', -0.2)} tilt={2} style={lift}><Sales w={320} /></Put>
      <Thread from={[1310, 430]} to={[1110, 430]} bend={0} width={13} tone="cream" arrow at={say('the sales files', 0.1)} />
      <Strip x={920} y={830} size={70} tone="red" tilt={-1} at={say('nobody has read', -0.1)}>nobody has read it</Strip>
    </>
  );
};

const Office: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={460} at={0} style={lift}><CodeLaptop size={560} /></Put>
      <Strip x={440} y={760} size={54} tone="cream" tilt={-1} at={say('the office computer', -0.1)}>office computer</Strip>
      <Put x={1000} y={440} at={say('delete files', -0.2)} tilt={-2} style={lift}><FileSheet w={240} name="files" /></Put>
      <Mark x={1000} y={460} size={230} at={say('delete files', 0.1)} />
      <Put x={1310} y={440} at={say('read your', -0.2)} tilt={2} style={lift}><FileSheet w={240} name="private" /></Put><Put x={1312} y={480} at={say('read your', 0)} style={lift}><Eye size={190} /></Put>
      <Put x={1620} y={440} at={say('send them', -0.2)} tilt={-3} style={lift}><Envelope size={260} /></Put>
      {([['delete', 1000, 'delete files'], ['read', 1310, 'read your'], ['send', 1620, 'send them']] as const).map(([t, x, p]) => <Strip key={t} x={x} y={760} size={58} tone="red" at={say(p, 0.1)}>{t}</Strip>)}
    </>
  );
};

const Idea: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={490} at={0} style={lift}><Laptop size={460}><rect x="-20" y="-20" width="1" height="1" fill="none" /></Laptop></Put>
      <Put x={1290} y={560} at={say('a sandbox', -0.2)} style={lift}><SandBox size={800} toys={false}><div style={{ width: 230, height: 260 }} /></SandBox></Put>
      <Put x={390} y={300} at={2} moveAt={say('a separate place', -0.1)} to={[1290, 480]} style={lift}><Program size={210} /></Put>
      <Strip x={1290} y={930} size={64} tone="red" tilt={-1} at={say('little or no', -0.1)}>a place of its own</Strip>
    </>
  );
};

const NotAJudge: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={450} at={0} style={lift}><Magnifier size={360} colour={P.stone} /></Put>
      <Mark x={440} y={450} size={300} at={say("doesn't judge", 0.1)} />
      <Put x={1300} y={460} at={say('It just makes', -0.2)} style={lift}><SandBox size={700} toys={false}><Program size={190} /></SandBox></Put>
      <Strip x={1300} y={820} size={66} tone="red" tilt={-1} at={say("can't reach", -0.1)}>can't reach much</Strip>
    </>
  );
};

const OwnFiles: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={440} at={0} style={lift}><SandBox size={620} toys={false}><FileSheet w={190} name="own" colour={P.slate} /></SandBox></Put>
      <Put x={1020} y={430} at={say("can't read or", -0.2)}><Missing w={350} h={400}><FileSheet w={240} name="yours" colour={P.green} /></Missing></Put>
      <Strip x={985} y={760} size={50} tone="cream" tilt={-1} at={say("can't read or", 0.1)}>out of reach</Strip>
      <Put x={1550} y={430} at={say('a short time', -0.2)} tilt={4} style={lift}><Stopwatch size={320} spin={1} /></Put>
      <Strip x={1560} y={760} size={50} tone="red" tilt={1} at={say('nothing is left', -0.1)}>nothing left</Strip>
    </>
  );
};

const Limits: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={400} at={0} tilt={-2} style={lift}><Memory size={560} /></Put>
      <Strip x={560} y={690} size={68} tone="red" tilt={-1} at={say('Its memory', 0.1)}>max memory</Strip>
      <Put x={1360} y={400} at={say('its running time', -0.2)} tilt={3} style={lift}><Stopwatch size={350} stopAt={say('are limited', 0.2)} /></Put>
      <Strip x={1360} y={760} size={68} tone="red" tilt={1} at={say('are limited', -0.1)}>max time</Strip>
    </>
  );
};

const Network: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={470} at={0} style={lift}><SandBox size={580} toys={false}><Program size={160} /></SandBox></Put>
      <Put x={1600} y={440} at={say('the network matters', -0.2)} style={lift}><Globe size={320} /></Put>
      <Put x={850} y={440} at={say('the way out', -0.2)} tilt={-3} style={lift}><Envelope size={220} /></Put>
      <Thread from={[985, 440]} to={[1400, 440]} bend={0} width={13} arrow at={say('the way out', 0.1)} outAt={say('With little', -0.1)} />
      <Put x={1180} y={450} at={say('With little', 0)} style={lift}><Barrier size={340} /></Put>
      <Strip x={1180} y={780} size={66} tone="red" tilt={-1} at={say("the code can't", -0.1)}>no way out</Strip>
    </>
  );
};

const Container: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={640} at={0} style={lift}><Laptop size={760}><rect x="-20" y="-20" width="1" height="1" fill="none" /></Laptop></Put>
      <Put x={560} y={400} at={say('a container', -0.2)} tilt={-1} style={lift}><PackageBox w={400} h={420} name="container"><Program size={140} /></PackageBox></Put>
      <Put x={1380} y={430} at={say('the rest of', -0.4)}><Missing w={600} h={420} size={60} colour={P.ink}>the rest of the system</Missing></Put>
      <Strip x={1380} y={770} size={64} tone="red" tilt={-1} at={say('It runs a program', 0.6)}>kept apart</Strip>
    </>
  );
};

const OneCommand: FC = () => {
  const say = useSay();
  return (
    <>
      <CodeCard x={900} y={420} w={1300} size={64} at={0} lines={[
        { code: 'docker run', at: say('a single command', -0.1) },
        { code: '  --network none', at: say('without a network', -0.1) },
        { code: '  --rm', at: say('deletes it', -0.1) },
      ]} />
      <Strip x={490} y={800} size={62} tone="cream" tilt={-1} at={say('without a network', 0.1)}>no network</Strip>
      <Strip x={1220} y={800} size={62} tone="red" tilt={1} at={say('deletes it', 0.1)}>deleted when done</Strip>
    </>
  );
};

const Share: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={420} at={say('the sales files', -0.3)} tilt={-2} style={lift}><Sales w={280} /></Put>
      <Put x={800} y={420} at={say('the program', -0.2)} tilt={2} style={lift}><Program size={250} /></Put>
      <Put x={1480} y={450} at={0} tilt={1} style={lift}><PackageBox w={520} h={500} name="container" /></Put>
      <Thread from={[970, 440]} to={[1190, 440]} bend={0} width={14} tone="cream" arrow at={say('with it', -0.2)} />
      <Put x={520} y={600} at={say("can't change", -0.1)} style={lift}><Lock size={110} /></Put>
      <Put x={920} y={600} at={say("can't change", 0.1)} style={lift}><Lock size={110} /></Put>
      <Strip x={640} y={830} size={62} tone="red" tilt={-1} at={say("can't change", 0.2)}>read only</Strip>
    </>
  );
};

const Kernel: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={390} at={0} tilt={-1} style={lift}><PackageBox w={290} h={290} name="job 1" /></Put>
      <Put x={720} y={390} at={4} tilt={1} style={lift}><PackageBox w={290} h={290} name="job 2" /></Put>
      <Strip x={540} y={630} size={68} tone="cream" at={say('the core of', -0.2)}>your system's core</Strip>
      <Put x={1430} y={410} at={say('something stronger', -0.2)} style={lift}><Server size={310} /></Put>
      <Strip x={1430} y={740} size={62} tone="red" tilt={-1} at={say('a virtual machine', -0.1)}>virtual machine</Strip>
      <Strip x={540} y={840} size={54} tone="cream" tilt={-1} at={say("you don't trust", -0.2)}>not for strangers' code</Strip>
    </>
  );
};

const Provider: FC = () => {
  const say = useSay();
  const go = say('have to go there', -0.4);
  return (
    <>
      <ServerRoomSet />
      <Put x={1330} y={560} at={say('on its own servers', -0.4)} style={lift}><SandBox size={720} toys={false}><Program size={190} /></SandBox></Put>
      <Put x={390} y={420} at={say('the files you', -0.2)} moveAt={go} to={[740, 440]} tilt={-3} style={lift}><Sales w={260} /></Put>
      <Strip x={1350} y={900} size={54} tone="red" tilt={-1} at={say('Your computer never', 0)}>not on your computer</Strip>
      <Strip x={460} y={760} size={50} tone="cream" tilt={1} at={go}>your files travel</Strip>
    </>
  );
};

const SetIt: FC = () => {
  const say = useSay();
  const shut = say('set it yourself', -0.2);
  return (
    <>
      <Put x={360} y={450} at={0} style={lift}><SandBox size={500} toys={false}><Program size={140} /></SandBox></Put>
      <Put x={1580} y={430} at={3} style={lift}><Globe size={330} /></Put>
      <Thread from={[660, 440]} to={[1370, 440]} bend={0} width={14} tone="cream" arrow at={say('leave the network', -0.1)} outAt={shut} />
      <Strip x={1010} y={300} size={60} tone="cream" tilt={-1} at={say('leave the network', 0.2)} outAt={shut}>open</Strip>
      <Put x={1010} y={440} at={shut} style={lift}><Gate size={380} iron={P.red} /></Put>
      <Strip x={1010} y={800} size={72} tone="red" tilt={-1} at={say('every time', -0.1)}>every time</Strip>
    </>
  );
};

const Harmless: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={390} at={0} tilt={-2} style={lift}><Calculator size={330} text="2+2=4" /></Put>
        <Strip x={480} y={790} size={64} tone="cream" tilt={-1} at={say('harmless calculations', -0.1)}>harmless</Strip>
        <Strike x={480} y={790} w={520} at={say('But it runs', 0)} />
      </Half>
      <Half side="right" kind="paper" at={say('But it runs', -0.1)}>
        <Put x={1200} y={400} at={say('depends on what', -0.2)} tilt={-2}><Memo w={330} size={48} colour={P.slate} lines={[{ text: 'what it' }, { text: 'has read' }]} /></Put>
        <Put x={1290} y={530} at={say('depends on what', 0)} tilt={8} style={lift}><Hook size={200} /></Put>
        <Put x={1650} y={410} at={say('whatever it writes', -0.2)} tilt={2} style={lift}><Program size={210} /></Put>
        <Thread from={[1385, 400]} to={[1525, 400]} bend={0} width={12} arrow at={say('depends on what', 0.3)} />
        <Strip x={1440} y={790} size={44} tone="red" tilt={1} at={say('whatever it writes', 0)}>runs whatever it writes</Strip>
      </Half>
    </>
  );
};

const NoKeys: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1300} y={480} at={0} style={lift}><SandBox size={760} toys={false}><Program size={200} /></SandBox></Put>
      <Put x={440} y={330} at={say('keys or', -0.2)} tilt={-8} style={lift}><ApiKey size={420} /></Put>
      <Put x={440} y={650} at={say('passwords', -0.2)} tilt={2}><Memo w={460} size={64} lines={[{ text: 'password' }, { text: '* * * * *' }]} /></Put>
      <Mark x={770} y={330} size={140} at={say('because the code', 0)} /><Mark x={770} y={650} size={140} at={say('because the code', 0.2)} />
      <Strip x={1300} y={860} size={62} tone="red" tilt={-1} at={say('can read them', -0.1)}>the code can read them</Strip>
    </>
  );
};

const ThreeQuestions: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2].map((i) => (
        <div key={i}>
          <Put x={330 + i * 390} y={270} at={say('the same three', i * 0.15 - 0.3)} tilt={i - 1}><Bubble size={42}>{['Question one', 'Question two', 'Question three'][i]}</Bubble></Put>
          <Put x={330 + i * 390} y={630} at={say('write three', i * 0.15 - 0.1)} tilt={1 - i}><StepCard name="function" w={310} h={320} size={48} colour={P.green}><CodeLaptop size={220} /></StepCard></Put>
        </div>
      ))}
      <Put x={1580} y={480} at={0} dimAt={say('Then no unknown', 0)} tilt={2} style={lift}><Program size={250} /></Put>
      <Mark x={1580} y={490} size={270} at={say('no unknown code', 0)} />
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={490} at={0} style={lift}><SandBox size={760}><Program size={200} /></SandBox></Put>
      {([['files', 'its files', 290, 300], ['network', 'its network', 1620, 300], ['time', 'its time', 290, 720], ['memory', 'its memory', 1620, 720]] as const).map(([t, p, x, y], i) => <Strip key={t} x={x} y={y} size={76} tone={i === 1 ? 'red' : 'ink'} tilt={i % 2 ? 1 : -1} at={say(p, -0.1)}>{t}</Strip>)}
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1500} y={640} at={6} tilt={-1} style={lift}><SandBox size={520}><Program size={140} /></SandBox></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Rainy, push: true },
  { Scene: ShortProgram, ground: 'wood' },
  { Scene: Office, ground: 'night' },
  { Scene: Idea },
  { Scene: NotAJudge, ground: 'dark' },
  { Scene: OwnFiles, ground: 'blueprint' },
  { Scene: Limits, ground: 'wood' },
  { Scene: Network, ground: 'map' },
  { Scene: Container },
  { Scene: OneCommand, ground: 'blueprint' },
  { Scene: Share, ground: 'wood' },
  { Scene: Kernel, ground: 'night' },
  { Scene: Provider, push: true },
  { Scene: SetIt, ground: 'dark' },
  { Scene: Harmless, ground: 'dark' },
  { Scene: NoKeys, ground: 'wood' },
  { Scene: ThreeQuestions, ground: 'map' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 16.3',
  title: 'Where should code ==from an agent run?==',
  Art: () => <Motif />,
};
