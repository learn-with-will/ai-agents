// AI Agents 6.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red tray is the motif: whatever a tool hands to the model comes on it. Results are green cards.
import type { FC } from 'react';
import {
  Bubble, CodeLaptop, Coin, Croissant, Cup, Database, EndCard, Figure, Half, lift, LoopArrow, Mark, ModelHead, Notebook, P, Put, Question,
  RowCard, Scissors, SearchBox, Server, ServerRoomSet, Signpost, Slip, Staff, Strike, Strip, TerminalWindow, Thread, Till, Tray, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={620} tilt={-3} style={lift}><Tray size={500} /></Put>;
const ErrorSlip: FC<{ w?: number }> = ({ w = 560 }) => <TerminalWindow w={w} h={w * 0.42} title="python" size={w * 0.115}>TypeError</TerminalWindow>;
/** The café's one-line result, as a card that stands on the tray. */
const Line: FC<{ w?: number; at?: [number, number, number] }> = ({ w = 460, at = [-1, -1, -1] }) => (
  <RowCard head="croissant" w={w} colour={P.green} rows={[{ k: 'price', v: '€2.60', at: at[1] }, { k: 'stock', v: '12 left', at: at[2] }]} />
);

const BadQuantity: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={290} at={say('a bad quantity', -0.2)} tilt={-2} style={lift}><RowCard head="order" w={520} colour={P.blue} rows={[{ k: 'item', v: 'latte' }, { k: 'quantity', v: 'two', mark: true }]} /></Put>
      <Put x={420} y={820} at={0} style={lift}><Till size={370} /></Put>
      <Thread from={[640, 780]} to={[950, 600]} bend={-0.1} tone="cream" width={13} arrow at={say('and what came')} />
      <Put x={1370} y={500} at={say('a raw error', -0.2)} tilt={2} style={lift}><ErrorSlip w={740} /></Put>
      <Strip x={1370} y={790} size={62} tone="red" tilt={-1} at={say('straight from')}>raw error</Strip>
    </>
  );
};

const NoHelp: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={330} at={0} tilt={-2} style={lift}><ErrorSlip w={600} /></Put>
      <Mark x={310} y={590} ok size={130} at={say('That was true')} />
      <Strip x={510} y={590} size={62} tone="ink" tilt={-1} at={say('That was true')}>true</Strip>
      <Put x={1180} y={680} at={5} style={lift}><ModelHead size={380} /></Put>
      <Put x={1120} y={260} at={say('which value')} tilt={-1.5}><Bubble size={62}>Which value?</Bubble></Put>
      <Put x={1540} y={430} at={say('or what the model')} tilt={1.5}><Bubble size={62}>What instead?</Bubble></Put>
    </>
  );
};

const TooMuch: FC = () => {
  const say = useSay();
  const rows = ['name', 'price', 'stock', 'supplier no.', 'last update', 'and on, and on'];
  return (
    <>
      <Put x={380} y={620} at={say('a whole database', -0.3)} style={lift}><Database size={330} /></Put>
      <Thread from={[580, 600]} to={[770, 520]} bend={0.1} width={13} arrow at={say('a whole database')} />
      {rows.map((t, i) => <Put key={t} x={1080 + (i % 2) * 14} y={170 + i * 138} at={say('a whole database', 0.3 + i * 0.13)} tilt={i % 2 ? 1 : -1} style={lift}><div style={{ width: 560, height: 116, background: P.green, color: P.cream, font: '800 54px/116px Inter', textAlign: 'center' }}>{t}</div></Put>)}
      <Put x={430} y={250} at={0} tilt={-1}><Bubble size={52}>Any croissants left?</Bubble></Put>
      <Put x={1610} y={450} at={6} style={lift}><Croissant size={280} /></Put>
      <Strip x={1610} y={640} size={52} tone="red" tilt={1} at={say('about one croissant')}>just one!</Strip>
    </>
  );
};

const EveryStep: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={420} at={0} style={lift}><ModelHead size={350} /></Put>
      {[0, 1, 2, 3].map((i) => (
        <div key={i}>
          <Put x={740 + i * 310} y={380} at={i ? say('It reads it again', i * 0.45) : 4} tilt={i % 2 ? 2 : -2} style={lift}><RowCard head="result" w={286} colour={P.green} rows={[{ k: '' }]} /></Put>
          <Strip x={740 + i * 310} y={590} size={46} tone="cream" at={i ? say('It reads it again', i * 0.45 + 0.1) : 8}>step</Strip>
          <Put x={740 + i * 310} y={760} at={say('you pay for', -0.4 + i * 0.2)} style={lift}><Coin size={160} /></Put>
        </div>
      ))}
      <Strip x={1200} y={940} size={62} tone="red" tilt={-1} at={say('for those tokens')}>paid every time</Strip>
    </>
  );
};

const OneLine: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={900} y={790} at={0} style={lift}><Tray size={1000} /></Put>
      <Put x={900} y={500} at={say("that's one short", -0.2)} style={lift}><Line w={620} at={[-1, say('its price'), say('how many are left')]} /></Put>
      <Strip x={360} y={400} size={60} tone="ink" tilt={-1} at={say('one short line')}>one line</Strip>
      <Put x={1560} y={470} at={say('For the café')} style={lift}><ModelHead size={300} /></Put>
    </>
  );
};

const StaysOut: FC = () => {
  const say = useSay();
  return (
    <>
      <Slip x={530} y={380} size={110} at={0}>supplier no.</Slip>
      <Strike x={530} y={385} w={780} at={say('stay out')} />
      <Slip x={1370} y={380} size={110} tilt={1.5} at={say('the last update', -0.3)}>last update</Slip>
      <Strike x={1370} y={385} w={740} tilt={3} at={say('stay out', 0.2)} />
      <Strip x={960} y={600} size={62} tone="red" tilt={-1} at={say('stay out')}>leave out</Strip>
      <Put x={830} y={840} at={say('because they')} style={lift}><ModelHead size={280} /></Put>
      <Put x={1070} y={840} at={say('can confuse')}><Question size={130} /></Put>
    </>
  );
};

const Limit: FC = () => {
  const say = useSay();
  const cut = say('five items');
  return (
    <>
      {Array.from({ length: 8 }, (_, i) => (
        <Put key={i} x={560} y={165 + i * 104} at={i * 3} outAt={i > 4 ? cut + 6 : undefined} style={lift}>
          <div style={{ width: 640, height: 92, background: P.green, display: 'flex', alignItems: 'center', paddingLeft: 40, boxSizing: 'border-box' }}><div style={{ width: [420, 330, 480, 360, 450, 390, 300, 440][i], height: 20, background: P.cream, opacity: 0.8 }} /></div>
        </Put>
      ))}
      <Put x={1010} y={634} at={say('give those')} tilt={-90} style={lift}><Scissors size={210} open={0.5} /></Put>
      <Figure x={1480} y={420} to={5} at={cut} size={460} />
      <Strip x={1480} y={740} size={66} tone="ink" tilt={-1} at={say('at most')}>at most</Strip>
    </>
  );
};

const SaySo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={460} at={0} tilt={-1.5} style={lift}><RowCard head="results" w={780} colour={P.green} rows={[{ k: '1 to 5' }, { k: 'cut', v: 'showing 5, not all', at: say('say so'), mark: true }, { k: 'the rest', v: 'use a longer query', at: say('how to get'), mark: true }]} /></Put>
      <Put x={1470} y={680} at={say('Otherwise')} style={lift}><ModelHead size={340} /></Put>
      <Put x={1470} y={330} at={say('the part it can')} tilt={1.5}><Bubble size={64}>So that's all?</Bubble></Put>
      <Strip x={1470} y={950} size={56} tone="red" tilt={-1} at={say('for the whole')}>if you don't say</Strip>
    </>
  );
};

const Nothing: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={250} at={0} style={lift}><SearchBox w={760} size={80} text="croissants" typeAt={6} /></Put>
      <Thread from={[520, 350]} to={[520, 480]} bend={0} width={12} arrow at={say('finds nothing')} />
      <Put x={520} y={700} at={say('finds nothing', 0.2)} tilt={-1.5} style={lift}><RowCard head="no match" w={700} colour={P.green} rows={[{ k: 'similar name', v: 'croissant', at: say('give a hint'), mark: true }]} /></Put>
      <Strip x={1420} y={250} size={64} tone="ink" tilt={1} at={say('still an answer')}>still an answer</Strip>
      <Put x={1420} y={600} at={say('but there is')} style={lift}><Croissant size={500} /></Put>
      <Strip x={1420} y={840} size={60} tone="red" tilt={-1} at={say('similar name')}>this one?</Strip>
    </>
  );
};

const TwoKinds: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={560} at={0} style={lift}><Signpost size={560} left="can" right="can't" /></Put>
      <Strip x={350} y={330} size={62} tone="cream" tilt={-1} at={say('the model can fix')}>it can fix</Strip>
      <Put x={350} y={600} at={say('the model can fix', 0.2)} style={lift}><ModelHead size={300} /></Put>
      <Strip x={1570} y={330} size={62} tone="red" tilt={1} at={say('and the ones')}>it can't fix</Strip>
      <Put x={1570} y={600} at={say('and the ones', 0.2)} style={lift}><Server size={290} down /></Put>
    </>
  );
};

const FlatWhite: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={400} at={say('orders a flat', -0.4)} tilt={-2} style={lift}><RowCard head="order" w={560} colour={P.blue} rows={[{ k: 'item', v: 'flat whte', mark: true }, { k: 'quantity', v: '2' }]} /></Put>
      <Strip x={420} y={730} size={56} tone="ink" tilt={-1} at={say('leaves out')}>one letter short</Strip>
      <Thread from={[735, 400]} to={[930, 400]} bend={0.12} width={12} arrow at={say('The tool can say')} />
      <Put x={1360} y={390} at={say("isn't on", -0.3)} tilt={1.5} style={lift}><RowCard head="error" w={780} colour={P.green} rows={[{ k: 'what went wrong', v: 'not on the menu' }, { k: 'what to do', v: "Did you mean 'flat white'?", at: say('did you mean'), mark: true }]} /></Put>
      <Put x={1360} y={880} at={say('did you mean', 0.4)} style={lift}><Cup size={230} colour={P.slate} /></Put>
    </>
  );
};

const Better: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={430} at={0} tilt={-2} style={lift}><ErrorSlip w={640} /></Put>
        <Strip x={480} y={840} size={60} tone="cream" tilt={-1} at={6}>before</Strip>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1440} y={420} at={say('comes back')} tilt={2} style={lift}><RowCard head="error" w={720} colour={P.green} rows={[{ k: 'quantity', v: 'a whole number', at: say('a whole number') }, { k: 'at least', v: '1 or more', at: say('one or more') }]} /></Put>
        <Strip x={1440} y={840} size={60} tone="red" tilt={1} at={say('now comes')}>now</Strip>
      </Half>
    </>
  );
};

const Down: FC = () => {
  const say = useSay();
  return (
    <>
      <ServerRoomSet />
      <Put x={480} y={470} at={say('a bug in', -0.3)} tilt={-1} style={lift}><CodeLaptop size={540} /></Put>
      <Strip x={480} y={760} size={60} tone="cream" tilt={-1} at={say('a bug in')}>a bug</Strip>
      <Put x={1080} y={450} at={say('a stock system')} style={lift}><Server size={330} down /></Put>
      <Strip x={1080} y={760} size={60} tone="cream" tilt={1} at={say("that's down")}>stock is down</Strip>
      <Put x={1590} y={450} at={say('Trying again')} style={lift}><LoopArrow size={340} /></Put>
      <Mark x={1590} y={450} size={230} at={say("won't help")} />
      <Strip x={1590} y={760} size={60} tone="red" tilt={-1} at={say("won't help")}>no use</Strip>
    </>
  );
};

const CallStaff: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={390} y={720} at={0} style={lift}><ModelHead size={350} /></Put>
      <Put x={620} y={260} at={say('not to retry', -0.4)} tilt={-1.5} style={lift}><RowCard head="error" w={720} colour={P.green} rows={[{ k: 'what to do', v: "Don't retry it.", mark: true }]} /></Put>
      <Thread from={[640, 720]} to={[1130, 600]} bend={0.12} width={12} arrow at={say('to let the customer')} />
      <Put x={1430} y={540} at={say('that a member', -0.2)} style={lift}><Staff size={460} /></Put>
      <Strip x={1430} y={900} size={64} tone="red" tilt={-1} at={say('will help')}>staff will help</Strip>
    </>
  );
};

const Log: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={360} at={0} tilt={-2} style={lift}><ErrorSlip w={580} /></Put>
      <Thread from={[715, 350]} to={[1130, 320]} bend={0.12} tone="cream" width={12} arrow at={say('So they go', -0.2)} />
      <Put x={1350} y={390} at={say('in your log', -0.4)} tilt={3} style={lift}><Notebook size={380} label="Log" /></Put>
      <Strip x={1350} y={730} size={54} tone="red" tilt={-1} at={say('in your log')}>for you</Strip>
      <Put x={400} y={830} at={8} style={lift}><ModelHead size={250} /></Put>
      <Put x={870} y={790} at={say('gets an')} tilt={-1.5} style={lift}><RowCard head="what to do" w={520} colour={P.green} rows={[{ k: '' }]} /></Put>
    </>
  );
};

const Guess: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={540} at={0} style={lift}><ModelHead size={420} /></Put>
      <Put x={890} y={250} at={say('work out what')} tilt={-1}><Bubble size={62}>I can work it out.</Bubble></Put>
      <Put x={1010} y={620} at={say('a guess costs')} style={lift}><Coin size={250} /></Put>
      <Strip x={1010} y={840} size={46} tone="cream" tilt={-1} at={say('another request')}>one more request</Strip>
      <Put x={1560} y={600} at={say('and it may')}><Question size={190} /></Put>
      <Strip x={1560} y={840} size={50} tone="red" tilt={1} at={say('be wrong')}>maybe wrong</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={890} y={800} at={-1} style={lift}><Tray size={800} /></Put>
      <Put x={890} y={530} at={say('Something short', -0.3)} style={lift}><Line w={540} /></Put>
      <Strip x={330} y={330} size={66} tone="ink" tilt={-2} at={say('Something short')}>short</Strip>
      <Strip x={330} y={520} size={66} tone="ink" tilt={1} at={say('clearly labelled')}>labelled</Strip>
      <Strip x={1500} y={330} size={46} tone="cream" tilt={1} at={say('what went wrong')}>what went wrong</Strip>
      <Strip x={1500} y={520} size={60} tone="red" tilt={-1} at={say('what to do about')}>what to do</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1530} y={780} at={6} style={lift}><Tray size={480} /></Put>
    <Put x={1530} y={600} at={10} style={lift}><Line w={340} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: BadQuantity, ground: 'wood' },
  { Scene: NoHelp },
  { Scene: TooMuch, ground: 'map' },
  { Scene: EveryStep, ground: 'night' },
  { Scene: OneLine },
  { Scene: StaysOut, ground: 'wood' },
  { Scene: Limit, still: 6.7 },
  { Scene: SaySo, ground: 'blueprint' },
  { Scene: Nothing },
  { Scene: TwoKinds, ground: 'dark' },
  { Scene: FlatWhite },
  { Scene: Better },
  { Scene: Down, push: true },
  { Scene: CallStaff },
  { Scene: Log, ground: 'night' },
  { Scene: Guess, ground: 'wood', still: 9.1 },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 6.2',
  title: 'What should a tool ==send back?==',
  Art: () => <Motif />,
};
