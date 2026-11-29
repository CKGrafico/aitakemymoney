import type { Lab } from "@/lib/models";

export const LAB_COLOR: Record<Lab, string> = {
  Anthropic: "var(--lab-anthropic)",
  Google: "var(--lab-google)",
  OpenAI: "var(--lab-openai)",
  xAI: "var(--lab-xai)",
};

const LAB_PATH: Record<Lab, string> = {
  Anthropic: "M-4.5-4.5h9v9h-9Z",
  Google: "M0-6 6 0 0 6-6 0Z",
  OpenAI: "M-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0Z",
  xAI: "M0-6 6 5H-6Z",
};

export function LabShape({ lab }: { lab: Lab }) {
  return <path d={LAB_PATH[lab]} fill={LAB_COLOR[lab]} />;
}

export function LabMark({ lab }: { lab: Lab }) {
  return (
    <svg viewBox="-7 -7 14 14" className="size-3.5 shrink-0" aria-hidden="true">
      <LabShape lab={lab} />
    </svg>
  );
}
