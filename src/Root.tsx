import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { SkillsScene } from "./SkillsScene";
import { OutroScene } from "./OutroScene";

export const RemotionRoot = () => (
  <>
    <Composition
      id="Intro"
      component={MyComposition}
      durationInFrames={90}
      fps={30}
      width={1280}
      height={720}
    />
    <Composition
      id="Skills"
      component={SkillsScene}
      durationInFrames={120}
      fps={30}
      width={1280}
      height={720}
    />
    <Composition
      id="Outro"
      component={OutroScene}
      durationInFrames={60}
      fps={30}
      width={1280}
      height={720}
    />
  </>
);