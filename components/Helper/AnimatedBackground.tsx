const AnimatedBackground = () => {
  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        pointerEvents: "none",
        background: "#000",
      }}
    >
      {/* হালকা গ্রিড */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.08,
          backgroundImage:
            "linear-gradient(to right, #4ade80 1px, transparent 1px), linear-gradient(to bottom, #4ade80 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="bg-blob bg-blob-a" style={{ left: "-8%", top: "5%", width: 460, height: 460, background: "rgba(34,197,94,0.35)" }} />
      <div className="bg-blob bg-blob-b" style={{ right: "-10%", top: "40%", width: 520, height: 520, background: "rgba(16,185,129,0.28)" }} />
      <div className="bg-blob bg-blob-c" style={{ left: "35%", bottom: "-10%", width: 440, height: 440, background: "rgba(45,212,191,0.25)" }} />
    </div>
  );
};

export default AnimatedBackground;