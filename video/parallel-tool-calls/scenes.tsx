// AI Agents 5.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// Two crossed red wrenches are the motif: two tools at once. Blue = tool call, green = result.
import type { FC } from 'react';
import {
  Bar, Barrier, Bubble, CafeSet, Clipboard, Clock, CodeLaptop, Croissant, Cup, Database, ease, EndCard, Entry, Envelope, Eye, Globe, Guest, Half,
  Lane, lift, Mark, Missing, ModelHead, Note, P, Put, Question, RowCard, Scone, Slip, StepCard, Stopwatch, Strike, Strip, TerminalWindow, Thread, Ticket,
  useSay, useScene, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

/** The motif: two tools at once. */
const Wrenches: FC<{ size: number }> = ({ size }) => (
  <div style={{ position: 'relative', width: size, height: size }}>
    {[-34, 34].map((a) => (
      <div key={a} style={{ position: 'absolute', left: size * 0.29, top: 0, transform: `rotate(${a}deg)` }}><Wrench size={size * 0.42} colour={a < 0 ? P.red : '#c9474a'} /></div>
    ))}
  </div>
);
/** The café's twelve croissants; `take` of them go at `at`. */
const Tray: FC<{ w: number; take?: number; at?: number }> = ({ w, take = 0, at = 0 }) => {
  const { frame } = useScene();
  const c = w / 7.4;
  return (
    <div style={{ width: w, boxSizing: 'border-box', padding: c * 0.3, background: P.brown, border: `${c * 0.1}px solid #4b3222`, borderRadius: c * 0.16, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', rowGap: c * 0.3, justifyItems: 'center' }}>
      {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ opacity: i < take ? 1 - 0.88 * ease(frame, at + i * 2, 6) : 1 }}><Croissant size={c} /></div>)}
    </div>
  );
};

const Motif: FC = () => <Put x={1500} y={560} style={lift}><Wrenches size={520} /></Put>;

const TwoChecks: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1310} y={810} at={0} style={lift}><Guest size={360} /></Put>
      <Put x={1470} y={300} at={say('that order', -0.2)} tilt={-1}><Bubble size={56} w={660}>Two lattes and a scone, please.</Bubble></Put>
      <Put x={1660} y={550} at={say('check the stock')} tilt={1.5} style={lift}><StepCard name="latte?" w={270} h={250} size={48} colour={P.blue}><Cup size={150} /></StepCard></Put>
      <Put x={1660} y={860} at={say('ask for both')} tilt={-1.5} style={lift}><StepCard name="scone?" w={270} h={250} size={48} colour={P.blue}><Scone size={180} /></StepCard></Put>
    </>
  );
};

const Several: FC = () => {
  const say = useSay();
  const back = say('both results', -0.1);
  return (
    <>
      <Put x={340} y={490} at={0} style={lift}><ModelHead size={310} /></Put>
      <Put x={1600} y={490} at={0} style={lift}><CodeLaptop size={410} /></Put>
      {[825, 1095].map((x, i) => <Put key={x} x={x} y={270} at={say('several calls', i * 0.2 - 0.4)} tilt={i ? 1.5 : -1.5} style={lift}><StepCard name="call" w={230} h={250} size={48} colour={P.blue}>{i ? <Scone size={160} /> : <Cup size={130} />}</StepCard></Put>)}
      <Thread from={[530, 300]} to={[680, 280]} bend={0} width={10} at={say('several calls', -0.2)} />
      <Thread from={[1240, 280]} to={[1390, 310]} bend={0} width={10} arrow at={say('several calls', 0.3)} />
      {[825, 1095].map((x, i) => <Put key={x} x={x} y={650} at={back + i * 4} tilt={i ? -1.5 : 1.5} style={lift}><StepCard name="result" w={230} h={250} size={48} colour={P.green}>{i ? <Scone size={160} gone /> : <Mark x={105} y={80} ok at={-1} size={100} />}</StepCard></Put>)}
      <Thread from={[1390, 670]} to={[1240, 670]} bend={0} width={10} at={back} />
      <Thread from={[680, 670]} to={[530, 640]} bend={0} width={10} arrow at={back + 8} />
      <Strip x={960} y={900} size={58} tone="red" tilt={-1} at={say('save you')}>one request saved</Strip>
    </>
  );
};

const OnlyList: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={350} y={470} at={0} style={lift}><ModelHead size={330} /></Put>
      <Put x={840} y={470} at={say('list the calls', -0.3)} tilt={-2} style={lift}><Clipboard size={310} colour={P.blue} /></Put>
      <Put x={1470} y={490} at={say('How they run')} style={lift}><CodeLaptop size={460} /></Put>
      <Put x={1470} y={210} at={say('should you run')}><Question size={120} /></Put>
      <Strip x={840} y={820} size={56} tone="cream" tilt={-1} at={say('list the calls')}>only a list</Strip>
      <Strip x={1470} y={820} size={64} tone="red" tilt={1} at={say('up to you')}>up to you</Strip>
    </>
  );
};

const Reading: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={560} at={0} tilt={-1.5} style={lift}><StepCard name="read the menu" w={480} h={440} size={52} colour={P.blue}><Clipboard size={200} colour={P.slate} /></StepCard></Put>
      <Put x={1360} y={560} at={5} tilt={1.5} style={lift}><StepCard name="check the stock" w={480} h={440} size={52} colour={P.blue}><Croissant size={250} /></StepCard></Put>
      <Put x={560} y={210} at={say('read the menu')}><Eye size={200} /></Put>
      <Put x={1360} y={210} at={say('check the stock')}><Eye size={200} /></Put>
      <Mark x={960} y={540} ok size={190} at={say('change nothing')} />
      <Strip x={960} y={900} size={64} tone="red" tilt={-1} at={say('side by side', -0.3)}>side by side</Strip>
    </>
  );
};

const TwoOrders: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={320} at={0} style={lift}><Tray w={1040} /></Put>
      <Strip x={960} y={560} size={56} tone="ink" tilt={-1} at={say('twelve croissants')}>12 left</Strip>
      {[480, 1440].map((x, i) => <Put key={x} x={x} y={770} at={i ? say('two orders', 0.3) : say('Placing an order')} tilt={i ? 3 : -3} style={lift}><Ticket size={280} label="10" sub="croissants" /></Put>)}
      <Strip x={960} y={800} size={58} tone="red" tilt={1} at={say('the same moment', -0.2)}>same moment</Strip>
    </>
  );
};

const BothTake: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={340} at={0} style={lift}><Tray w={720} take={12} at={say('take ten')} /></Put>
      {[320, 1600].map((x, i) => (
        <div key={x}>
          <Put x={x} y={290} at={i * 4} tilt={i ? 3 : -3} style={lift}><Ticket size={240} label="10" sub="croissants" /></Put>
          <Put x={x} y={550} at={say('could look', i * 0.15)}><Eye size={190} /></Put>
          <Slip x={x} y={690} size={70} tilt={i ? 1.5 : -1.5} at={say('see twelve', i * 0.15)}>sees 12</Slip>
          <Strip x={x} y={850} size={58} tone="cream" tilt={i ? -1 : 1} at={say('take ten', i * 0.15)}>takes 10</Strip>
        </div>
      ))}
      <Strip x={960} y={700} size={70} tone="red" tilt={-1} at={say('now the café', 0.2)}>sold too many</Strip>
    </>
  );
};

const Turns: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={310} at={0} tilt={-3} style={lift}><Ticket size={250} label="10" sub="first" /></Put>
      <Put x={1240} y={310} at={0} style={lift}><Tray w={960} take={10} at={say('one after', 0.2)} /></Put>
      <Thread from={[490, 310]} to={[730, 310]} bend={0.1} width={11} arrow at={say('one after', -0.2)} />
      <Put x={330} y={760} at={say('the second order', -0.2)} tilt={3} style={lift}><Ticket size={250} label="10" sub="second" colour={P.blue} /></Put>
      <Put x={800} y={760} at={say('sees what')}><Eye size={250} /></Put>
      <Strip x={1330} y={760} size={72} tone="red" tilt={-1} at={say('sees what', 0.4)}>only 2 left</Strip>
    </>
  );
};

const Rule: FC = () => {
  const say = useSay();
  const queue = say('changes data', -0.3);
  return (
    <>
      <Lane y={350} h={260} name="every call only reads" at={0} size={54} />
      <Lane y={810} h={260} name="any call changes data" at={4} size={54} />
      <Bar x={200} y={294} w={760} h={96} label="check the lattes" at={say('only reads', 0.2)} />
      <Bar x={200} y={406} w={760} h={96} label="check the scone" at={say('only reads', 0.2)} />
      <Bar x={200} y={810} w={500} h={110} label="check stock" at={queue} />
      <Bar x={720} y={810} w={500} h={110} label="order" colour={P.red} at={queue + 14} />
      <Bar x={1240} y={810} w={500} h={110} label="order" colour={P.red} at={queue + 28} />
      <Strip x={1400} y={350} size={60} tone="cream" tilt={-1} at={say('they run together', 0.4)}>together</Strip>
      <Strip x={1570} y={620} size={60} tone="cream" tilt={1} at={queue + 6}>take turns</Strip>
    </>
  );
};

const Waiting: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={440} at={0} style={lift}><Stopwatch size={290} spin={2} /></Put>
      <Strip x={400} y={760} size={58} tone="ink" tilt={-1} at={say('as quick as')}>quick</Strip>
      <Put x={1060} y={370} at={say('You will once')} style={lift}><Database size={280} /></Put>
      <Put x={1540} y={370} at={say('You will once', 0.3)} style={lift}><Globe size={290} /></Put>
      <Put x={1060} y={690} at={say('a database', -0.2)} style={lift}><Clock size={190} spin={2} /></Put>
      <Put x={1540} y={690} at={say('a web service', -0.2)} style={lift}><Clock size={190} spin={2} /></Put>
      <Strip x={1300} y={900} size={58} tone="red" tilt={-1} at={say('has to wait')}>here it pays off</Strip>
    </>
  );
};

const FailedCall: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={400} at={0} tilt={-2} style={lift}><RowCard head="Tool call" w={480} colour={P.blue} rows={[{ k: 'Name' }, { k: 'Inputs' }]} /></Put>
        <Mark x={700} y={500} size={170} at={say('one of them fails', 0.2)} />
        <Strip x={480} y={780} size={58} tone="cream" tilt={-1} at={say('leave it out')}>leave it out?</Strip>
        <Strike x={480} y={780} w={640} at={say('but every call')} />
      </Half>
      <Half side="right" kind="paper">
        <Put x={1210} y={400} at={say('but every call')} style={lift}><RowCard head="Tool call" w={400} colour={P.blue} rows={[{ k: 'Name' }, { k: 'Inputs' }]} /></Put>
        <Thread from={[1420, 400]} to={[1495, 400]} bend={0} width={10} arrow at={say('needs a result')} />
        <Put x={1675} y={400} at={say('needs a result', 0.2)} style={lift}><RowCard head="Result" w={330} colour={P.green} rows={[{ k: 'It failed' }]} /></Put>
        <Strip x={1440} y={780} size={50} tone="red" tilt={1} at={say('that includes')}>even when it failed</Strip>
      </Half>
    </>
  );
};

const Incomplete: FC = () => {
  const say = useSay();
  return (
    <>
      {([['call a', P.blue], ['call b', P.blue], ['result a', P.green]] as const).map(([t, c], i) => <Put key={t} x={540} y={250 + i * 150} at={i * 3}><Entry w={680} h={112} colour={c} size={54}>{t}</Entry></Put>)}
      <Put x={540} y={700} at={say('incomplete', -0.4)}><Missing w={680} h={112} size={48} colour={P.slate}>result b?</Missing></Put>
      <Put x={1400} y={370} at={say('a provider may')} style={lift}><Barrier size={480} /></Put>
      <Note x={1400} y={610} size={50} at={say('reject it', -0.2)}>may be rejected</Note>
      <Put x={540} y={700} at={say('send its text')}><Entry w={680} h={112} colour={P.green} size={54}>result b: the error</Entry></Put>
      <Strip x={1400} y={780} size={60} tone="red" tilt={-1} at={say('catch the error')}>send the error back</Strip>
    </>
  );
};

const SkippedCall: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={520} at={0} tilt={-2} style={lift}><RowCard head="Tool call" w={420} colour={P.blue} rows={[{ k: 'Name' }, { k: 'Inputs' }]} /></Put>
      <Mark x={520} y={630} size={150} at={say('not to run')} />
      <Thread from={[590, 520]} to={[720, 520]} bend={0} tone="cream" width={10} arrow at={say('Send a result')} />
      <Put x={950} y={520} at={say('Send a result', 0.2)} tilt={1} style={lift}><RowCard head="Result" w={420} colour={P.green} rows={[{ k: 'Not run', v: 'and the reason' }]} /></Put>
      <Slip x={1500} y={400} size={60} tilt={-1.5} at={say('try something')}>try something else</Slip>
      <Slip x={1500} y={640} size={60} tilt={1.5} at={say('tell the customer')}>tell the customer</Slip>
    </>
  );
};

const RawError: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={640} y={430} at={say('A raw Python', -0.6)} style={lift}><TerminalWindow w={940} h={330} title="python" size={44}>{"TypeError: '<' not supported\nbetween instances of\n'str' and 'int'"}</TerminalWindow></Put>
      <Put x={1510} y={440} at={0} style={lift}><ModelHead size={320} /></Put>
      <Note x={640} y={720} size={52} at={say('something failed')}>something failed</Note>
      <Put x={1510} y={180} at={say('and nothing useful')}><Question size={90} /></Put>
      <Strip x={1510} y={760} size={58} tone="red" tilt={-1} at={say('how to fix', -0.2)}>how to fix it?</Strip>
    </>
  );
};

const ById: FC = () => {
  const say = useSay();
  const y = [230, 470, 710];
  const right = ['c', 'a', 'b'];
  return (
    <>
      {['a', 'b', 'c'].map((id, i) => <Put key={id} x={410} y={y[i]} at={i * 3}><Entry w={500} h={120} colour={P.blue} size={58}>{`call ${id}`}</Entry></Put>)}
      {right.map((id, i) => <Put key={id} x={1510} y={y[i]} at={say('Each result', i * 0.2)}><Entry w={500} h={120} colour={P.green} size={58}>{`result ${id}`}</Entry></Put>)}
      {['a', 'b', 'c'].map((id, i) => <Thread key={id} from={[670, y[i]]} to={[1245, y[right.indexOf(id)]]} bend={0.04} width={10} at={say('match them up', i * 0.25 - 0.2)} />)}
      <Strip x={960} y={920} size={64} tone="red" tilt={-1} at={say('match them up', 0.4)}>match by id</Strip>
    </>
  );
};

const OneMessage: FC = () => {
  const say = useSay();
  const split = say('splitting them up', -0.2);
  return (
    <>
      {[0, 1, 2].map((i) => <Put key={i} x={430} y={190 + i * 100} at={i * 3}><Entry w={380} h={84} colour={P.green} size={44}>result</Entry></Put>)}
      <Put x={430} y={640} at={say('one message', -0.3)} style={lift}><Envelope size={420} /></Put>
      <Mark x={680} y={760} ok size={150} at={say('one message', 0.2)} />
      <Strip x={430} y={900} size={54} tone="cream" tilt={-1} at={say('one message')}>one message</Strip>
      {[1050, 1340, 1630].map((x, i) => (
        <div key={x}>
          <Put x={x} y={390} at={split + i * 4}><Entry w={230} h={84} colour={P.green} size={44}>result</Entry></Put>
          <Put x={x} y={600} at={split + i * 4 + 3} style={lift}><Envelope size={240} /></Put>
        </div>
      ))}
      <Mark x={1340} y={600} size={250} at={say('to stop making', -0.2)} />
      <Strip x={1340} y={900} size={54} tone="red" tilt={1} at={say('to stop making')}>fewer parallel calls</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={420} at={-1} style={lift}><Wrenches size={430} /></Put>
      <Strip x={400} y={300} size={58} tone="ink" tilt={-1} at={say('they only read')}>only read</Strip>
      <Slip x={400} y={460} size={76} tilt={1} at={say('they only read', 0.3)}>together</Slip>
      <Strip x={1510} y={300} size={58} tone="ink" tilt={1} at={say('changes data')}>changes data</Strip>
      <Slip x={1510} y={460} size={76} tilt={-1} at={say('take turns')}>take turns</Slip>
      <Strip x={960} y={860} size={64} tone="red" tilt={-1} at={say('give every call', -0.1)}>a result for every call</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1540} y={660} at={6} style={lift}><Wrenches size={390} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: TwoChecks, push: true },
  { Scene: Several },
  { Scene: OnlyList, ground: 'night' },
  { Scene: Reading, ground: 'wood' },
  { Scene: TwoOrders },
  { Scene: BothTake, ground: 'dark' },
  { Scene: Turns },
  { Scene: Rule, ground: 'blueprint', still: 10.7 },
  { Scene: Waiting, ground: 'map' },
  { Scene: FailedCall },
  { Scene: Incomplete },
  { Scene: SkippedCall, ground: 'wood' },
  { Scene: RawError, ground: 'night' },
  { Scene: ById },
  { Scene: OneMessage, ground: 'blueprint' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 5.2',
  title: 'Can an agent use ==two tools at once?==',
  Art: () => <Put x={1500} y={560} style={lift}><Wrenches size={520} /></Put>,
};
