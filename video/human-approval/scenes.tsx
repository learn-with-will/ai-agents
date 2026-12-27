// AI Agents 16.4, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red rubber stamp is the motif: a person's yes. Blue head = the catering agent, green jumper = the staff. No SDK or model is named.
import type { FC } from 'react';
import {
  Bubble, CafeSet, Clock, CodeLaptop, CoinStack, EndCard, Envelope, FileSheet, Gate, Lemonade, lift, Mark, Memo, Missing, ModelHead, Notebook, NoteFolder, P, PackageBox, Put, RowCard, RubberStamp,
  Scissors, SpecialsBoard, Staff, StepCard, Strip, Thread, useSay, Wrap, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

/** A request the agent wants approved: the supplier order with its real inputs. */
const Request: FC<{ item?: string; n?: string; w?: number }> = ({ item = 'lemonade', n = '100', w = 420 }) => <RowCard head="Order" w={w} colour={P.blue} rows={[{ k: 'item', v: item }, { k: 'quantity', v: n }]} />;

const Motif: FC = () => <Put x={1500} y={560} tilt={3} style={lift}><RubberStamp size={530} mark="APPROVED" /></Put>;

const Drafts: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1560} y={790} at={0} style={lift}><ModelHead size={350} /></Put>
      <Put x={1480} y={330} at={say('writes drafts', -0.2)} tilt={-2}><Memo w={520} size={52} colour={P.blue} lines={[{ text: 'Draft' }, { text: '100 lemonades' }]} /></Put>
      <Put x={430} y={880} at={say('it never sends', -0.2)} tilt={-3} style={lift}><Envelope size={280} /></Put>
      <Strip x={890} y={880} size={62} tone="red" tilt={-1} at={say('it never sends', 0)}>never sent</Strip>
    </>
  );
};

const IfAgreed: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={440} at={0} tilt={-2} style={lift}><FileSheet w={270} name="draft" colour={P.blue} /></Put>
      <Put x={920} y={420} at={say('somebody on the staff', -0.2)} style={lift}><Staff size={390} /></Put>
      <Put x={920} y={780} at={say('agrees first', -0.2)} tilt={2} style={lift}><RubberStamp size={230} /></Put>
      <Thread from={[500, 440]} to={[710, 440]} bend={0} width={13} arrow at={say('somebody on the staff', 0)} />
      <Put x={1540} y={440} at={say('to send them', -0.2)} tilt={-3} style={lift}><Envelope size={360} /></Put>
      <Thread from={[1130, 440]} to={[1320, 440]} bend={0} width={13} arrow at={say('agrees first', 0.1)} />
    </>
  );
};

const YesYes: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <div key={i}>
          <Put x={300 + i * 440} y={400 + (i % 2) * 40} at={i ? say('approve everything', i * 0.18 - 0.4) : 0} tilt={i % 2 ? 3 : -3}><StepCard name={['menu?', 'stock?', 'draft?', 'order?'][i]} w={360} h={290} size={60}><RubberStamp size={125} /></StepCard></Put>
          <Mark x={300 + i * 440} y={660} ok size={150} at={say('click yes', i * 0.12 - 0.2)} />
        </div>
      ))}
      <Strip x={960} y={860} size={72} tone="red" tilt={-1} at={say('without reading', -0.1)}>nobody reads</Strip>
    </>
  );
};

const Expensive: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={450} at={say('ask only where', -0.2)} tilt={-2}><StepCard name="money" w={430} h={450} size={62} colour={P.red}><CoinStack count={5} w={200} /></StepCard></Put>
      <Put x={960} y={450} at={say('sends messages', -0.2)} tilt={1}><StepCard name="messages" w={430} h={450} size={62} colour={P.red}><Envelope size={280} /></StepCard></Put>
      <Put x={1560} y={450} at={say("can't be undone", -0.5)} tilt={-1}><StepCard name="no way back" w={430} h={450} size={62} colour={P.red}><Scissors size={170} /></StepCard></Put>
      <Strip x={960} y={850} size={70} tone="red" tilt={-1} at={say('would be expensive', -0.1)}>ask first</Strip>
    </>
  );
};

const NoNeed: FC = () => {
  const say = useSay();
  return (
    <>
      {([['menu', 'reads the menu', <SpecialsBoard key="a" size={190} />], ['documents', 'searches the documents', <NoteFolder key="b" size={250} label="docs" />], ['draft', 'writes a draft', <FileSheet key="c" w={170} name="draft" colour={P.blue} />]] as const).map(([t, p, art], i) => (
        <div key={t}>
          <Put x={360 + i * 600} y={400} at={i ? say(p, -0.2) : 0} tilt={i - 1}><StepCard name={t} w={430} h={430} size={58} colour={P.green}>{art}</StepCard></Put>
          <Mark x={360 + i * 600} y={790} ok size={180} at={say(p, 0.1)} />
        </div>
      ))}
    </>
  );
};

const LeaveOut: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={430} at={0} tilt={-2}><StepCard name="refund" w={430} h={430} size={62}><div style={{ transform: 'rotate(35deg)' }}><Wrench size={120} /></div></StepCard></Put>
      <Mark x={520} y={420} size={360} at={say("shouldn't be there", -0.1)} />
      <Strip x={520} y={800} size={60} tone="cream" tilt={-1} at={say("shouldn't be there", 0.1)}>not needed</Strip>
      <Put x={1360} y={430} at={say('Approval is for', -0.2)} tilt={1}><StepCard name="supplier order" w={500} h={430} size={56} colour={P.red}><RubberStamp size={250} /></StepCard></Put>
      <Strip x={1360} y={800} size={60} tone="red" tilt={1} at={say('needed and risky', -0.1)}>needed and risky</Strip>
    </>
  );
};

const TheGate: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={310} y={400} at={0} style={lift}><ModelHead size={310} /></Put>
      <Put x={1590} y={420} at={4} style={lift}><CodeLaptop size={400} /></Put>
      <Put x={950} y={390} at={say('a gate between', -0.1)} style={lift}><Gate size={370} iron={P.red} /></Put>
      <Thread from={[510, 400]} to={[735, 400]} bend={0} width={14} arrow at={say("the model's request", 0)} />
      <Put x={950} y={810} at={say('asks a person', -0.3)} style={lift}><Staff size={300} /></Put>
      <Strip x={1400} y={810} size={62} tone="red" tilt={-1} at={say('asks a person', 0)}>is this ok?</Strip>
      <Strip x={420} y={810} size={62} tone="ink" tilt={1} at={say('the tool is risky', -0.1)}>risky tool</Strip>
    </>
  );
};

const RealInputs: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={450} at={say('sees the real', -0.4)} tilt={-1}><RowCard head="Supplier order" w={680} colour={P.blue} rows={[{ k: 'item', v: 'lemonade' }, { k: 'quantity', v: '100', mark: true }]} /></Put>
      <Mark x={1000} y={680} ok size={170} at={say('real inputs', 0)} />
      <Put x={1440} y={400} at={say('not a summary', -0.1)} tilt={2}><Memo w={650} size={62} colour={P.steel} lines={[{ text: 'Summary' }, { text: 'Some drinks for' }, { text: 'Friday.' }]} /></Put>
      <Mark x={1430} y={420} size={280} at={say('the model wrote', -0.1)} />
      <Strip x={1400} y={820} size={60} tone="red" tilt={-1} at={say('the wrong quantity', -0.1)}>check the quantity</Strip>
    </>
  );
};

const ClearYes: FC = () => {
  const say = useSay();
  return (
    <>
      {([['yes', 'a clear yes', true], ['…', 'Silence counts', false], ['maybe', 'an answer that', false]] as const).map(([t, p, ok], i) => (
        <div key={t}>
          <Put x={360 + i * 600} y={360} at={say(p, -0.2)} tilt={i - 1}><Bubble size={78} tone={ok ? 'green' : 'cream'}>{t}</Bubble></Put>
          <Mark x={360 + i * 600} y={650} ok={ok} size={210} at={say(p, 0.3)} />
        </div>
      ))}
      <Strip x={360} y={880} size={58} tone="cream" tilt={-1} at={say('runs the tool', 0)}>the tool runs</Strip>
      <Strip x={1260} y={880} size={58} tone="red" tilt={1} at={say('counts as no', 0)}>counts as no</Strip>
    </>
  );
};

const NoGoesBack: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1540} y={450} at={0} style={lift}><Staff size={390} /></Put>
      <Put x={400} y={450} at={0} style={lift}><ModelHead size={360} /></Put>
      <Put x={1050} y={450} at={say('A no goes', -0.1)} moveAt={say('to the model', -0.1)} to={[880, 450]} tilt={-1}><Memo w={570} size={62} colour={P.slate} lines={[{ text: 'Tool result' }, { text: 'Staff said no', mark: true }]} /></Put>
      <Strip x={450} y={790} size={58} tone="red" tilt={-1} at={say('the conversation carries', 0)}>the chat carries on</Strip>
    </>
  );
};

const DontTry: FC = () => {
  const say = useSay();
  const again = say('keep rephrasing', -0.1);
  return (
    <>
      <Put x={560} y={450} at={0} tilt={-1}><Memo w={780} size={70} colour={P.red} lines={[{ text: 'Tool result' }, { text: 'Staff said no.' }, { text: "Don't try again.", at: say("don't try again", -0.1), mark: true }]} /></Put>
      {['Please order it.', 'Could you order it?', 'It needs ordering.'].map((t, i) => <Put key={t} x={1430} y={270 + i * 210} at={again + i * 12} tilt={i % 2 ? 1 : -1}><Bubble size={48} tone="blue">{t}</Bubble></Put>)}
      <Strip x={1400} y={890} size={44} tone="red" tilt={-1} at={say('until somebody gives', 0)}>until somebody gives in</Strip>
    </>
  );
};

const OurRun: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={300} y={430} at={0} style={lift}><Wrap size={230} /></Put>
      <Strip x={300} y={760} size={62} tone="cream" tilt={-1} at={say('vegan wraps', -0.1)}>4 wraps</Strip>
      <Put x={850} y={420} at={say('a hundred', -0.2)} style={lift}><Lemonade size={210} /></Put>
      <Strip x={850} y={760} size={62} tone="cream" tilt={1} at={say('a hundred', 0)}>100 lemonades</Strip>
      <Put x={1480} y={330} at={say('a yes first', -0.1)} tilt={-2}><Bubble size={84} tone="green">yes</Bubble></Put>
      <Put x={1560} y={580} at={say('then a no', -0.1)} tilt={2}><Bubble size={84}>no</Bubble></Put>
    </>
  );
};

const YesError: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={420} at={0} tilt={-1}><RowCard head="First request" w={620} colour={P.blue} rows={[{ k: 'items', v: 'both in one list', at: 0, mark: true }]} /></Put>
      <Put x={480} y={780} at={say('got the yes', -0.2)} tilt={2} style={lift}><RubberStamp size={270} /></Put>
      <Thread from={[820, 430]} to={[1060, 430]} bend={0} width={14} tone="cream" arrow at={say('so the tool', -0.1)} />
      <Put x={1410} y={430} at={say('an error', -0.3)} tilt={1.5}><Memo w={620} size={74} colour={P.red} lines={[{ text: 'Error' }, { text: 'wrong inputs', mark: true }]} /></Put>
      <Strip x={1410} y={790} size={62} tone="red" tilt={-1} at={say('an error', 0)}>nothing sent</Strip>
    </>
  );
};

const ThenNo: FC = () => {
  const say = useSay();
  const no = say('the answer was no', 0);
  return (
    <>
      <Put x={380} y={430} at={0} tilt={-1}><Request item="vegan wrap" n="4" w={460} /></Put>
      <Put x={930} y={430} at={say('properly this', -0.2)} tilt={1}><Request w={460} /></Put>
      <Mark x={380} y={760} size={180} at={no} />
      <Mark x={930} y={760} size={180} at={no + 7} />
      <Put x={1540} y={430} at={say('Nothing was', -0.4)}><Missing w={410} h={380} size={60}>supplier's inbox</Missing></Put>
      <Strip x={1540} y={760} size={66} tone="red" tilt={-1} at={say('Nothing was', 0)}>empty</Strip>
    </>
  );
};

const OneCall: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={370} at={0} tilt={-1}><RowCard head="First request" w={480} colour={P.blue} rows={[{ k: 'inputs', v: 'wrong' }]} /></Put>
      <Put x={400} y={760} at={say('counted for', -0.2)} tilt={2} style={lift}><RubberStamp size={290} /></Put>
      {[0, 1].map((i) => (
        <div key={i}>
          <Put x={1020 + i * 540} y={370} at={say('The corrected', i * 0.2 - 0.1)} tilt={1 - i * 2}><RowCard head="Corrected" w={440} colour={P.blue} rows={[{ k: 'inputs', v: 'right' }]} /></Put>
          <Put x={1020 + i * 540} y={750} at={say('needed a new', i * 0.15 - 0.1)}><Missing w={330} h={280} size={54} colour={P.redInk}>needs its own yes</Missing></Put>
        </div>
      ))}
    </>
  );
};

const Tomorrow: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={400} at={0} style={lift}><Clock size={350} spin={8} /></Put>
      <Strip x={360} y={720} size={64} tone="ink" tilt={-1} at={say('until tomorrow', -0.1)}>tomorrow?</Strip>
      <Put x={830} y={410} at={say('saves the conversation', -0.2)} tilt={-2} style={lift}><Notebook size={250} label="Chat" /></Put>
      <Put x={1190} y={410} at={say('the open request', -0.2)} tilt={2}><Request w={340} /></Put>
      <Strip x={1010} y={720} size={64} tone="red" tilt={1} at={say('saves the conversation', 0.2)}>saved</Strip>
      <Put x={1620} y={400} at={say('continues when', -0.1)} tilt={2}><Bubble size={90} tone="green">yes</Bubble></Put>
      <Strip x={1620} y={720} size={64} tone="ink" tilt={-1} at={say('continues when', 0.2)}>go on</Strip>
    </>
  );
};

const BuiltIn: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={450} at={0} tilt={-1} style={lift}><PackageBox w={520} h={520} name="agent SDK"><RubberStamp size={250} /></PackageBox></Put>
      <Put x={1310} y={370} at={say("allowed in advance", -0.5)} tilt={1}><Memo w={860} size={72} colour={P.green} lines={[{ text: 'Allowed in advance' }, { text: 'check stock' }, { text: 'send order ?', at: say("allowed in advance", 0.4), mark: true }]} /></Put>
      <Strip x={1310} y={790} size={64} tone="red" tilt={-1} at={say("won't ask again", -0.1)}>won't ask again</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={500} at={0} tilt={-2} style={lift}><RubberStamp size={490} mark="APPROVED" /></Put>
      <Strip x={1290} y={300} size={80} tone="ink" tilt={-1} at={say('spends money', -0.1)}>spends money</Strip>
      <Strip x={1290} y={510} size={80} tone="ink" tilt={1} at={say('reaches other', -0.1)}>reaches people</Strip>
      <Strip x={1290} y={720} size={80} tone="red" tilt={-1} at={say("can't be undone", -0.2)}>can't be undone</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1560} y={610} at={6} tilt={3} style={lift}><RubberStamp size={400} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: Drafts, push: true },
  { Scene: IfAgreed },
  { Scene: YesYes, ground: 'wood' },
  { Scene: Expensive, ground: 'night' },
  { Scene: NoNeed },
  { Scene: LeaveOut, ground: 'blueprint' },
  { Scene: TheGate },
  { Scene: RealInputs, ground: 'wood' },
  { Scene: ClearYes, ground: 'dark' },
  { Scene: NoGoesBack, ground: 'map' },
  { Scene: DontTry },
  { Scene: OurRun, ground: 'wood' },
  { Scene: YesError, ground: 'blueprint' },
  { Scene: ThenNo, ground: 'night' },
  { Scene: OneCall },
  { Scene: Tomorrow, ground: 'map' },
  { Scene: BuiltIn, ground: 'wood' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 16.4',
  title: 'When should an agent ==ask a person first?==',
  Art: () => <Motif />,
};
