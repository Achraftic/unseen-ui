const BackgroundGlow = () => {
  return (
    <>
      {/* <div
                className="absolute w-full inset-0 -z-1 opacity-50"
                style={{
                    background: "radial-gradient(circle at top center, rgba(173, 109, 244, 0.5), transparent 70%)",
                    backgroundImage: `
        radial-gradient(
          circle at top center,
          rgba(173, 109, 244, 0.5),
          transparent 70%
        )
      `,
                    filter: "blur(120px)",
                    backgroundRepeat: "no-repeat",
                }}
            /> */}

      {/* Violet Dream Sphere Gradient */}
      <div
        className="absolute right-0 bottom-30 -z-1 h-[240px] w-screen -rotate-45 opacity-60 blur-[100px]"
        style={{
          background: `radial-gradient(ellipse at center, #DDD6FE 2%, #C4B5FD 13%, #A78BFA 10%, #8B5CF6 55%, #7C3AED 80%)`,
        }}
      />
    </>
  );
};

export default BackgroundGlow;
