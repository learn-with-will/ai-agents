// AI Agents 7.2, paper style. One entry per scene in script.md.
// Timing comes from the narration: say('phrase') is the frame where that phrase is spoken.
// The red magnifying glass is the motif: the check your own code makes on the values. A star cookie is an answer in the right shape.
import type { FC } from 'react';
import {
  Bubble, CafeSet, Clipboard, Clock, CodeLaptop, Coin, Cookie, Croissant, CroissantTray, Cup, EndCard, Envelope, Figure, Guest, Half, lift,
  LoopArrow, Magnifier, Mark, Missing, ModelHead, Note, P, Put, Question, RowCard, Scone, Staff, StepCard, StopSign, Strip, Thread, Ticket, Till, useSay,
  type PaperSceneDef, type ThumbnailDef,
} from '@paper';

const Motif: FC = () => <Put x={1510} y={580} tilt={-4} style={lift}><Magnifier size={540} colour={P.red} /></Put>;
const Problem: FC<{ w?: number; text?: string; at?: number }> = ({ w = 600, text = "'croisant' is not on the menu", at }) => <RowCard head="problem" w={w} rows={[{ k: "what's wrong", v: text, at, mark: true }]} />;

const RightShape: FC = () => {
  const say = useSay();
  return (
    <>
      {[0, 1, 2, 3].map((i) => <Put key={i} x={330 + i * 420} y={400} at={i * 9} tilt={[-5, 3, -2, 5][i]} style={lift}><Cookie size={350} /></Put>)}
      <Strip x={960} y={700} size={68} tone="cream" tilt={-1} at={say('the right shape')}>right shape</Strip>
      <Strip x={960} y={860} size={68} tone="red" tilt={1} at={say("what's in them")}>but what's inside?</Strip>
    </>
  );
};

const TypoMocha: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={500} y={320} at={0} tilt={-1.5} style={lift}><RowCard head="Order" w={620} rows={[{ k: 'item', v: 'croisant', at: say('for a croissant', -0.2), mark: true }]} /></Put>
      <Put x={500} y={670} at={say('for a croissant')} style={lift}><Croissant size={360} /></Put>
      <Strip x={500} y={890} size={60} tone="ink" tilt={-1} at={say('misspelled')}>spelled wrong</Strip>
      <Put x={1420} y={320} at={say('Another is')} tilt={1.5} style={lift}><RowCard head="Order" w={620} rows={[{ k: 'item', v: 'mocha', at: say('for a mocha', -0.2), mark: true }]} /></Put>
      <Put x={1420} y={660} at={say('for a mocha')} style={lift}><Cup size={300} colour={P.slate} /></Put>
      <Strip x={1420} y={890} size={60} tone="red" tilt={1} at={say("doesn't sell")}>not sold here</Strip>
    </>
  );
};

const TooMany: FC = () => {
  const say = useSay();
  return (
    <>
      <Figure x={500} y={370} to={400} at={say('for four hundred', -0.3)} size={400} />
      <Note x={500} y={680} size={62} at={say('the customer wrote')}>the customer wrote 40</Note>
      <Put x={1370} y={390} at={5} style={lift}><CroissantTray w={820} /></Put>
      <Strip x={1370} y={680} size={68} tone="red" tilt={-1} at={say('only twelve')}>12 left</Strip>
    </>
  );
};

const TakesAll: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1440} y={480} at={0} style={lift}><Till size={580} /></Put>
      {['croisant', 'mocha', '400', '40'].map((t, i) => (
        <div key={t}>
          <Put x={300 + (i % 2) * 380} y={270 + Math.floor(i / 2) * 370} at={4 + i * 6} tilt={[-3, 2, 2, -2][i]} style={lift}><Ticket size={250} label={t} /></Put>
          <Mark x={410 + (i % 2) * 380} y={390 + Math.floor(i / 2) * 370} ok size={120} at={say('every one', -0.3 + i * 0.15)} />
        </div>
      ))}
      <Thread from={[850, 480]} to={[1110, 480]} bend={0} width={13} arrow at={say('would accept')} />
      <Strip x={1440} y={860} size={62} tone="cream" tilt={-1} at={say('it has no idea')}>no idea</Strip>
    </>
  );
};

const KnowCafe: FC = () => {
  const say = useSay();
  return (
    <>
      <CafeSet sign="Corner Café" />
      <Put x={620} y={560} at={say('that know the', -0.3)} tilt={-4} style={lift}><Magnifier size={760} colour={P.red} /></Put>
      <Put x={1470} y={640} at={say('That sounds', -0.2)} style={lift}><CodeLaptop size={560} /></Put>
      <Strip x={1500} y={940} size={60} tone="red" tilt={-1} at={say('ordinary code')}>ordinary code</Strip>
    </>
  );
};

const Three: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={390} y={430} at={0} tilt={-1.5} style={lift}><StepCard name="on the menu?" w={480} h={540} size={58} colour={P.red}><Clipboard size={270} colour={P.slate} /></StepCard></Put>
      <Put x={960} y={430} at={say('Is there enough')} tilt={1} style={lift}><StepCard name="enough left?" w={480} h={540} size={58} colour={P.red}><Scone size={330} /></StepCard></Put>
      <Put x={1530} y={430} at={say('And is there')} tilt={-1} style={lift}><StepCard name="anything in it?" w={480} h={540} size={54} colour={P.red}><Missing w={300} h={280} size={56} colour={P.slate}>empty</Missing></StepCard></Put>
      {[['menu', 390, 'on the menu'], ['stock', 960, 'left today'], ['common sense', 1530, 'in the order']].map(([t, x, p]) => <Strip key={t} x={x as number} y={840} size={56} tone="ink" tilt={-1} at={say(p as string)}>{t}</Strip>)}
    </>
  );
};

const Sentence: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={540} y={430} at={0} tilt={-1.5} style={lift}><RowCard head="problem" w={760} rows={[{ k: "what's wrong", v: "'croisant' is not on the menu", at: say('writes the problem'), mark: true }, { k: 'what there is', v: 'latte, flat white, tea, scone, croissant', at: say("here's what is") }]} /></Put>
      <Strip x={540} y={880} size={60} tone="red" tilt={-1} at={say('the model can use')}>a plain sentence</Strip>
      <Put x={1450} y={460} at={say('the model can use', -0.3)} style={lift}><ModelHead size={390} /></Put>
      <Thread from={[950, 440]} to={[1200, 440]} bend={0.08} tone="cream" width={13} arrow at={say('the model can use')} />
    </>
  );
};

const OnceMore: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={1520} y={560} at={0} style={lift}><ModelHead size={360} /></Put>
      <Put x={390} y={570} at={4} style={lift}><CodeLaptop size={520} /></Put>
      <Put x={960} y={260} at={say("once it knows")} tilt={-1.5} style={lift}><Problem w={620} /></Put>
      <Thread from={[640, 640]} to={[1290, 640]} bend={-0.1} width={13} arrow at={say('send the problems')} />
      <Strip x={960} y={880} size={66} tone="red" tilt={-1} at={say('one more time')}>one more time</Strip>
    </>
  );
};

const Fixed: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={400} y={420} at={0} tilt={-1.5} style={lift}><RowCard head="first answer" w={540} colour={P.steel} rows={[{ k: 'item', v: 'croisant' }, { k: 'quantity', v: '1' }]} /></Put>
      <Mark x={640} y={650} size={170} at={say('the misspelled')} />
      <Thread from={[740, 440]} to={[1160, 440]} bend={0.1} tone="cream" width={13} arrow at={say('and the real menu')} />
      <Strip x={950} y={310} size={42} tone="cream" tilt={-1} at={say('saw the problem')}>problem + menu</Strip>
      <Put x={1500} y={420} at={say('and its second', -0.2)} tilt={1.5} style={lift}><RowCard head="second answer" w={540} rows={[{ k: 'item', v: 'croissant', mark: true }, { k: 'quantity', v: '1' }]} /></Put>
      <Mark x={1730} y={680} ok size={200} at={say('was right')} />
      <Strip x={1430} y={820} size={66} tone="red" tilt={1} at={say('was right')}>fixed</Strip>
    </>
  );
};

const WhyOnce: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={370} y={430} at={0} style={lift}><LoopArrow size={400} spin={2} stopAt={90} /></Put>
      <Put x={920} y={430} at={say('costs a request')} style={lift}><Coin size={320} /></Put>
      <Strip x={920} y={740} size={60} tone="cream" tilt={-1} at={say('costs a request')}>a request</Strip>
      <Put x={1480} y={430} at={say('some time', -0.2)} style={lift}><Clock size={350} /></Put>
      <Strip x={1480} y={740} size={60} tone="cream" tilt={1} at={say('some time')}>and time</Strip>
      <Put x={370} y={430} at={say("didn't help")} style={lift}><StopSign size={210} post={false} /></Put>
      <Strip x={960} y={920} size={62} tone="red" tilt={-1} at={say("wasn't a reading")}>not a reading mistake</Strip>
    </>
  );
};

const Forty: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={700} at={0} style={lift}><Guest size={430} /></Put>
      <Put x={480} y={250} at={say('the forty', -0.3)} tilt={-1}><Bubble size={56}>40 croissants, please.</Bubble></Put>
      <Put x={1390} y={370} at={say('customer asked')} style={lift}><CroissantTray w={800} /></Put>
      <Put x={1150} y={790} at={say('however often')} style={lift}><LoopArrow size={290} spin={2} /></Put>
      <Strip x={1540} y={790} size={64} tone="red" tilt={-1} at={say('still only')}>still 12</Strip>
    </>
  );
};

const Person: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={360} y={300} at={say('with the message')} tilt={-3} style={lift}><Envelope size={410} /></Put>
      <Put x={400} y={740} at={say('and the list')} tilt={1.5} style={lift}><Problem w={560} text="40 croissant is more than the 12 left" /></Put>
      <Thread from={[610, 330]} to={[960, 480]} bend={0.12} width={13} arrow at={say('with the message', 0.2)} />
      <Thread from={[710, 740]} to={[960, 640]} bend={-0.12} width={13} arrow at={say('and the list', 0.2)} />
      <Put x={1250} y={600} at={0} style={lift}><Staff size={480} /></Put>
      <Put x={1520} y={230} at={say('offer the twelve', -0.4)} tilt={1.5}><Bubble size={64}>Would 12 do?</Bubble></Put>
      <Strip x={1250} y={930} size={62} tone="red" tilt={-1} at={say('to a person')}>a person decides</Strip>
    </>
  );
};

const NoFailure: FC = () => {
  const say = useSay();
  return (
    <>
      <Half side="left" kind="dark">
        <Put x={480} y={470} at={6} style={lift}><Till size={500} text="400" /></Put>
        <Mark x={760} y={690} ok size={170} at={say('quietly accepted')} />
        <Strip x={480} y={880} size={64} tone="red" tilt={-1} at={say('a lot worse')}>much worse</Strip>
      </Half>
      <Half side="right" kind="paper">
        <Put x={1440} y={470} at={0} style={lift}><Staff size={460} /></Put>
        <Strip x={1440} y={880} size={64} tone="ink" tilt={1} at={say("hasn't failed")}>not a failure</Strip>
      </Half>
    </>
  );
};

const AreYouSure: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={620} at={0} style={lift}><ModelHead size={370} /></Put>
      <Put x={560} y={240} at={say('are you sure')} tilt={-1.5}><Bubble size={66}>Are you sure?</Bubble></Put>
      <Put x={720} y={610} at={say('nothing new', -0.3)}><Question size={170} /></Put>
      <Strip x={480} y={920} size={58} tone="cream" tilt={-1} at={say('nothing new')}>nothing new</Strip>
      <Put x={1390} y={450} at={say('The retry worked')} tilt={1.5} style={lift}><Problem w={760} /></Put>
      <Strip x={1390} y={780} size={62} tone="red" tilt={-1} at={say('named the problem')}>name the problem</Strip>
    </>
  );
};

const Changed: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={420} y={400} at={0} tilt={-2} style={lift}><RowCard head="message" w={540} colour={P.slate} rows={[{ k: 'croissants', v: '40' }]} /></Put>
      <Put x={1500} y={400} at={say('may lower the')} tilt={2} style={lift}><RowCard head="new order" w={540} rows={[{ k: 'croissants', v: '12', at: say('may lower the', 0.4), mark: true }]} /></Put>
      <Thread from={[1210, 400]} to={[715, 400]} bend={0} tone="cream" dashed width={11} at={say('so compare')} />
      <Put x={1000} y={470} at={say('so compare')} style={lift}><Magnifier size={420} colour={P.red} /></Put>
      <Strip x={1530} y={690} size={52} tone="cream" tilt={1} at={say('just to pass')}>just to pass?</Strip>
      <Strip x={960} y={860} size={64} tone="red" tilt={-1} at={say('or ask the')}>compare, or ask</Strip>
    </>
  );
};

const Answer: FC = () => {
  const say = useSay();
  return (
    <>
      <Put x={510} y={440} at={-1} tilt={-4} style={lift}><Cookie size={400} /></Put>
      <Put x={590} y={510} at={say('Only once', -0.2)} tilt={-4} style={lift}><Magnifier size={640} colour={P.red} /></Put>
      <Mark x={260} y={730} ok size={200} at={say('checked the values')} />
      <Strip x={520} y={920} size={64} tone="ink" tilt={-1} at={say('checked the values')}>check the values</Strip>
      <Thread from={[940, 460]} to={[1190, 460]} bend={0.1} width={13} arrow at={say("what it can't fix")} />
      <Put x={1470} y={480} at={say("what it can't fix", 0.2)} style={lift}><Staff size={460} /></Put>
      <Strip x={1470} y={860} size={64} tone="red" tilt={1} at={say('to a person')}>the rest</Strip>
    </>
  );
};

const Next: FC = () => (
  <>
    <EndCard at={0} />
    <Put x={1570} y={640} at={6} tilt={-4} style={lift}><Magnifier size={400} colour={P.red} /></Put>
  </>
);

export const scenes: PaperSceneDef[] = [
  { Scene: Motif },
  { Scene: RightShape, ground: 'wood', still: 9.0 },
  { Scene: TypoMocha },
  { Scene: TooMany, ground: 'map' },
  { Scene: TakesAll, ground: 'dark' },
  { Scene: KnowCafe, push: true },
  { Scene: Three },
  { Scene: Sentence, ground: 'blueprint', still: 9.1 },
  { Scene: OnceMore, still: 9.7 },
  { Scene: Fixed, ground: 'night', still: 8.3 },
  { Scene: WhyOnce, ground: 'wood' },
  { Scene: Forty },
  { Scene: Person, ground: 'map' },
  { Scene: NoFailure },
  { Scene: AreYouSure, ground: 'night', still: 10.5 },
  { Scene: Changed, ground: 'wood' },
  { Scene: Answer, still: 9.5 },
  { Scene: Next, ground: 'night' },
];

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 7.2',
  title: 'Can you trust an answer ==that looks right?==',
  Art: () => <Motif />,
};
