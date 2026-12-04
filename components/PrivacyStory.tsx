"use client";
import { useState } from "react";
const steps = [
  {
    label: "Shield",
    title: "Shield assets.",
    body: "Move assets from your public address into a shielded balance. The design separates the information needed to verify a payment from the details that belong to you.",
    left: "PUBLIC ADDRESS",
    right: "SHIELDED BALANCE",
    detail: "Assets enter a shielded balance through a defined transaction.",
    badge: "Balance protected",
  },
  {
    label: "Transfer",
    title: "Transfer privately.",
    body: "A private transfer proves that the spend is valid without publishing the recipient or amount. A unique spend marker prevents the same note being used twice.",
    left: "PRIVATE SENDER",
    right: "PRIVATE RECIPIENT",
    detail: "The network verifies the proof and records the spend marker.",
    badge: "Proof, not payment details",
  },
  {
    label: "Reveal",
    title: "Share a chosen record.",
    body: "Privacy should leave room for a receipt. Selective disclosure is part of the design, so a payment can be shared with the people who need to see it.",
    left: "PRIVATE RECORD",
    right: "CHOSEN VIEWER",
    detail: "Disclosure is an explicit action, with a defined scope.",
    badge: "You choose the audience",
  },
];
export default function PrivacyStory() {
  const [step, setStep] = useState(0);
  const s = steps[step];
  return (
    <section className="story section-pad" id="how-it-works">
      <div className="section-heading">
        <p className="eyebrow">Three protocol capabilities</p>
        <h2>Private value, in motion.</h2>
      </div>
      <div className="story-layout">
        <div className="story-copy">
          <div className="step-tabs" role="tablist" aria-label="Privacy flow">
            {steps.map((s, i) => (
              <button
                role="tab"
                id={`step-${i}`}
                key={s.label}
                aria-selected={step === i}
                aria-controls="story-panel"
                tabIndex={step === i ? 0 : -1}
                onClick={() => setStep(i)}
                onKeyDown={(e) => {
                  let n = step;
                  if (e.key === "ArrowRight") n = (step + 1) % 3;
                  else if (e.key === "ArrowLeft") n = (step + 2) % 3;
                  else if (e.key === "Home") n = 0;
                  else if (e.key === "End") n = 2;
                  else return;
                  e.preventDefault();
                  setStep(n);
                  document.getElementById(`step-${n}`)?.focus();
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div id="story-panel" role="tabpanel" aria-labelledby={`step-${step}`} tabIndex={0}>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <a className="text-link" href="/docs/architecture/">
              Explore the architecture
            </a>
          </div>
        </div>
        <div
          className={`proof-scene step-${step}`}
          role="img"
          aria-label={`${s.label}: ${s.detail}`}
        >
          <div className="scene-label">
            <span>THE PRIVACY FLOW</span>
            <span>{s.label.toUpperCase()}</span>
          </div>
          <div className="proof-path">
            <div className="endpoint start">
              <div className="node-grid">
                {Array.from({ length: 9 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
              <span>{s.left}</span>
            </div>
            <div className="proof-core">
              <span className="proof-seal">
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <path d="M16 10H48L54 20L26 44H48L42 54H10L4 44L32 20H10Z" fill="currentColor" />
                </svg>
              </span>
              <span className="packet one" />
              <span className="packet two" />
            </div>
            <div className="endpoint end">
              <div className="private-bars">
                <i />
                <i />
                <i />
              </div>
              <span>{s.right}</span>
            </div>
          </div>
          <div className="scene-result">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5zM12 15v3" />
            </svg>
            <span>{s.badge}</span>
          </div>
          <p className="scene-caption">{s.detail}</p>
        </div>
      </div>
    </section>
  );
}
