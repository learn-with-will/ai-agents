// AI Agents 10.5, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red magnifier is the motif: the search tool in the model's hands. A yellow-topped card is a passage; the laptop is your code.
import type { FC, ReactNode } from 'react';
import {
  Bubble, CafeSet, Checklist, ChunkCard, CodeLaptop, EndCard, FACE, Figure, Guest, lift, LoopArrow, Magnifier, Mark, Memo, ModelHead, P, Put,
  Question, RowCard, SearchBox, Signpost, Staff, StopSign, Strike, Strip, Thread, ToolLabel, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={560} tilt={-4} style={lift}><Magnifier size={540} colour={P.red} /></Put>;
/** The model with the search tool in its hand. */
const WithTool: FC<{ x: number; y: number; at?: number; toolAt?: number; size?: number }> = ({ x, y, at = -1, toolAt = -1, size = 400 }) => (
  <>
    <Put x={x} y={y} at={at} style={lift}><ModelHead size={size} /></Put>
    <Put x={x + size * 0.68} y={y + size * 0.2} at={toolAt} tilt={-12} style={lift}><Magnifier size={size * 0.62} colour={P.red} /></Put>
  </>
);

const TwoLattes: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={340} y={740} at={0} style={lift}><Guest size={450} /></Put>
      <Put x={835} y={690} at={say('two lattes', -0.2)} tilt={-1}><Bubble size={52}>Two lattes, please.</Bubble></Put>
      <Put x={1460} y={380} at={say('our program')} style={lift}><CodeLaptop size={440} /></Put>
      {[0, 1, 2].map((i) => <Put key={i} x={1330 + i * 180} y={700 + (i % 2) * 40} at={say('searched before', i * 0.2)} tilt={[-5, 2, 6][i]} style={lift}><ChunkCard title={['FAQ', 'Tea', 'Wi-Fi'][i]} w={250} /></Put>)}
      <Strip x={1470} y={930} size={52} tone="red" tilt={-1} at={say("doesn't need")}>not needed</Strip>
    </>
  );
};

const Distract: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={560} at={0} style={lift}><ModelHead size={400} /></Put>
      {([[400, 330, 'FAQ'], [1520, 330, 'Tea'], [400, 740, 'Wi-Fi']] as const).map(([x, y, t], i) => <Put key={t} x={x} y={y} at={say('three random', i * 0.25 - 0.1)} tilt={[-4, 4, 3][i]} style={lift}><ChunkCard title={t} w={420} /></Put>)}
      <Put x={1300} y={640} at={say('they only')} tilt={10}><Question size={150} /></Put>
      <Strip x={1500} y={860} size={62} tone="red" tilt={-1} at={say('distract the')}>a distraction</Strip>
    </>
  );
};

const LongOne: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={350} y={650} at={0} style={lift}><Guest size={480} /></Put>
      <Put x={980} y={260} at={say('Can my lad', -0.2)} tilt={-1}><Bubble size={62} w={1260}>Can my lad have the croissant, he's allergic to nuts?</Bubble></Put>
      <Thread from={[1180, 400]} to={[1235, 585]} bend={0.1} tone="cream" width={13} arrow at={say('a long sentence')} />
      <Put x={1240} y={720} at={say('about one fact', -0.2)} tilt={1.5} style={lift}><Memo w={840} size={84} lines={[{ text: 'croissant nuts', mark: true }]} /></Put>
      <Strip x={1240} y={900} size={58} tone="red" tilt={-1} at={say('one fact')}>one fact</Strip>
    </>
  );
};

const GiveTool: FC = () => {
  const say = useSay();
  return (
    <>
      <WithTool x={480} y={470} at={0} toolAt={say('make search')} size={450} />
      <Strip x={540} y={860} size={60} tone="red" tilt={-1} at={say('one of its tools')}>search is a tool</Strip>
      <Strip x={1370} y={270} size={64} tone="cream" tilt={1} at={say('when to look')}>when to look</Strip>
      <Put x={1370} y={520} at={say('a short query', -0.3)} style={lift}><SearchBox text="croissant nuts" w={840} size={72} typeAt={say('a short query', -0.2)} /></Put>
      <Strip x={1370} y={740} size={64} tone="cream" tilt={-1} at={say('of its own')}>in its own words</Strip>
    </>
  );
};

const TryAgain: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={520} at={0} style={lift}><LoopArrow size={400} spin={-1.2} /></Put>
      <Put x={1160} y={350} at={3} tilt={-1} style={lift}><SearchBox text="lad croissant" w={840} size={72} /></Put>
      <Mark x={1690} y={350} size={150} at={say("doesn't help")} />
      <Put x={1160} y={680} at={say('search again', -0.2)} tilt={1} style={lift}><SearchBox text="croissant nuts" w={840} size={72} typeAt={say('search again')} /></Put>
      <Mark x={1690} y={680} ok size={150} at={say('other words', 0.2)} />
    </>
  );
};

const SourceTags: FC = () => {
  const say = useSay();
  return (
    <>
      {([['Croissant', 'allergens'], ['Scone', 'allergens'], ['Tea', 'allergens']] as const).map(([t, f], i) => (
        <div key={t}>
          <Put x={400 + i * 560} y={430} at={i ? say('three closest', i * 0.2) : 0} tilt={[-2, 1.5, -1][i]} style={lift}><ChunkCard title={t} w={470} rules={3} /></Put>
          <Strip x={400 + i * 560} y={660} size={46} tone="ink" tilt={i % 2 ? 1 : -1} at={say('its file', i * 0.2)}>{f}</Strip>
        </div>
      ))}
      <Strip x={960} y={880} size={66} tone="red" tilt={-1} at={say('where an answer')}>it can name the source</Strip>
    </>
  );
};

const Warning: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={540} at={0} tilt={-2} style={lift}><ToolLabel w={720} rows={4} lines={[{ text: 'searches docs' }, { text: '3 passages' }, { text: 'may not answer', at: say('may not answer', -0.2), mark: true }, { text: 'the question', at: say('the question', -0.1), mark: true }]} /></Put>
      <Put x={1450} y={400} at={say('the closest three', -0.2)} tilt={3} style={lift}><ChunkCard title="Wi-Fi" w={480} /></Put>
      <Mark x={1650} y={540} size={170} at={say('none of them')} />
      <Strip x={1450} y={780} size={56} tone="red" tilt={-1} at={say('none of them')}>closest, but no fit</Strip>
    </>
  );
};

const Sheet: FC<{ children: ReactNode; w?: number }> = ({ children, w = 960 }) => (
  <div style={{ width: w, background: P.cream, borderTop: `20px solid ${P.slate}`, padding: '40px 56px 46px', boxSizing: 'border-box', color: P.ink, fontFamily: FACE.type, fontSize: 60, lineHeight: 1.5 }}>
    <div style={{ fontFamily: FACE.serif, fontWeight: 900, fontSize: 76, lineHeight: 1, marginBottom: 34 }}>instructions</div>{children}
  </div>
);
const OldRule: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={640} y={490} at={0} style={lift}><Sheet>{[0.9, 0.7].map((x) => <div key={x} style={{ width: `${x * 100}%`, height: 20, background: '#a9a390', margin: '0 0 34px' }} />)}You can't see allergens.</Sheet></Put>
      <Strike x={565} y={600} w={780} tilt={-1} at={say('so take it out', -0.2)} />
      <Strip x={1510} y={400} size={62} tone="cream" tilt={1} at={say('The old rule')}>the old rule</Strip>
      <Strip x={1510} y={640} size={66} tone="red" tilt={-1} at={say('so take it out')}>take it out</Strip>
    </>
  );
};

const Clash: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={540} at={0} style={lift}><Signpost size={600} left="can't" right="can" /></Put>
      <Put x={1360} y={470} at={say('the two contradict', -0.2)} style={lift}><ModelHead size={400} /></Put>
      <Put x={1660} y={280} at={say('contradict')} tilt={8}><Question size={180} /></Put>
      <Strip x={1360} y={840} size={62} tone="red" tilt={-1} at={say('the choice is')}>left to the model</Strip>
    </>
  );
};

const NewRules: FC = () => {
  const say = useSay();
  return (
    <Checklist x={960} y={520} w={1500} size={84} tilt={-0.6} at={0} items={[
      { text: 'answer only from the passages', ok: true, at: say('answer only') },
      { text: 'name the document', ok: true, at: say('name the document') },
      { text: "say when you don't know", ok: true, at: say('say so') },
      { text: 'send them to the staff', ok: true, at: say('send the customer') },
    ]} />
  );
};

const TwoSearches: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={330} at={0} tilt={-1}><Bubble size={60} w={820}>A flat white without dairy? And is the croissant OK for my nut allergy?</Bubble></Put>
      <Put x={430} y={780} at={say('The model wrote', -0.3)} style={lift}><ModelHead size={300} /></Put>
      <Put x={1360} y={650} at={say('The model wrote')} tilt={-1} style={lift}><SearchBox text="flat white dairy" w={840} size={62} typeAt={say('The model wrote')} /></Put>
      <Put x={1360} y={860} at={say('two short')} tilt={1} style={lift}><SearchBox text="croissant nuts" w={840} size={62} typeAt={say('two short')} /></Put>
      <Strip x={1440} y={270} size={58} tone="cream" tilt={1} at={say('without dairy')}>no dairy</Strip>
      <Strip x={1440} y={420} size={58} tone="cream" tilt={-1} at={say('a nut allergy')}>a nut allergy</Strip>
    </>
  );
};

const Dog: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={340} y={740} at={0} style={lift}><Guest size={450} /></Put>
      <Put x={1360} y={180} at={4} tilt={-1}><Bubble size={60} w={800}>Can I bring my dog inside?</Bubble></Put>
      <Put x={1300} y={640} at={say('The search came', 0.2)} tilt={2} style={lift}><ChunkCard title="Wi-Fi and seating" w={780} rules={3} /></Put>
    </>
  );
};

const Noticed: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={300} at={0} tilt={-3} style={lift}><ChunkCard title="Wi-Fi and seating" w={560} /></Put>
      <Mark x={640} y={400} size={150} at={say("didn't answer")} />
      <Put x={420} y={760} at={3} style={lift}><ModelHead size={340} /></Put>
      <Put x={1250} y={490} at={say('It said')} tilt={-1}><Bubble size={66} w={1000}>The documents don't mention dogs. Please check with our staff.</Bubble></Put>
      <Strip x={1250} y={850} size={62} tone="red" tilt={1} at={say('suggested asking')}>it knew it didn't know</Strip>
    </>
  );
};

const OwnIdea: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={600} y={480} at={0} tilt={-1.5} style={lift}><RowCard head="the answer" w={760} rows={[{ k: 'croissant', v: 'may have traces of nuts' }, { k: 'suggestion', v: 'a vegan wrap', at: say('a vegan wrap'), mark: true }, { k: 'suggestion', v: 'a fruit cup', at: say('a fruit cup'), mark: true }]} /></Put>
      <Put x={1450} y={400} at={say('no document says', -0.2)} tilt={6}><Question size={280} /></Put>
      <Strip x={1430} y={720} size={48} tone="red" tilt={-1} at={say('no document says')}>no document says so</Strip>
    </>
  );
};

const StillStaff: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={600} at={0} style={lift}><Staff size={560} /></Put>
      <Put x={1290} y={430} at={say('allergy questions', -0.2)} tilt={1.5} style={lift}><Memo w={820} size={84} colour={P.red} lines={[{ text: 'nut allergy?' }, { text: 'ask the staff', mark: true, at: say('go to the staff') }]} /></Put>
      <Strip x={1290} y={800} size={60} tone="cream" tilt={-1} at={say('with or without')}>with or without search</Strip>
    </>
  );
};

const CodeSearches: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={400} at={0} style={lift}><CodeLaptop size={560} /></Put>
      <Strip x={500} y={690} size={52} tone="red" tilt={-1} at={say('your code should')}>your code searches</Strip>
      <Put x={1370} y={430} at={say('If nearly every', -0.1)} tilt={1.5} style={lift}><RowCard head="help page" colour={P.slate} w={680} rows={[{ k: 'question 1', v: 'needs the manual', at: say('nearly every') }, { k: 'question 2', v: 'needs the manual', at: say('needs the documents') }, { k: 'question 3', v: 'needs the manual', at: say('needs the documents', 0.4) }]} /></Put>
      <Strip x={960} y={910} size={62} tone="ink" tilt={1} at={say('just search')}>then search every time</Strip>
    </>
  );
};

const Limit: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={500} at={0} style={lift}><LoopArrow size={440} spin={-1.4} stopAt={say('two searches')} /></Put>
      <Figure x={1010} y={400} from={0} to={2} at={say('two searches')} size={400} tone="cream" />
      <Strip x={1010} y={690} size={48} tone="cream" tilt={-1} at={say('for one question')}>searches at most</Strip>
      <Put x={1540} y={540} at={say('a limit', -0.1)} style={lift}><StopSign size={330} /></Put>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <WithTool x={520} y={450} at={0} toolAt={say('The model does')} size={450} />
      <Strip x={580} y={860} size={66} tone="red" tilt={-1} at={say('The model does')}>the model does</Strip>
      <Put x={1390} y={480} at={say('clear rules', -0.2)} tilt={1.5} style={lift}><RowCard head="rules" colour={P.slate} w={680} rows={[{ k: 'answer', v: 'only from the passages' }, { k: 'name', v: 'the document' }, { k: 'or say', v: "I don't know", mark: true }]} /></Put>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1610} y={810} at={6} tilt={-4} style={lift}><Magnifier size={300} colour={P.red} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: TwoLattes, push: true },
  { Scene: Distract, ground: 'night', still: 5.6 },
  { Scene: LongOne, ground: 'wood', still: 10.6 },
  { Scene: GiveTool, ground: 'dark', still: 9.1 },
  { Scene: TryAgain, ground: 'blueprint', still: 4.8 },
  { Scene: SourceTags, still: 8.7 },
  { Scene: Warning, ground: 'wood', still: 8.8 },
  { Scene: OldRule, ground: 'night', still: 8.7 },
  { Scene: Clash, ground: 'map' },
  { Scene: NewRules, still: 9.6 },
  { Scene: TwoSearches, ground: 'blueprint', still: 11 },
  { Scene: Dog, push: true },
  { Scene: Noticed, ground: 'night', still: 7.8 },
  { Scene: OwnIdea, ground: 'dark', still: 9 },
  { Scene: StillStaff, ground: 'wood' },
  { Scene: CodeSearches, still: 9.5 },
  { Scene: Limit, ground: 'blueprint' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 10.5',
  title: 'Who decides ==when to search the documents?==',
  Art: () => <Motif />,
};
