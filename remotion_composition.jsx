import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig, Audio, staticFile, Img } from "remotion";
const GlitchText = ({ text, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame - delay, [0, 5], [0, 1], { extrapolateLeft: "clamp" });
  const glitchOffset = Math.sin(frame) * 10 * interpolate(frame, [delay, delay + 10], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return /* @__PURE__ */ jsxDEV("div", { style: {
    opacity,
    fontFamily: "monospace",
    fontSize: "60px",
    color: "#ff003c",
    fontWeight: "bold",
    textTransform: "uppercase",
    transform: `translateX(${glitchOffset}px)`,
    textShadow: `${glitchOffset}px 0px 5px rgba(255, 0, 0, 0.7)`
  }, children: text }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 12,
    columnNumber: 5
  });
};
const FlashFrame = ({ color }) => {
  return /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { backgroundColor: color } }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 28,
    columnNumber: 12
  });
};
const BrandIntro = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const noiseX = Math.random() * 100;
  const noiseY = Math.random() * 100;
  return /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { backgroundColor: "black", justifyContent: "center", alignItems: "center", overflow: "hidden" }, children: [
    /* @__PURE__ */ jsxDEV(Sequence, { from: 0, children: /* @__PURE__ */ jsxDEV(Audio, { src: staticFile("drone_ambient.mp3"), volume: 0.8 }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 44,
      columnNumber: 10
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 43,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Sequence, { from: 0, durationInFrames: 30, children: /* @__PURE__ */ jsxDEV(Audio, { src: staticFile("glitch_sfx.mp3"), volume: 1 }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 47,
      columnNumber: 10
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 46,
      columnNumber: 8
    }),
    /* @__PURE__ */ jsxDEV(Sequence, { from: 90, durationInFrames: 10, children: /* @__PURE__ */ jsxDEV(Audio, { src: staticFile("glitch_sfx.mp3"), volume: 0.5 }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 50,
      columnNumber: 10
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 49,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { opacity: 0.15, mixBlendMode: "overlay", transform: `translate(${noiseX}px, ${noiseY}px)` }, children: /* @__PURE__ */ jsxDEV(Img, { src: staticFile("noise_texture.png"), style: { width: "150%", height: "150%" } }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 55,
      columnNumber: 9
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 54,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Sequence, { from: 0, durationInFrames: 15, children: /* @__PURE__ */ jsxDEV(FlashFrame, { color: "#111" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 60,
      columnNumber: 10
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 59,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Sequence, { from: 15, durationInFrames: 40, children: /* @__PURE__ */ jsxDEV(GlitchText, { text: "MUSICIAN", delay: 0 }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 65,
      columnNumber: 9
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 64,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Sequence, { from: 55, durationInFrames: 40, children: /* @__PURE__ */ jsxDEV(GlitchText, { text: "FILMMAKER", delay: 0 }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 69,
      columnNumber: 9
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 68,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Sequence, { from: 95, durationInFrames: 40, children: /* @__PURE__ */ jsxDEV(GlitchText, { text: "DISRUPTOR", delay: 0 }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 73,
      columnNumber: 9
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 72,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Sequence, { from: 150, children: /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { justifyContent: "center", alignItems: "center" }, children: [
      /* @__PURE__ */ jsxDEV(
        Img,
        {
          src: staticFile("logo_sigil.png"),
          style: {
            width: "300px",
            opacity: interpolate(frame, [150, 180], [0, 1]),
            filter: `invert(${Math.random() > 0.9 ? 1 : 0}) drop-shadow(0 0 10px white)`
          }
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 79,
          columnNumber: 13
        }
      ),
      /* @__PURE__ */ jsxDEV("h1", { style: {
        color: "white",
        fontFamily: "monospace",
        fontSize: "40px",
        letterSpacing: "5px",
        marginTop: "40px",
        opacity: interpolate(frame, [170, 200], [0, 1])
      }, children: "ABANDONED MUSE" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 87,
        columnNumber: 13
      }),
      /* @__PURE__ */ jsxDEV("p", { style: {
        color: "#ff003c",
        fontFamily: "monospace",
        fontSize: "20px",
        opacity: interpolate(frame, [200, 230], [0, 1])
      }, children: "// SIGNAL DETECTED" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 97,
        columnNumber: 13
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 78,
      columnNumber: 10
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 77,
      columnNumber: 7
    }),
    frame % 45 === 0 && /* @__PURE__ */ jsxDEV(AbsoluteFill, { style: { backgroundColor: "#ff003c", opacity: 0.2 } }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 110,
      columnNumber: 10
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 40,
    columnNumber: 5
  });
};
export {
  BrandIntro
};
