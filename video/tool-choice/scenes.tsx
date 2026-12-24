// AI Agents 4.3, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red dial is the tool-choice setting (may, must, must not) and the motif. A tool is a wrench.
import type { FC, ReactNode } from 'react';
import {
  Barrier, Bubble, CafeSet, Clipboard, CodeLaptop, ease, EndCard, Envelope, FACE, FileSheet, Guest, Half, lift, Lock, Mark, ModelHead, Note, P,
  Put, Ring, RowCard, Scone, Slip, StepCard, Strike, Strip, Thread, Ticket, useSay, useScene, Wrench,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

type Pos = 'may' | 'must' | 'must not';
const ANGLE: Record<Pos, number> = { may: -62, must: 0, 'must not': 62 };

/** The motif: a knob with three positions. `turns` moves the pointer: [frame, position], in order. */
const Dial: FC<{ size: number; turns?: [number, Pos][]; bare?: boolean }> = ({ size, turns = [[-1, 'may']], bare }) => {
  const { frame } = useScene();
  let angle = ANGLE[turns[0][1]];
  let now: Pos = turns[0][1];
  for (const [at, pos] of turns.slice(1)) {
    angle += (ANGLE[pos] - angle) * ease(frame, at, 10);
    if (frame >= at) now = pos;
  }
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{ display: 'block', overflow: 'visible' }}>
      <circle cx="200" cy="225" r="172" fill={P.cream} />
      {(Object.keys(ANGLE) as Pos[]).map((p) => <path key={p} d="M200 66v26" transform={`rotate(${ANGLE[p]} 200 225)`} stroke={p === now ? P.red : P.ink} strokeWidth="12" strokeLinecap="round" />)}
      {!bare && ([['may', 14, 96, 'end'], ['must', 200, 34, 'middle'], ['must not', 386, 96, 'start']] as const).map(([p, x, y, a]) => (
        <g key={p}>
          <rect x={a === 'end' ? x - 116 : a === 'middle' ? x - 74 : x} y={y - 46} width={a === 'start' ? 212 : a === 'middle' ? 148 : 116} height="60" rx="6" fill={p === now ? P.marker : P.cream} />
          <text x={a === 'end' ? x - 58 : a === 'middle' ? x : x + 106} y={y - 2} textAnchor="middle" fontFamily="Inter" fontWeight="800" fontSize="42" fill={P.ink}>{p}</text>
        </g>
      ))}
      <circle cx="200" cy="225" r="116" fill={P.red} />
      <circle cx="200" cy="225" r="116" fill="none" stroke="rgba(0,0,0,.18)" strokeWidth="12" />
      <path d="M200 128v78" transform={`rotate(${angle} 200 225)`} stroke={P.cream} strokeWidth="20" strokeLinecap="round" />
    </svg>
  );
};
const StockCard: FC<{ w?: number }> = ({ w = 330 }) => <StepCard name="check stock" w={w} h={w} size={w * 0.135} colour={P.red}><Scone size={w * 0.66} /></StepCard>;

const Motif: FC = () => <Put x={1500} y={560} style={lift}><Dial size={520} bare /></Put>;

const HelloAndTeas: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={1360} y={170} at={say('Say hello', 0.1)} tilt={-1}><Bubble size={56}>Hello!</Bubble></Put>
      <Put x={1650} y={290} at={say('it just answers')} tilt={1}><Bubble size={56} side="right" tone="blue">Hi!</Bubble></Put>
      <Put x={1430} y={540} at={say('Ask it for')} tilt={-1}><Bubble size={56}>Two teas, please.</Bubble></Put>
      <Put x={1520} y={840} at={say('checks the stock')} tilt={2} style={lift}><StockCard w={320} /></Put>
    </>
  );
};

const Decides: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={460} y={510} at={0} style={lift}><ModelHead size={420} /></Put>
      {[0, 1, 2].map((i) => <Put key={i} x={990 + i * 260} y={390} at={say('same three tools', i * 0.2 - 0.2)} tilt={[-10, 4, 12][i]} style={lift}><Wrench size={140} /></Put>)}
      <Slip x={1240} y={730} size={76} tilt={-1} at={say('model decides')}>the model decides</Slip>
      <Mark x={1690} y={730} ok size={150} at={say('usually what')} />
    </>
  );
};

const TwoSteps: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={500} at={0} tilt={-1.5} style={lift}><StepCard name="look it up" w={560} h={600} size={64} colour={P.red}><Wrench size={170} /></StepCard></Put>
      <Strip x={560} y={880} size={52} tone="red" tilt={-1} at={say('no sense without')}>needs a tool</Strip>
      <Put x={1360} y={500} at={say('while another')} tilt={1.5} style={lift}><StepCard name="sum it up" w={560} h={600} size={64} colour={P.blue}><Bubble size={56} tone="blue">In short…</Bubble></StepCard></Put>
      <Strip x={1360} y={880} size={52} tone="cream" tilt={1} at={say('words only', -0.2)}>words only</Strip>
    </>
  );
};

const Setting: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={500} at={0} style={lift}><Dial size={640} turns={[[-1, 'may'], [say('must or', -0.1), 'must'], [say('must not'), 'must not']]} /></Put>
      <Strip x={960} y={970} size={56} tone="red" tilt={-1} at={say('tool choice')}>tool choice</Strip>
    </>
  );
};

const Auto: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={560} y={540} at={0} style={lift}><Dial size={520} /></Put>
      <Slip x={1420} y={380} size={150} tilt={-1.5} at={say('you get auto')}>auto</Slip>
      <Note x={1420} y={620} size={52} at={say('the model decides')}>the model decides</Note>
      <Strip x={1420} y={770} size={52} tone="red" tilt={1} at={say('the model decides', 0.4)}>the default</Strip>
    </>
  );
};

const None: FC = () => {
  const say = useSay();
  return (
    <>
      <Slip x={400} y={190} size={110} tilt={-1.5} at={0}>none</Slip>
      {[0, 1, 2].map((i) => <Put key={i} x={230 + i * 180} y={540} at={say('the tools stay', i * 0.12)} tilt={[-8, 3, 10][i]} style={lift}><Wrench size={110} /></Put>)}
      <Put x={420} y={800} at={say("doesn't call them", -0.3)} style={lift}><Barrier size={560} /></Put>
      <Put x={1440} y={650} at={4} style={lift}><ModelHead size={380} /></Put>
      <Put x={1290} y={260} at={say('closing summary')} tilt={1}><Bubble size={56} w={760} side="right" tone="blue">Two teas, ready for you to pick up.</Bubble></Put>
    </>
  );
};

const Must: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={480} y={520} at={0} style={lift}><Dial size={480} turns={[[-1, 'may'], [say('forces at least'), 'must']]} /></Put>
      <Slip x={1130} y={300} size={86} tilt={-2} at={say('different words')}>any</Slip>
      <Slip x={1540} y={300} size={86} tilt={1.5} at={say('different words', 0.4)}>required</Slip>
      <Note x={1330} y={440} size={44} at={say('different words', 0.6)}>same idea, different names</Note>
      <Put x={1330} y={740} at={say('name the one')} tilt={-1} style={lift}><StockCard w={350} /></Put>
      <Ring x={1330} y={740} r={250} ry={250} at={say('has to be called')} width={10} />
    </>
  );
};

const Refused: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={480} at={0} style={lift}><CodeLaptop size={460} /></Put>
      <Put x={1580} y={470} at={0} style={lift}><ModelHead size={340} colour={P.slate} /></Put>
      <Thread from={[620, 380]} to={[1370, 380]} bend={0.12} tone="cream" width={9} arrow at={say("doesn't work", -0.3)} dur={20} />
      <Put x={990} y={470} at={say('forcing', 0.2)} style={lift}><Envelope size={300} /></Put>
      <Put x={1110} y={540} at={say('forcing', 0.3)} style={lift}><Dial size={130} bare turns={[[-1, 'must']]} /></Put>
      <Thread from={[1370, 650]} to={[620, 650]} bend={0.12} width={10} arrow at={say('reject the request')} dur={20} />
      <Strip x={990} y={840} size={70} tone="red" tilt={-2} at={say('reject the request', 0.3)}>rejected</Strip>
      <Note x={1580} y={760} size={46} at={say('test it again')}>new model? test again</Note>
    </>
  );
};

const Sunday: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={330} y={720} at={0} style={lift}><Guest size={370} /></Put>
      <Put x={610} y={330} at={say('open on Sunday', -0.6)} tilt={-1.5}><Bubble size={60}>Are you open on Sunday?</Bubble></Put>
      <Put x={960} y={700} at={4} style={lift}><ModelHead size={330} /></Put>
      <Thread from={[1150, 690]} to={[1320, 690]} bend={0.1} width={10} arrow at={say('you get a stock')} />
      <Put x={1550} y={660} at={say('you get a stock', 0.2)} tilt={2} style={lift}><StockCard w={400} /></Put>
      <Strip x={1540} y={945} size={48} tone="red" tilt={-1.5} at={say('nobody needed')}>nobody needed it</Strip>
    </>
  );
};

const Never: FC = () => {
  const say = useSay();
  const more = say('one tool after');
  return (
    <>
      <Thread from={[600, 420]} to={[1320, 420]} bend={0.24} width={11} arrow at={8} />
      <Thread from={[1320, 680]} to={[600, 680]} bend={0.24} width={11} arrow at={20} />
      <Put x={400} y={550} at={0} style={lift}><ModelHead size={340} /></Put>
      <Put x={1540} y={560} at={0} style={lift}><CodeLaptop size={420} /></Put>
      <Put x={400} y={200} at={say("can't answer")}><Bubble size={52}>Here you are!</Bubble></Put>
      <Mark x={400} y={190} size={130} at={say("can't answer", 0.4)} />
      {Array.from({ length: 5 }, (_, i) => <Put key={i} x={740 + i * 110} y={550} at={more + i * 8} tilt={i % 2 ? 10 : -10} style={lift}><Wrench size={74} /></Put>)}
      <Strip x={960} y={950} size={66} tone="red" tilt={-1} at={say('never finishes')}>never finishes</Strip>
    </>
  );
};

const OnceThenAuto: FC = () => {
  const say = useSay();
  const at = [say('force a tool'), say('go back', -0.2), say('to auto')];
  return (
    <>
      {[0, 1, 2].map((i) => (
        <Put key={i} x={380 + i * 580} y={470} at={at[i]} tilt={i % 2 ? 1 : -1} style={lift}>
          <StepCard name={i ? 'auto' : 'forced'} w={430} h={520} size={64} colour={i ? P.blue : P.red}>
            <div style={{ background: P.slate, borderRadius: 18, padding: 26 }}><Dial size={270} bare turns={[[-1, i ? 'may' : 'must']]} /></div>
          </StepCard>
        </Put>
      ))}
      <Strip x={380} y={860} size={54} tone="red" tilt={-1} at={say('one request')}>one request</Strip>
      <Strip x={1250} y={860} size={54} tone="cream" tilt={1} at={at[2]}>then the model decides</Strip>
    </>
  );
};

const OwnCode: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={340} y={440} at={0} style={lift}><Dial size={330} bare turns={[[-1, 'may'], [say('should force'), 'must']]} /></Put>
        <Put x={720} y={440} at={say('the stock check')} tilt={3} style={lift}><StockCard w={300} /></Put>
        <Strip x={500} y={800} size={56} tone="cream" tilt={-1} at={say('to be sure', -0.2)}>force it, to be sure?</Strip>
        <Strike x={500} y={800} w={860} at={say("It's better")} />
      </Half>
      <Half side="right" kind="paper">
        <Put x={1430} y={430} at={say("It's better")} style={lift}><CodeLaptop size={480} /></Put>
        <Mark x={1650} y={560} ok size={180} at={say('your own code', -0.3)} />
        <Strip x={1430} y={800} size={56} tone="red" tilt={1} at={say('your own code')}>check it in code</Strip>
      </Half>
    </>
  );
};

const CanSayNo: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={350} at={0} tilt={-3} style={lift}><Ticket size={270} label="order" /></Put>
      <Thread from={[540, 350]} to={[710, 350]} bend={0} width={10} tone="cream" arrow at={say('refuses')} />
      <Put x={960} y={330} at={say('refuses')} style={lift}><Barrier size={460} /></Put>
      <Put x={1510} y={320} at={say("isn't enough")} style={lift}><Scone size={380} gone /></Put>
      <Note x={1510} y={480} size={46} at={say("isn't enough", 0.2)}>not enough left</Note>
      {[P.blue, P.green, P.stone].map((c, i) => (
        <div key={c}>
          <Put x={520 + i * 440} y={780} at={say('every model', i * 0.15 - 0.4)} style={lift}><ModelHead size={210} colour={c} /></Put>
          <Mark x={680 + i * 440} y={840} ok size={110} at={say('every model', i * 0.15)} />
        </div>
      ))}
    </>
  );
};

const JustAsk: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1580} y={480} at={0} style={lift}><ModelHead size={350} /></Put>
      <Put x={700} y={500} at={say('without forcing', -0.4)} tilt={-1} style={lift}>
        <RowCard head="Instructions" w={820} colour={P.slate} rows={[{ k: 'Tools', v: 'Check stock before you promise an item.', mark: true, at: say('used before') }, { k: 'Style' }]} />
      </Put>
      <Thread from={[1140, 480]} to={[1370, 480]} bend={0.1} width={10} arrow at={say('in the instructions', -0.2)} />
      <Strip x={960} y={920} size={60} tone="red" tilt={-1} at={say('say so in')}>just say so</Strip>
    </>
  );
};

const Settings: FC = () => {
  const say = useSay();
  const row = (y: number, want: string, at: number, art: ReactNode, name: string, at2: number) => (
    <>
      <Slip x={470} y={y} size={66} tilt={-1} at={at}>{want}</Slip>
      <Thread from={[820, y]} to={[1010, y]} bend={0.1} width={10} arrow at={at2 - 6} />
      <Put x={1160} y={y} at={at2} style={lift}>{art}</Put>
      <Strip x={1580} y={y} size={39} tone="cream" tilt={1} at={at2 + 4}>{name}</Strip>
    </>
  );
  return (
    <>
      {row(310, 'inputs that fit', 0, <Lock size={190} />, 'strict mode', say('strict mode'))}
      {row(760, 'JSON back', say('as JSON', -0.4), <FileSheet w={210} name="JSON" />, 'structured outputs', say('structured outputs'))}
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={960} y={400} at={-1} style={lift}><Dial size={420} bare turns={[[-1, 'may'], [say('Some models'), 'must'], [say('But clear'), 'may']]} /></Put>
      <Strip x={960} y={700} size={54} tilt={-1} at={say('Some models let')}>some models let you</Strip>
      <Put x={350} y={430} at={say('clear instructions', -0.2)} tilt={-2} style={lift}><Clipboard size={300} colour={P.slate} /></Put>
      <Strip x={420} y={860} size={50} tone="red" tilt={-1} at={say('clear instructions')}>clear instructions</Strip>
      <Put x={1570} y={430} at={say('checks in your')} style={lift}><CodeLaptop size={420} /></Put>
      <Strip x={1500} y={860} size={50} tone="red" tilt={1} at={say('checks in your')}>checks in your code</Strip>
      <Put x={960} y={960} at={say('most cases', -0.2)} enter="fade"><div style={{ fontFamily: FACE.type, fontSize: 50, color: P.ink }}>enough in most cases</div></Put>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1580} y={680} at={6} style={lift}><Dial size={350} bare /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: HelloAndTeas, push: true },
  { Scene: Decides, still: 7.5 },
  { Scene: TwoSteps, ground: 'wood', still: 9.5 },
  { Scene: Setting, ground: 'night', still: 8.4 },
  { Scene: Auto, ground: 'blueprint', still: 4.5 },
  { Scene: None, still: 8.4 },
  { Scene: Must, ground: 'wood', still: 9 },
  { Scene: Refused, ground: 'dark', still: 8.6 },
  { Scene: Sunday, still: 9.4 },
  { Scene: Never, ground: 'map', still: 8 },
  { Scene: OnceThenAuto, ground: 'blueprint', still: 5.9 },
  { Scene: OwnCode, still: 7.1 },
  { Scene: CanSayNo, ground: 'wood', still: 9.2 },
  { Scene: JustAsk, still: 7.7 },
  { Scene: Settings, ground: 'night', still: 9.2 },
  { Scene: Answer, still: 10.3 },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 4.3',
  title: 'Can you make a model ==use a tool?==',
  Art: () => <Put x={1500} y={560} style={lift}><Dial size={520} bare /></Put>,
};
