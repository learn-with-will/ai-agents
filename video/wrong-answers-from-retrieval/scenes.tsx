// AI Agents 10.6, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The old allergen sheet is the motif: red, dated 2026-09, and it says no nuts. Yellow-topped cards are passages.
import type { FC, ReactNode } from 'react';
import {
  Bubble, CafeSet, Checklist, ChunkCard, Croissant, EndCard, FACE, Guest, Half, IndexDrawer, lift, Magnifier, Mark, Missing, ModelHead, Notebook, P, PackageBox, Put,
  Question, Ranking, Scissors, SearchBox, Staff, Strike, Strip, Thread, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

/** One edition of the croissant entry on the allergen sheet. Red = the old one. */
const Allergens: FC<{ w?: number; old?: boolean }> = ({ w = 520, old }) => (
  <div style={{ width: w, background: old ? '#e9dfc0' : P.cream, color: P.ink, paddingBottom: w * 0.08 }}>
    <div style={{ background: old ? P.red : P.blue, color: P.cream, padding: `${w * 0.045}px ${w * 0.07}px ${w * 0.06}px` }}>
      <div style={{ fontFamily: FACE.serif, fontWeight: 900, fontSize: w * 0.13, lineHeight: 1.05 }}>Allergens</div>
      <div style={{ fontFamily: FACE.type, fontSize: w * 0.085, lineHeight: 1, marginTop: w * 0.035 }}>{old ? '2026-09' : 'current'}</div>
    </div>
    <div style={{ padding: `${w * 0.06}px ${w * 0.07}px 0`, fontFamily: FACE.type, fontSize: w * 0.09, lineHeight: 1.35 }}>
      <div style={{ fontFamily: FACE.serif, fontWeight: 900, fontSize: w * 0.105 }}>Croissant</div>
      <div style={{ width: '88%', height: w * 0.03, background: '#a9a390', margin: `${w * 0.045}px 0` }} />
      {old ? <>No nuts are used<br />in our kitchen.</> : <>May contain<br />traces of nuts.</>}
    </div>
  </div>
);
const Motif: FC = () => <Put x={1500} y={560} tilt={5} style={lift}><Allergens old w={540} /></Put>;

/** Typed text on a strip of paper. */
const Typed: FC<{ children: ReactNode; size?: number }> = ({ children, size = 56 }) => (
  <div style={{ background: P.cream, color: P.ink, fontFamily: FACE.type, fontSize: size, lineHeight: 1, padding: `${size * 0.5}px ${size * 0.45}px ${size * 0.32}px`, whiteSpace: 'pre' }}>{children}</div>
);

const NutFree: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={340} y={740} at={0} style={lift}><Guest size={450} /></Put>
      <Put x={840} y={660} at={say('if the croissant', -0.2)} tilt={-1}><Bubble size={54} w={560}>Is the croissant nut-free?</Bubble></Put>
      <Put x={1520} y={690} at={4} style={lift}><ModelHead size={390} /></Put>
      <Put x={1370} y={210} at={say('says yes', -0.1)} tilt={1}><Bubble size={52} w={800} side="right">Yes, our allergen sheet says no nuts are used in our kitchen.</Bubble></Put>
    </>
  );
};

const Almonds: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={420} at={0} style={lift}><Croissant size={640} /></Put>
      <Strip x={560} y={780} size={80} tone="red" tilt={-2} at={say('uses almonds')}>almonds</Strip>
      <Put x={1390} y={330} at={3} tilt={-1.5} style={lift}><Typed size={110}>nut-free</Typed></Put>
      <Strike x={1390} y={330} w={660} at={say('wrong')} />
      <Strip x={1390} y={560} size={60} tone="cream" tilt={1} at={say('Since December')}>since December</Strip>
      <Strip x={1390} y={780} size={50} tone="red" tilt={-1} at={say('someone ill')}>it can make someone ill</Strip>
    </>
  );
};

const LookFirst: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={390} y={490} at={0} tilt={-2} style={lift}><Notebook size={400} label="the chat" /></Put>
      {[0, 1, 2].map((i) => <Put key={i} x={1120 + i * 180} y={330 + i * 150} at={say('the passages the search', i * 0.2)} tilt={[-3, 1.5, -1][i]} style={lift}><ChunkCard title={`passage ${i + 1}`} w={480} /></Put>)}
      <Put x={1500} y={620} at={say('print them', -0.2)} tilt={-6} style={lift}><Magnifier size={420} colour={P.steel} /></Put>
      <Strip x={960} y={930} size={62} tone="red" tilt={-1} at={say('print them')}>print them or log them</Strip>
    </>
  );
};

const WhichPart: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={420} at={0} style={lift}><IndexDrawer w={560} label="search" /></Put>
      <Strip x={480} y={780} size={58} tone="red" tilt={-1} at={say('the wrong passage')}>wrong passage?</Strip>
      <Put x={1440} y={420} at={5} style={lift}><ModelHead size={390} /></Put>
      <Strip x={1440} y={780} size={58} tone="cream" tilt={1} at={say('misread')}>misread it?</Strip>
      <Put x={960} y={430} at={say('which part')}><Question size={260} /></Put>
    </>
  );
};

const ThreeCauses: FC = () => {
  const say = useSay();
  return (
    <>
      {[1, 2, 3].map((n, i) => (
        <Put key={n} x={400 + i * 560} y={520} at={i ? say('three causes', i * 0.25 - 0.25) : 0} tilt={[-2.5, 1.5, -1][i]} style={lift}>
          <div style={{ width: 420, background: P.cream, borderTop: `22px solid ${P.red}`, textAlign: 'center', padding: '10px 0 50px' }}>
            <div style={{ fontFamily: FACE.serif, fontWeight: 900, fontSize: 300, lineHeight: 1.15, color: P.redInk, fontVariantNumeric: 'lining-nums' }}>{n}</div>
            <div style={{ fontFamily: FACE.sans, fontWeight: 800, fontSize: 48, color: P.ink }}>{['old document', 'bad split', 'no answer'][i]}</div>
          </div>
        </Put>
      ))}
    </>
  );
};

const OldDoc: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={510} at={0} style={lift}><IndexDrawer w={620} /></Put>
      <Put x={1070} y={490} at={say("last quarter's", -0.2)} tilt={-3} style={lift}><Allergens old w={460} /></Put>
      <Put x={1580} y={490} at={say('so now there', -0.1)} tilt={2} style={lift}><Allergens w={460} /></Put>
      <Strip x={1070} y={890} size={54} tone="red" tilt={-1} at={say('just in case')}>just in case</Strip>
      <Strip x={1580} y={890} size={54} tone="cream" tilt={1} at={say('two croissant')}>now two</Strip>
    </>
  );
};

const OldWins: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={650} y={420} at={0} tilt={-1} style={lift}><Ranking head="croissant" w={1080} size={82} rows={[{ name: 'the old sheet', score: '0.855', mark: true, at: 5 }, { name: 'the current one', score: '0.801', at: 9 }]} /></Put>
      <Strip x={620} y={790} size={54} tone="cream" tilt={1} at={say('about dates')}>it doesn't know dates</Strip>
      <Put x={1510} y={450} at={say('The model then')} style={lift}><ModelHead size={360} /></Put>
      <Strip x={1510} y={790} size={54} tone="red" tilt={-1} at={say('the wrong passage')}>wrong passage</Strip>
    </>
  );
};

const OneVersion: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={430} at={0} tilt={-2} style={lift}><Allergens w={450} /></Put>
      <Mark x={620} y={640} ok size={170} at={say('one current version')} />
      <Put x={920} y={330} at={say('Move old', -0.2)} moveAt={say('out of the folder')} outAt={say('out of the folder', 0.55)} to={[1440, 420]} tilt={3} style={lift}><Allergens old w={340} /></Put>
      <Put x={1440} y={450} at={say('Move old', -0.1)} style={lift}><PackageBox w={560} h={480} name="archive" /></Put>
      <Strip x={420} y={890} size={54} tone="red" tilt={-1} at={say('date the documents')}>and date it</Strip>
      <Strip x={1440} y={830} size={54} tone="ink" tilt={1} at={say('rebuild the index')}>then rebuild the index</Strip>
    </>
  );
};

const BadSplit: FC = () => {
  const say = useSay();
  const cut = say('that separated');
  return (
    <>
      <Put x={595} y={420} at={0} moveAt={cut} to={[530, 390]} style={lift}><Typed size={68}>Croissant … almonds, so t</Typed></Put>
      <Put x={1405} y={420} at={0} moveAt={cut} to={[1465, 425]} style={lift}><Typed size={68}>hey may contain…</Typed></Put>
      <Put x={1090} y={650} at={say('two hundred')} style={lift}><Scissors size={210} open={0.35} /></Put>
      <Strip x={520} y={760} size={54} tone="cream" tilt={-1} at={say('two hundred', 0.3)}>every 200 characters</Strip>
      <Strip x={1520} y={760} size={54} tone="red" tilt={1} at={say('nut warning', -0.2)}>warning cut off</Strip>
    </>
  );
};

const Halves: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={510} y={420} at={0} tilt={-2} style={lift}><ChunkCard title="Croissant" w={640} lines={[{ text: 'also uses almonds,' }, { text: 'so t' }]} /></Put>
      <Strip x={510} y={780} size={56} tone="red" tilt={-1} at={say('its warning is gone')}>no warning</Strip>
      <Put x={1400} y={420} at={say('The second has', -0.2)} tilt={1.5} style={lift}><ChunkCard title="?" w={640} colour={P.stone} lines={[{ text: 'hey may contain' }, { text: 'traces of nuts.' }]} /></Put>
      <Strip x={1400} y={780} size={56} tone="red" tilt={1} at={say("doesn't say what")}>nuts in what?</Strip>
    </>
  );
};

const PerSection: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={650} y={470} at={0} tilt={-1} style={lift}><ChunkCard title="Croissant" w={900} colour={P.green} lines={[{ text: 'also uses almonds, so' }, { text: 'they may contain' }, { text: 'traces of nuts.', mark: true, at: say('its warning') }]} /></Put>
      <Mark x={1210} y={300} ok size={200} at={say('stay together')} />
      <Strip x={1500} y={560} size={56} tone="cream" tilt={1} at={say('Overlap helps')}>overlap helps</Strip>
      <Strip x={1500} y={710} size={56} tone="red" tilt={-1} at={say('guarantees nothing')}>but no guarantee</Strip>
    </>
  );
};

const NoAnswer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={780} y={240} at={say('a question the')} tilt={-1}><Bubble size={64}>Do you sell gluten-free bread?</Bubble></Put>
      <Put x={1600} y={260} at={0} tilt={6}><Question size={190} /></Put>
      {['Scone', 'Croissant', 'Flat white'].map((n, i) => (
        <div key={n}>
          <Put x={400 + i * 560} y={600} at={say('three passages', i * 0.2 - 0.2)} tilt={[-2, 1.5, -1][i]} style={lift}><ChunkCard title={n} w={440} /></Put>
          <Mark x={570 + i * 560} y={680} size={120} at={say('none of them', i * 0.15)} />
        </div>
      ))}
      <Strip x={960} y={880} size={62} tone="red" tilt={-1} at={say('mentions bread')}>no bread in any of them</Strip>
    </>
  );
};

const FillsGap: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={470} y={600} at={0} style={lift}><ModelHead size={440} /></Put>
      <Put x={1230} y={380} at={say('turn those into')} tilt={-1}><Bubble size={84} w={900}>an answer that sounds right</Bubble></Put>
      <Mark x={1610} y={560} size={200} at={say('sounds right', 0.3)} />
    </>
  );
};

const NoCutoff: FC = () => {
  const say = useSay();
  const Score: FC<{ v: string; q: string }> = ({ v, q }) => <div style={{ width: 740, background: P.cream, color: P.ink, textAlign: 'center', padding: '34px 0 40px' }}><div style={{ fontFamily: FACE.type, fontSize: 48, lineHeight: 1.2 }}>{q}</div><div style={{ fontFamily: FACE.serif, fontWeight: 900, fontSize: 170, lineHeight: 1.15, color: P.redInk, fontVariantNumeric: 'lining-nums' }}>{v}</div></div>;
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={420} at={say('But a question', -0.1)} tilt={-1.5} style={lift}><Score q="Do you deliver?" v="0.619" /></Put>
        <Strip x={480} y={720} size={54} tone="cream" tilt={1} at={say('do answer')}>it's in the documents</Strip>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1440} y={420} at={say('almost the same')} tilt={1.5} style={lift}><Score q="Gluten-free bread?" v="0.614" /></Put>
        <Strip x={1440} y={720} size={54} tone="ink" tilt={-1} at={say('one about bread')}>it isn't</Strip>
      </Half>
      <Strip x={960} y={150} size={60} tone="red" tilt={-1} at={0}>a minimum score?</Strip>
    </>
  );
};

const Normal: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={440} y={660} at={0} style={lift}><ModelHead size={400} /></Put>
      <Put x={690} y={250} at={say("I don't know", -0.1)} tilt={-1}><Bubble size={92}>I don't know.</Bubble></Put>
      <Thread from={[730, 680]} to={[1160, 680]} bend={0.1} width={14} arrow at={say('otherwise to send')} />
      <Put x={1440} y={660} at={say('otherwise to send', -0.1)} style={lift}><Staff size={460} /></Put>
      <Strip x={945} y={800} size={48} tone="red" tilt={-1} at={say('to the staff')}>ask the staff</Strip>
    </>
  );
};

const TestIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={190} at={0} style={lift}><SearchBox text="search test" w={760} size={76} /></Put>
      <Checklist x={960} y={600} w={1480} size={66} tilt={-0.5} at={say('Keep a list', -0.3)} items={[
        { text: 'Is the croissant nut-free?  →  Croissant', ok: true, at: say('a list of questions') },
        { text: 'When do you close?  →  Opening hours', ok: true, at: say('the passage each') },
        { text: 'Is there oat milk?  →  Milk and oat milk', ok: true, at: say('should find') },
      ]} />
      <Strip x={960} y={920} size={58} tone="red" tilt={1} at={say('after every')}>after every change</Strip>
    </>
  );
};

const Person: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={600} at={0} style={lift}><Staff size={560} /></Put>
      <Put x={1370} y={400} at={say('because recipes', -0.3)} tilt={-4} style={lift}><Croissant size={520} /></Put>
      <Strip x={1370} y={690} size={58} tone="red" tilt={-1} at={say('recipes change')}>recipes change faster</Strip>
      <Strip x={540} y={950} size={42} tone="cream" tilt={1} at={say('a person')}>a person has the last word</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={430} at={0} tilt={-3} style={lift}><Allergens old w={430} /></Put>
      <Put x={970} y={430} at={say('half a warning', -0.1)} tilt={1.5} style={lift}><ChunkCard title="Croissant" w={470} lines={[{ text: 'uses almonds,' }, { text: 'so t' }]} /></Put>
      <Put x={1540} y={430} at={say('nothing useful', -0.1)}><Missing w={440} h={300} size={60} colour={P.slate}>nothing useful</Missing></Put>
      <Strip x={960} y={860} size={70} tone="red" tilt={-1} at={say('Check the passages')}>check the passages first</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1620} y={750} at={6} tilt={5} style={lift}><Allergens old w={310} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: NutFree, push: true },
  { Scene: Almonds, ground: 'night', still: 9.7 },
  { Scene: LookFirst, ground: 'wood' },
  { Scene: WhichPart, ground: 'blueprint' },
  { Scene: ThreeCauses },
  { Scene: OldDoc, ground: 'wood' },
  { Scene: OldWins, ground: 'night' },
  { Scene: OneVersion },
  { Scene: BadSplit, ground: 'dark', still: 8.9 },
  { Scene: Halves, ground: 'map' },
  { Scene: PerSection, ground: 'blueprint' },
  { Scene: NoAnswer, ground: 'wood', still: 9.9 },
  { Scene: FillsGap, ground: 'night' },
  { Scene: NoCutoff },
  { Scene: Normal, still: 8.6 },
  { Scene: TestIt, ground: 'blueprint' },
  { Scene: Person, ground: 'wood' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 10.6',
  title: 'Why would retrieval give ==a dangerously wrong answer?==',
  Art: () => <Motif />,
};
