import { j as jsxRuntimeExports } from "./index-DbU4Zowp.js";
import { C as Check } from "./select-DiIfJ_cp.js";
function StepIndicator({
  steps,
  currentStep,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `flex items-center ${className}`,
      "data-ocid": "step_indicator",
      children: steps.map((step, index) => {
        const isCompleted = step.id < currentStep;
        const isActive = step.id === currentStep;
        const isUpcoming = step.id > currentStep;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center flex-1 last:flex-none",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    "data-ocid": `step_indicator.step.${step.id}`,
                    className: `w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-smooth ${isCompleted ? "bg-primary text-primary-foreground" : isActive ? "bg-primary text-primary-foreground ring-4 ring-primary/20" : "bg-muted text-muted-foreground border-2 border-border"}`,
                    children: isCompleted ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4" }) : step.id
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `text-xs font-medium whitespace-nowrap hidden sm:block ${isActive ? "text-primary" : isUpcoming ? "text-muted-foreground" : "text-foreground"}`,
                    children: step.label
                  }
                )
              ] }),
              index < steps.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `flex-1 h-0.5 mx-2 mb-5 sm:mb-0 transition-smooth ${isCompleted ? "bg-primary" : "bg-border"}`
                }
              )
            ]
          },
          step.id
        );
      })
    }
  );
}
export {
  StepIndicator as S
};
