import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { createRoot } from "react-dom/client";
import { Player } from "@websim/remotion/player";
import { BrandIntro } from "./remotion_composition.jsx";
createRoot(document.getElementById("app")).render(
  /* @__PURE__ */ jsxDEV("div", { style: { width: "100vw", height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#050505" }, children: /* @__PURE__ */ jsxDEV(
    Player,
    {
      component: BrandIntro,
      durationInFrames: 450,
      fps: 30,
      compositionWidth: 1080,
      compositionHeight: 1920,
      loop: true,
      controls: true,
      autoPlay: true,
      style: { width: "100%", height: "100%", maxHeight: "80vh", maxWidth: "45vh" }
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 8,
      columnNumber: 5
    }
  ) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 7,
    columnNumber: 3
  })
);
