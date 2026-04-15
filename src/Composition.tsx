import { useVideoConfig, useCurrentFrame, spring, interpolate } from "remotion";

export const MyComposition = () => {

  const { width, height, fps, durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();

  const titleProgress = spring({
    frame,
    fps,
    config: {
      damping: 12,
    },
  });

  const titleTranslation = interpolate(titleProgress, [0, 1], [100, 0]);

  const subtitleOpacity = interpolate(
    frame,
    [30, 60], // Start fading in at frame 30
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(to bottom right, #1a2a6c, #11998e, #38ef7d)',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        textAlign: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '2rem',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      <h1
        style={{
          transform: `translateY(${titleTranslation}px)`,
          opacity: titleProgress,
          margin: 0,
          padding: 0,
          fontSize: '4rem',
          fontWeight: 'bold',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
        }}
      >
        My name is Youssef Ez-zahnouni.
        <br /> A backend developer
      </h1>
      <h3
        style={{
          opacity: subtitleOpacity,
          marginTop: '2rem',
          fontWeight: 'normal',
          textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
        }}
      >
        This {width} * {height}px video is {(durationInFrames / fps).toFixed(2)}secs long and
        was made to showcase Remotion
      </h3>
    </div>
  );
};
