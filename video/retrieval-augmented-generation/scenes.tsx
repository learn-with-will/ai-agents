// AI Agents 10.1, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red binder is the motif: the café's own documents. A yellow-topped card is a chunk; the drawer is the index.
import type { FC, ReactNode } from 'react';
import {
  Binder, Bubble, CafeSet, Checklist, ChunkCard, CodeLaptop, Coin, EndCard, FileSheet, Figure, Guest, Half, IndexDrawer, lift, Mark, ModelHead, NumberStrip, P, Put,
  Question, Ranking, RowCard, Scissors, SearchBox, Staff, Strike, Strip, Thread, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={570} tilt={3} style={lift}><Binder size={510} /></Put>;
const DOCS = ['faq', 'allergens', 'catering'];

const NoTool: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={440} y={740} at={0} style={lift}><Guest size={470} /></Put>
      <Put x={1330} y={190} at={say('if the croissant', -0.3)} tilt={-1}><Bubble size={60} w={740}>Does the croissant contain nuts?</Bubble></Put>
      <Put x={1440} y={640} at={say('No tool')} style={lift}><ModelHead size={390} /></Put>
      <Put x={1720} y={440} at={say('has never seen')} tilt={6}><Question size={170} /></Put>
      <Strip x={1400} y={930} size={50} tone="red" tilt={-1} at={say('has never seen')}>never seen your papers</Strip>
    </>
  );
};

const Papers: FC = () => {
  const say = useSay();
  const cues = ['common questions', 'an allergen sheet', 'some notes'];
  return (
    <>
      <Put x={360} y={510} at={0} tilt={-3} style={lift}><Binder size={450} /></Put>
      {DOCS.map((d, i) => (
        <div key={d}>
          <Put x={860 + i * 390} y={440} at={say(cues[i])} tilt={[-2, 1.5, -1][i]} style={lift}><FileSheet w={330} name={d} colour={i === 1 ? P.red : P.slate} /></Put>
          <Strip x={860 + i * 390} y={790} size={42} tone="cream" tilt={i % 2 ? 1 : -1} at={say(cues[i], 0.2)}>{['questions', 'allergens', 'catering'][i]}</Strip>
        </div>
      ))}
    </>
  );
};

const Guessing: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={620} at={0} style={lift}><ModelHead size={410} /></Put>
      <Put x={640} y={230} at={say('only guess', -0.3)} tilt={-1}><Bubble size={70}>No nuts, I guess?</Bubble></Put>
      <Put x={1500} y={620} at={say('so your program', -0.2)} style={lift}><CodeLaptop size={500} /></Put>
      <Thread from={[1220, 600]} to={[720, 600]} bend={0} tone="cream" width={13} arrow at={say('hand it')} />
      <Put x={970} y={600} at={say('the right part')} tilt={2} style={lift}><ChunkCard title="Croissant" w={310} colour={P.red} /></Put>
      <Strip x={970} y={880} size={60} tone="red" tilt={-1} at={say('the right part')}>the right part</Strip>
    </>
  );
};

const PasteAll: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={530} y={530} at={0} tilt={-1} style={lift}><div style={{ width: 760, height: 700, boxSizing: 'border-box', background: P.slate, color: P.cream, fontFamily: '"Playfair Display"', fontWeight: 900, fontSize: 72, padding: '20px 40px' }}>the prompt</div></Put>
      {DOCS.map((d, i) => <Put key={d} x={290 + i * 240} y={540 + i * 50} at={say('put all of them', i * 0.25)} tilt={[-3, 1, 3][i]} style={lift}><FileSheet w={232} name={d} colour={i === 1 ? P.red : P.blue} /></Put>)}
      <Figure x={1430} y={390} to={400} at={say('four hundred')} size={300} />
      <Strip x={1430} y={600} size={64} tone="ink" tilt={-1} at={say('hundred words')}>words in all</Strip>
      <Mark x={1430} y={800} ok size={190} at={say('the right answer')} />
    </>
  );
};

const StopsWorking: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={530} y={740} at={0} tilt={-1} style={lift}><div style={{ width: 460, height: 330, boxSizing: 'border-box', background: P.slate, color: P.cream, fontFamily: '"Playfair Display"', fontWeight: 900, fontSize: 60, padding: '110px 40px 0', textAlign: 'center' }}>the prompt</div></Put>
      {Array.from({ length: 7 }, (_, i) => <Put key={i} x={350 + (i % 4) * 120} y={270 + Math.floor(i / 4) * 90 + (i % 2) * 24} at={3 + i * 5} tilt={((i * 37) % 17) - 8} style={lift}><FileSheet w={210} name="doc" colour={[P.red, P.blue, P.green][i % 3]} /></Put>)}
      <Strip x={530} y={960} size={58} tone="red" tilt={-1} at={say("don't fit")}>too long to fit</Strip>
      {[0, 1, 2, 3].map((i) => <Put key={i} x={1120 + i * 185} y={420} at={say('sending them all', i * 0.3)} tilt={i * 9} style={lift}><Coin size={165} /></Put>)}
      <Strip x={1400} y={620} size={58} tone="cream" tilt={1} at={say('costs too much')}>paid on every request</Strip>
      <Put x={1400} y={810} at={say('one sentence')} tilt={-1} style={lift}><div style={{ background: P.cream, color: P.ink, fontFamily: '"Special Elite"', fontSize: 56, padding: '26px 40px 14px', whiteSpace: 'nowrap' }}>one sentence of answer</div></Put>
    </>
  );
};

const Rag: FC = () => {
  const say = useSay();
  const at = [say('find just'), say('add them'), say('before the model')];
  const art: ReactNode[] = [<ChunkCard title="Croissant" w={340} />, <RowCard head="prompt" w={340} rows={[{ k: 'question' }, { k: 'passages', mark: true }]} />, <ModelHead size={290} />];
  return (
    <>
      {art.map((a, i) => (
        <div key={i}>
          <Put x={400 + i * 560} y={430} at={i ? at[i] : 0} tilt={[-2, 1.5, 0][i]} style={lift}>{a}</Put>
          <Strip x={400 + i * 560} y={790} size={78} tone={i === 1 ? 'red' : 'cream'} tilt={i % 2 ? 1 : -1} at={at[i]}>{['find', 'add', 'answer'][i]}</Strip>
          {i > 0 && <Thread from={[610 + (i - 1) * 560, 430]} to={[750 + (i - 1) * 560, 430]} bend={0} tone="cream" width={13} arrow at={at[i]} />}
        </div>
      ))}
    </>
  );
};

const CHUNKS = ['Croissant', 'Scone', 'Tea', 'Flat white'];
const Cutting: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={500} y={160} size={52} tone="red" tilt={-1} at={say('happens once')}>once, ahead of time</Strip>
      <Put x={400} y={600} at={0} tilt={-2} style={lift}><FileSheet w={480} name="allergens" colour={P.red} /></Put>
      <Put x={830} y={590} at={say('You split')} tilt={90} style={lift}><Scissors size={210} colour={P.steel} open={0.8} /></Put>
      {CHUNKS.map((c, i) => <Put key={c} x={1240 + (i % 2) * 400} y={400 + Math.floor(i / 2) * 270} at={say('small pieces', i * 0.15)} tilt={[-2, 2, 1.5, -1.5][i]} style={lift}><ChunkCard title={c} w={350} /></Put>)}
      <Strip x={1440} y={880} size={64} tone="cream" tilt={1} at={say('called chunks')}>chunks</Strip>
    </>
  );
};

const Numbers: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={470} at={0} tilt={-2} style={lift}><ChunkCard title="Croissant" w={560} rules={3} /></Put>
      <Thread from={[770, 470]} to={[890, 470]} bend={0} width={14} arrow at={say('a list of numbers', -0.3)} />
      <Put x={1350} y={470} at={say('a list of numbers')} tilt={1} style={lift}><NumberStrip size={58} at={say('a list of numbers')} values={['0.021', '-0.032', '0.004']} /></Put>
      <Strip x={440} y={820} size={60} tone="ink" tilt={1} at={say('its meaning')}>its meaning</Strip>
      <Strip x={1370} y={820} size={80} tone="red" tilt={-1} at={say('an embedding')}>embedding</Strip>
    </>
  );
};

const Index: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={660} y={600} at={0} style={lift}><IndexDrawer w={920} /></Put>
      <Put x={420} y={200} at={2} moveAt={say('go into')} outAt={say('go into', 0.5)} to={[540, 400]} tilt={-3} style={lift}><ChunkCard title="Croissant" w={300} /></Put>
      <Put x={920} y={200} at={say('their numbers')} moveAt={say('go into')} outAt={say('go into', 0.5)} to={[800, 400]} tilt={2} style={lift}><NumberStrip size={40} values={['0.021', '-0.032']} /></Put>
      <Put x={1510} y={440} at={say('which is where')} style={lift}><CodeLaptop size={440} /></Put>
      <Thread from={[1330, 560]} to={[1130, 640]} bend={-0.1} tone="cream" width={13} arrow at={say('your code will')} />
      <Strip x={1510} y={750} size={58} tone="red" tilt={1} at={say('will search')}>searches here</Strip>
    </>
  );
};

const EveryQuestion: FC = () => {
  const say = useSay();
  return (
    <>
      <Strip x={470} y={150} size={60} tone="red" tilt={-1} at={say('every question', -0.3)}>for every question</Strip>
      <Put x={360} y={730} at={0} style={lift}><Guest size={460} /></Put>
      <Put x={690} y={340} at={say('asks about', -0.4)} tilt={-1}><Bubble size={56} w={720}>Does the croissant contain nuts?</Bubble></Put>
      <Put x={960} y={760} at={say('your code turns', -0.1)} style={lift}><CodeLaptop size={420} /></Put>
      <Thread from={[1180, 760]} to={[1290, 760]} bend={0} width={13} arrow at={say('turns the question')} />
      <Put x={1555} y={760} at={say('turns the question')} tilt={1.5} style={lift}><NumberStrip size={42} at={say('turns the question', 0.3)} values={['-0.032', '0.021']} /></Put>
      <Strip x={1540} y={930} size={48} tone="ink" tilt={-1} at={say('numbers too')}>numbers too</Strip>
    </>
  );
};

const Closest: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={560} at={0} style={lift}><IndexDrawer w={740} /></Put>
      <Thread from={[900, 540]} to={[1050, 540]} bend={0} tone="cream" width={14} arrow at={say('sends back')} />
      <Put x={1420} y={540} at={say('sends back', 0.1)} tilt={1} style={lift}><Ranking head="closest chunks" w={680} size={66} rows={[{ name: 'Croissant', at: say('the croissant section'), mark: true }, { name: 'Scone', at: say('three closest') }, { name: 'Tea', at: say('three closest', 0.2) }]} /></Put>
      <Strip x={1420} y={900} size={46} tone="red" tilt={-1} at={say('allergen sheet')}>from the allergen sheet</Strip>
    </>
  );
};

const IntoPrompt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={530} at={0} tilt={-1.5} style={lift}><RowCard head="prompt" w={600} rows={[{ k: 'question', v: 'Does the croissant contain nuts?' }, { k: 'chunk 1', v: 'Croissant', at: say('adds those'), mark: true }, { k: 'chunk 2', v: 'Scone', at: say('adds those', 0.25) }, { k: 'chunk 3', v: 'Tea', at: say('adds those', 0.5) }]} /></Put>
      <Thread from={[970, 520]} to={[1190, 520]} bend={0} tone="cream" width={14} arrow at={say('the model reads')} />
      <Put x={1450} y={500} at={say('so the model', -0.2)} style={lift}><ModelHead size={420} /></Put>
      <Strip x={1450} y={830} size={58} tone="red" tilt={1} at={say('only the passages')}>only what it needs</Strip>
    </>
  );
};

const Answered: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1440} y={690} at={0} style={lift}><ModelHead size={410} /></Put>
      <Put x={1345} y={160} at={say('it can say')} tilt={-1}><Bubble size={52} w={860} side="right">The allergen sheet says it may contain traces of nuts.</Bubble></Put>
      <Put x={560} y={690} at={say('allergen sheet', -0.3)} tilt={2} style={lift}><ChunkCard title="Croissant" w={620} colour={P.red} lines={[{ text: 'wheat, milk and egg' }, { text: 'traces of nuts', mark: true, at: say('traces of nuts') }]} /></Put>
    </>
  );
};

const AsTool: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={510} at={0} style={lift}><ModelHead size={340} /></Put>
      <Put x={330} y={830} at={say('be a tool')} tilt={-1} style={lift}><SearchBox text="search" w={420} size={62} /></Put>
      <Put x={920} y={320} at={say('Two lattes', -0.2)} tilt={-1}><Bubble size={60}>Two lattes, please.</Bubble></Put>
      <Strip x={1530} y={320} size={60} tone="cream" tilt={1} at={say('needs no search')}>no search</Strip>
      <Put x={920} y={680} at={say('but a nut', -0.1)} tilt={1}><Bubble size={56}>He's allergic to nuts.</Bubble></Put>
      <Strip x={1530} y={680} size={76} tone="red" tilt={-1} at={say('allergy does')}>search</Strip>
    </>
  );
};

const Myth: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={400} at={0} style={lift}><ModelHead size={330} /></Put>
        <Put x={480} y={730} at={say("can't make", -0.3)} tilt={-1} style={lift}><div style={{ background: P.cream, color: P.ink, fontFamily: '"Playfair Display"', fontWeight: 900, fontSize: 62, lineHeight: 1.15, padding: '22px 34px 30px', textAlign: 'center' }}>It can't make<br />things up</div></Put>
        <Strike x={480} y={730} w={560} at={say('But it answers')} />
      </Half>
      <Half side="right" kind="paper" at={0}>
        <Put x={1440} y={410} at={say('But it answers')} tilt={2} style={lift}><ChunkCard title="Croissant" w={620} colour={P.red} lines={[{ text: 'No nuts are used' }, { text: 'in our kitchen.' }]} /></Put>
        <Mark x={1690} y={560} size={170} at={say('can be wrong')} />
        <Strip x={1440} y={800} size={60} tone="red" tilt={-1} at={say('can be wrong')}>a wrong passage</Strip>
      </Half>
    </>
  );
};

const GoesWrong: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={380} y={520} at={0} tilt={-3} style={lift}><Binder size={440} /></Put>
      <Checklist x={1210} y={520} w={1080} size={72} tilt={0.5} at={say('may find', -0.2)} items={[{ text: 'finds nothing useful', at: say('nothing useful') }, { text: 'the wrong passage', at: say('wrong passage') }, { text: 'an old document', at: say("that's out of date") }, { text: 'the model ignores it', at: say('ignore what') }]} />
    </>
  );
};

const DontKnow: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={650} at={0} style={lift}><ModelHead size={420} /></Put>
      <Put x={810} y={240} at={say("I don't know")} tilt={-1}><Bubble size={76} w={1000}>I don't know. Please ask the staff.</Bubble></Put>
      <Thread from={[720, 680]} to={[1190, 680]} bend={0.12} tone="cream" width={14} arrow at={say('ask the staff')} />
      <Put x={1450} y={660} at={5} style={lift}><Staff size={460} /></Put><Strip x={790} y={950} size={54} tone="red" tilt={-1} at={say('could hurt')}>it could hurt someone</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={390} y={440} at={0} tilt={-3} style={lift}><Binder size={390} /></Put>
      <Thread from={[620, 440]} to={[770, 440]} bend={0} width={14} arrow at={say('finds the passages')} />
      <Put x={980} y={440} at={say('finds the passages', 0.2)} tilt={1.5} style={lift}><ChunkCard title="Croissant" w={370} /></Put>
      <Thread from={[1190, 440]} to={[1320, 440]} bend={0} width={14} arrow at={say('the model answers', -0.2)} />
      <Put x={1530} y={440} at={say('the model answers', -0.2)} style={lift}><ModelHead size={350} /></Put>
      <Strip x={680} y={830} size={64} tone="ink" tilt={-1} at={say('finds the passages')}>your code finds</Strip>
      <Strip x={1470} y={830} size={64} tone="red" tilt={1} at={say('the model answers')}>it answers</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1580} y={660} at={6} tilt={3} style={lift}><Binder size={350} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: NoTool, push: true },
  { Scene: Papers, ground: 'wood' },
  { Scene: Guessing, ground: 'night' },
  { Scene: PasteAll },
  { Scene: StopsWorking, ground: 'wood' },
  { Scene: Rag, ground: 'dark' },
  { Scene: Cutting, ground: 'blueprint' },
  { Scene: Numbers },
  { Scene: Index, ground: 'wood' },
  { Scene: EveryQuestion, ground: 'map', still: 8.6 },
  { Scene: Closest, ground: 'blueprint' },
  { Scene: IntoPrompt, ground: 'night' },
  { Scene: Answered, push: true },
  { Scene: AsTool, ground: 'wood', still: 9.2 },
  { Scene: Myth, still: 8 },
  { Scene: GoesWrong },
  { Scene: DontKnow, ground: 'night' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 10.1',
  title: 'How does a model answer ==from your documents?==',
  Art: () => <Motif />,
};
