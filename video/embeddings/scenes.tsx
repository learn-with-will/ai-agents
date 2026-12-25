// AI Agents 10.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red compass is the motif: a meaning is a direction. The gear is the embedding model.
import type { FC } from 'react';
import {
  Binder, Bubble, CafeSet, ChunkCard, CodeLaptop, Compass, EndCard, Figure, Gear, Guest, Half, IndexDrawer, lift, Mark, Marked, Missing, ModelHead, NumberStrip, P, Put,
  Ranking, SearchBox, Strike, Strip, Thread, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1500} y={550} tilt={-5} style={lift}><Compass size={540} angle={38} second={52} /></Put>;
const VEC = ['0.021', '-0.032', '0.004'];

/** A sentence on cream paper. */
const Line: FC<{ children: string; w: number; size?: number; markAt?: number; colour?: string }> = ({ children, w, size = 54, markAt, colour = P.marker }) => (
  <div style={{ width: w, boxSizing: 'border-box', background: P.cream, borderLeft: `16px solid ${colour}`, padding: '24px 32px', fontFamily: '"Special Elite"', fontSize: size, lineHeight: 1.35, color: P.ink, boxShadow: '0 8px 13px rgba(20,16,10,.36)' }}><Marked text={children} markAt={markAt} /></div>
);
/** The embedding model: a gear with its name under it. */
const Model: FC<{ size?: number; colour?: string }> = ({ size = 300, colour = P.steel }) => <Gear size={size} colour={colour} />;

const TwoSentences: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={380} y={740} at={0} style={lift}><Guest size={460} /></Put>
      <Put x={1350} y={165} at={say('if they can get')} tilt={-1}><Bubble size={56} w={840}>Can I get my coffee with oat milk?</Bubble></Put>
      <Put x={1270} y={660} at={say('Your FAQ says')} tilt={1.5} style={lift}><Line w={980} size={60}>Every coffee can be made with whole milk, skimmed milk or oat milk.</Line></Put><Strip x={890} y={435} size={56} tone="red" tilt={-1} at={say('Your FAQ says', 0.1)}>FAQ</Strip>
    </>
  );
};

const FewWords: FC = () => {
  const say = useSay();
  const at = say('only a few words');
  return (
    <>
      <Put x={790} y={270} at={0} tilt={-1.5} style={lift}><Line w={1260} size={58} markAt={at}>Can I get my ==coffee with== ==oat milk?==</Line></Put>
      <Put x={1190} y={570} at={4} tilt={1} style={lift}><Line w={1160} size={58} markAt={at}>Every ==coffee== can be made ==with== whole milk, skimmed milk or ==oat milk.==</Line></Put>
      <Strip x={560} y={850} size={62} tone="cream" tilt={-1} at={say('about the same')}>same topic</Strip>
      <Strip x={1290} y={850} size={62} tone="red" tilt={1} at={say('compare meanings')}>compare meanings</Strip>
    </>
  );
};

const DairyFree: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={330} at={0} style={lift}><SearchBox text="dairy-free" w={1080} size={120} typeAt={say('customer had')} /></Put>
      <Put x={960} y={740} at={say('find nothing', -0.3)}><Missing w={1000} h={300} size={90}>nothing found</Missing></Put>
    </>
  );
};

const OneJob: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={440} at={0} tilt={-2} style={lift}><Line w={520} size={56}>Can I get my coffee with oat milk?</Line></Put>
      <Thread from={[680, 440]} to={[800, 440]} bend={0} tone="cream" width={13} arrow at={say('read a text')} />
      <Put x={985} y={440} at={say('an embedding model', -0.2)} style={lift}><Model size={300} /></Put>
      <Strip x={985} y={740} size={42} tone="cream" tilt={-1} at={say('an embedding model')}>embedding model</Strip>
      <Thread from={[1150, 440]} to={[1230, 440]} bend={0} tone="cream" width={13} arrow at={say('return a list')} />
      <Put x={1530} y={440} at={say('return a list')} tilt={1.5} style={lift}><NumberStrip size={42} at={say('return a list')} values={VEC} /></Put>
      <Strip x={1545} y={740} size={42} tone="red" tilt={1} at={say('list of numbers')}>a list of numbers</Strip>
    </>
  );
};

const FixedLength: FC = () => {
  const say = useSay();
  return (
    <>
      <Figure x={1380} y={420} to={384} at={say('three hundred', -0.2)} size={380} />
      <Strip x={1380} y={690} size={70} tone="ink" tilt={-1} at={say('eighty-four')}>numbers</Strip>
      <Put x={420} y={240} at={0} tilt={-2} style={lift}><Line w={560} size={58}>with oat milk</Line></Put>
      <Put x={480} y={660} at={4} tilt={1} style={lift}><ChunkCard title="Opening hours" w={680} rules={5} /></Put>
      <Thread from={[730, 260]} to={[1000, 380]} bend={0.1} width={13} arrow at={say('three words')} />
      <Thread from={[850, 640]} to={[1010, 490]} bend={-0.1} width={13} arrow at={say('a whole paragraph')} />
    </>
  );
};

const NoSingle: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={420} at={0} tilt={-1} style={lift}><NumberStrip size={104} values={VEC} /></Put>
      <Strip x={560} y={720} size={76} tone="cream" tilt={1} at={say('stands for milk')}>milk?</Strip>
      <Thread from={[560, 650]} to={[560, 540]} bend={0} tone="cream" width={13} arrow at={say('stands for milk', 0.2)} />
      <Mark x={790} y={720} size={130} at={say('on its own')} />
      <Strip x={1330} y={720} size={62} tone="red" tilt={-1} at={say('spread over')}>spread over all</Strip>
    </>
  );
};

const Directions: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={560} at={0} tilt={-3} style={lift}><Compass size={620} angle={38} second={say('similar meanings') === 0 ? 52 : undefined} /></Put>
      <Put x={560} y={560} at={say('similar meanings')} tilt={-3} enter="fade"><Compass size={620} angle={38} second={53} /></Put>
      <Put x={1370} y={350} at={say('an arrow', -0.2)} tilt={-1} style={lift}><Line w={740} size={56} colour={P.red}>Can I get my coffee with oat milk?</Line></Put>
      <Put x={1370} y={620} at={say('similar meanings')} tilt={1} style={lift}><Line w={740} size={56} colour={P.blue}>Every coffee can be made with oat milk…</Line></Put>
      <Strip x={1370} y={870} size={56} tone="red" tilt={-1} at={say('nearly the same')}>almost one direction</Strip>
    </>
  );
};

const Cosine: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={530} y={430} at={0} style={lift}><Compass size={480} angle={40} second={43} /></Put>
      <Put x={1390} y={430} at={say('two of those', -0.3)} style={lift}><Compass size={480} angle={40} second={-70} /></Put>
      <Strip x={530} y={860} size={96} tone="red" tilt={-1} at={say("It's one")}>1</Strip>
      <Strip x={1390} y={860} size={76} tone="cream" tilt={1} at={say('and lower')}>lower</Strip>
      <Strip x={960} y={150} size={56} tone="cream" tilt={-1} at={2}>cosine similarity</Strip>
    </>
  );
};

const TryIt: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={450} y={230} at={0} tilt={-1}><Bubble size={52} w={640}>Can I get my coffee with oat milk?</Bubble></Put>
      <Put x={450} y={640} at={say('using a small', -0.2)} style={lift}><CodeLaptop size={520} /></Put>
      <Strip x={450} y={930} size={52} tone="red" tilt={-1} at={say('your own computer')}>free, on your laptop</Strip>
      {['Every coffee can be made…', 'Oat milk costs nothing extra.', 'We take cards and phones…', 'We are closed on Sundays…'].map((t, i) => (
        <Put key={t} x={1350} y={210 + i * 215} at={say('four sentences', i * 0.25)} tilt={i % 2 ? 1 : -1} style={lift}><Line w={880} size={50}>{t}</Line></Put>
      ))}
    </>
  );
};

const RANKED = ['Every coffee can be made…', 'Oat milk costs nothing', 'We take cards', 'Closed on Sundays'];
const SCORES = ['0.760', '0.703', '0.445', '0.380'];
const Winners: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={860} y={520} at={0} tilt={-0.6} style={lift}><Ranking head="closest in meaning" w={1330} size={66} rows={RANKED.map((name, i) => ({ name, score: SCORES[i], mark: i < 2, at: i < 2 ? say('oat milk came', i * 0.2) : 6 }))} /></Put>
      <Mark x={1680} y={440} ok size={200} at={say('came out on top')} />
    </>
  );
};

const OddScore: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={520} y={440} at={0} tilt={-2} style={lift}><Line w={720} size={64}>We take cards and phone payments at the counter.</Line></Put>
      <Strip x={520} y={780} size={56} tone="cream" tilt={1} at={say('nothing to do')}>not about oat milk</Strip>
      <Put x={1390} y={440} at={say('it still scored', -0.1)} tilt={1} style={lift}><div style={{ background: P.cream, color: P.redInk, fontFamily: '"Playfair Display"', fontWeight: 900, fontSize: 220, lineHeight: 1, padding: '34px 50px 60px', fontVariantNumeric: 'lining-nums' }}>0.445</div></Put>
      <Strip x={1390} y={780} size={56} tone="red" tilt={-1} at={say('point four four')}>still a score</Strip>
    </>
  );
};

const NotPercent: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={480} at={0} tilt={-2} style={lift}><div style={{ background: P.cream, color: P.ink, fontFamily: '"Playfair Display"', fontWeight: 900, fontSize: 100, lineHeight: 1.1, padding: '34px 50px 48px', textAlign: 'center', fontVariantNumeric: 'lining-nums' }}>0.7 = 70%<br />relevant</div></Put>
        <Strike x={480} y={480} w={700} at={say('seventy percent')} />
      </Half>
      <Half side="right" kind="paper">
        <Put x={1430} y={440} at={say('It only tells')} tilt={1} style={lift}><Ranking head="one model" w={640} size={76} rows={SCORES.slice(0, 3).map((s) => ({ name: '', score: s }))} /></Put>
        <Strip x={1430} y={870} size={48} tone="red" tilt={-1} at={say('next to other')}>compare with others</Strip>
      </Half>
    </>
  );
};

const TwoMaps: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={470} at={0} style={lift}><Compass size={480} angle={38} /></Put>
      <Put x={1440} y={470} at={say('in its own way', -0.8)} tilt={0} style={lift}><Compass size={480} angle={-110} colour={P.slate} /></Put>
      <Strip x={480} y={870} size={60} tone="ink" tilt={-1} at={say('Every embedding')}>model A</Strip>
      <Strip x={1440} y={870} size={60} tone="ink" tilt={1} at={say('in its own way', -0.6)}>model B</Strip>
      <Mark x={960} y={470} size={260} at={say("can't be compared")} />
    </>
  );
};

const SameModel: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={440} at={0} style={lift}><Model size={360} /></Put>
      <Strip x={960} y={140} size={56} tone="cream" tilt={1} at={say("wouldn't mean", -0.2)} outAt={say('So use the')}>a score that means nothing</Strip><Strip x={960} y={760} size={64} tone="red" tilt={-1} at={say('the same model')}>one model</Strip>
      <Put x={400} y={440} at={say('for the documents', -0.1)} tilt={-3} style={lift}><Binder size={320} /></Put>
      <Thread from={[610, 440]} to={[755, 440]} bend={0} tone="cream" width={14} arrow at={say('for the documents')} />
      <Put x={1530} y={440} at={say('for the questions', -0.2)} tilt={1}><Bubble size={64} w={460}>Oat milk in my coffee?</Bubble></Put>
      <Thread from={[1270, 440]} to={[1165, 440]} bend={0} tone="cream" width={14} arrow at={say('for the questions')} />
      <Mark x={960} y={910} ok size={130} at={say('for the questions', 0.3)} />
    </>
  );
};

const Switching: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={430} at={say('all your documents', -0.2)} tilt={-3} style={lift}><Binder size={320} /></Put>
      <Thread from={[530, 430]} to={[650, 430]} bend={0} tone="cream" width={14} arrow at={say('all your documents')} />
      <Put x={840} y={430} at={0} outAt={say('switch models')} style={lift}><Model size={300} /></Put>
      <Put x={840} y={430} at={say('switch models')} style={lift}><Model size={300} colour={P.marker} /></Put>
      <Strip x={600} y={790} size={58} tone="red" tilt={-1} at={say('embed all')}>do it all again</Strip>
      <Thread from={[1010, 430]} to={[1130, 430]} bend={0} tone="cream" width={14} arrow at={say('store the result')} />
      <Put x={1470} y={420} at={say('store the result', -0.1)} style={lift}><IndexDrawer w={580} /></Put>
      <Strip x={1480} y={790} size={58} tone="cream" tilt={1} at={say('store the result', 0.2)}>keep the result</Strip>
    </>
  );
};

const AnyTwo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={540} y={430} at={0} style={lift}><Model size={400} /></Put>
      <Strip x={540} y={730} size={54} tone="ink" tilt={-1} at={0}>finds meanings</Strip>
      <Put x={1380} y={430} at={say('from the one')} style={lift}><ModelHead size={390} /></Put>
      <Strip x={1380} y={730} size={54} tone="ink" tilt={1} at={say('writes the answers')}>writes answers</Strip>
      <Thread from={[790, 430]} to={[1130, 430]} bend={0.1} dashed width={14} at={say('combine any two')} />
      <Strip x={960} y={900} size={62} tone="red" tilt={-1} at={say('any two')}>any two you like</Strip>
    </>
  );
};

const WeakSpot: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={450} at={0} style={lift}><SearchBox text="rare word" w={680} size={84} typeAt={3} /></Put>
      <Strip x={480} y={700} size={56} tone="cream" tilt={-1} at={say('exact product code')}>or a product code</Strip>
      <Thread from={[850, 450]} to={[990, 450]} bend={0} tone="cream" width={14} arrow at={say('may rank low', -0.6)} />
      <Put x={1390} y={480} at={say('An exact')} tilt={1} style={lift}><Ranking head="by meaning" w={760} size={70} rows={[{ name: 'something close' }, { name: 'also close' }, { name: 'the exact word', at: say('may rank low'), mark: true }]} /></Put>
      <Strip x={1390} y={900} size={60} tone="red" tilt={-1} at={say('rank low')}>too low</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={520} at={0} tilt={-3} style={lift}><Compass size={560} angle={38} second={50} /></Put>
      <Put x={1330} y={260} at={say('gives similar')} tilt={-1} style={lift}><Line w={860} size={54} colour={P.red}>Can I get my coffee with oat milk?</Line></Put>
      <Put x={1330} y={530} at={say('similar lists')} tilt={1} style={lift}><Line w={860} size={54} colour={P.blue}>Every coffee can be made with oat milk…</Line></Put>
      <Strip x={1330} y={820} size={66} tone="red" tilt={-1} at={say('compare the lists')}>then compare</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1590} y={640} at={6} tilt={-5} style={lift}><Compass size={350} angle={38} second={52} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: TwoSentences, push: true },
  { Scene: FewWords, ground: 'wood', still: 6.7 },
  { Scene: DairyFree, ground: 'night' },
  { Scene: OneJob, ground: 'blueprint', still: 7.9 },
  { Scene: FixedLength, still: 7.5 },
  { Scene: NoSingle, ground: 'wood' },
  { Scene: Directions, ground: 'dark', still: 7.4 },
  { Scene: Cosine, ground: 'blueprint' },
  { Scene: TryIt, ground: 'map', still: 8.4 },
  { Scene: Winners },
  { Scene: OddScore, ground: 'night', still: 9 },
  { Scene: NotPercent },
  { Scene: TwoMaps, ground: 'map', still: 8.9 },
  { Scene: SameModel, ground: 'blueprint', still: 7.4 },
  { Scene: Switching, ground: 'wood', still: 9 },
  { Scene: AnyTwo },
  { Scene: WeakSpot, ground: 'night' },
  { Scene: Answer },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 10.2',
  title: 'How can numbers show ==what a sentence means?==',
  Art: () => <Motif />,
};
