import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

const skills = ["Node.js", "PostgreSQL", "REST APIs", "Docker", "TypeScript"];

export const SkillsScene = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    return (
        <div style={{
            width: "100%", height: "100%",
            background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            fontFamily: "system-ui, sans-serif", color: "#fff",
        }}>
            <h2 style={{ fontSize: "3rem", marginBottom: "2rem" }}>Tech Stack</h2>
            {skills.map((skill, i) => {
                const progress = spring({
                    frame: frame - i * 12, // stagger each item by 12 frames
                    fps,
                    config: { damping: 14 },
                });
                return (
                    <div key={skill} style={{
                        opacity: progress,
                        transform: `translateX(${interpolate(progress, [0, 1], [-80, 0])}px)`,
                        fontSize: "1.8rem", margin: "0.4rem 0",
                        background: "rgba(255,255,255,0.1)",
                        padding: "0.4rem 2rem", borderRadius: "8px",
                        width: "320px", textAlign: "center",
                    }}>
                        {skill}
                    </div>
                );
            })}
        </div>
    );
};