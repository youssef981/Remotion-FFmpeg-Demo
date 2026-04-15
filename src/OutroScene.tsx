import { useCurrentFrame, interpolate } from "remotion";

export const OutroScene = () => {
    const frame = useCurrentFrame();

    const opacity = interpolate(frame, [0, 20, 40, 55], [0, 1, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    return (
        <div style={{
            width: "100%", height: "100%",
            background: "#0a0a0a",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            fontFamily: "system-ui, sans-serif", color: "#fff",
            opacity,
        }}>
            <h1 style={{ fontSize: "3.5rem", margin: 0 }}>Let's build something.</h1>
            <p style={{ fontSize: "1.5rem", marginTop: "1rem", color: "#aaa" }}>
                github.com/youssef · linkedin.com/in/youssef
            </p>
        </div>
    );
};