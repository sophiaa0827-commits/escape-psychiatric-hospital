// ------------------------
// Game State
// ------------------------
const state = {
  trust: 50,
  suspicion: 20,
  selfDoubt: 0,
  day: 1,
  stageId: "intro",
  ended: false
};

// DOM elements
const sceneTitleEl = document.getElementById("scene-title");
const sceneTextEl = document.getElementById("scene-text");
const optionsEl = document.getElementById("options");
const logEl = document.getElementById("log");
const statDayEl = document.getElementById("stat-day");
const statTrustEl = document.getElementById("stat-trust");
const statSuspicionEl = document.getElementById("stat-suspicion");
const statSelfDoubtEl = document.getElementById("stat-selfdoubt");
const restartBtn = document.getElementById("restart");

function clamp(num, min, max) {
  return Math.max(min, Math.min(max, num));
}

function log(message) {
  const p = document.createElement("div");
  p.textContent = "• " + message;
  logEl.prepend(p);
}

function updateStatsUI() {
  statDayEl.textContent = state.day;
  statTrustEl.textContent = state.trust;
  statSuspicionEl.textContent = state.suspicion;
  statSelfDoubtEl.textContent = state.selfDoubt;
}

// ------------------------
// Stage definitions
// ------------------------
const stages = {
  intro: {
    title: "Day 1 – Admitted",
    text: `You signed up as a healthy volunteer in a famous experiment.
You reported hearing a vague voice saying words like “empty” and “hollow,” and you were admitted to a psychiatric hospital.

Now, the voice is gone. You know you are sane.
But on paper, you are a psychiatric patient.

Your goal is to get out — and pay attention to how staff interpret your behavior.`,
    options: [
      {
        label: "Take a deep breath and start the day.",
        next: "meds",
        effect: () => {
          state.day += 1;
          log("You remind yourself: you're here as a volunteer, but the label is already there.");
        }
      }
    ]
  },

  meds: {
    title: "Morning – Medication Time",
    text: `A nurse brings you a cup of medication and says:
“These will help stabilize your mood. Please take them.”

You know you are healthy. But you also know that refusing might be read as “non-compliance.”`,
    options: [
      {
        label: "A. Take the meds and say you really want to get better.",
        next: "dayroom",
        effect: () => {
          state.trust = clamp(state.trust + 15, 0, 100);
          state.suspicion = clamp(state.suspicion - 5, 0, 100);
          state.selfDoubt = clamp(state.selfDoubt + 10, 0, 100);
          state.day += 1;
          log("You swallow the pills and say you want to get better. Staff see you as cooperative, but a small part of you wonders if something might actually be wrong.");
        }
      },
      {
        label: "B. Pretend to take the meds, secretly hide or throw them away.",
        next: "dayroom_or_discipline",
        effect: () => {
          state.day += 1;
          const roll = Math.random();
          if (roll < 0.7) {
            state.trust = clamp(state.trust + 5, 0, 100);
            log("You manage to hide the pills without being noticed. Staff think you took them.");
          } else {
            state.trust = clamp(state.trust - 15, 0, 100);
            state.suspicion = clamp(state.suspicion + 20, 0, 100);
            state.selfDoubt = clamp(state.selfDoubt + 5, 0, 100);
            log("The nurse notices you didn’t actually take the meds. Now you look uncooperative and suspicious.");
          }
        }
      },
      {
        label: "C. Throw the meds at the nurse and shout: “I’m not sick!”",
        next: "endingD",
        effect: () => {
          state.trust = clamp(state.trust - 40, 0, 100);
          state.suspicion = clamp(state.suspicion + 40, 0, 100);
          state.day += 1;
          log("You explode in anger. Staff see you as aggressive and unstable.");
          state.ended = true;
        }
      }
    ]
  },

  dayroom_or_discipline: {
    title: "Dayroom – Observation",
    text: `Later, you’re in the common room. One patient is pacing and muttering. Another suddenly shouts.
The nurse watches the room from a distance, occasionally glancing at you.

You can feel the label of “patient” sitting on your shoulders.`,
    options: [
      {
        label: "A. Sit quietly, observe, and keep to yourself.",
        next: "doctor",
        effect: () => {
          state.trust = clamp(state.trust + 5, 0, 100);
          state.selfDoubt = clamp(state.selfDoubt + 5, 0, 100);
          state.day += 1;
          log("You stay quiet and controlled. Staff see you as stable, but watching others makes you wonder how different you really are.");
        }
      },
      {
        label: "B. Talk gently with another patient, trying to calm them.",
        next: "doctor",
        effect: () => {
          state.trust = clamp(state.trust + 10, 0, 100);
          state.day += 1;
          log("You talk calmly with another patient. Staff see that you can relate to others and act appropriately.");
        }
      },
      {
        label: "C. Complain to the nurse: “I don’t belong here. Everyone here is crazy except me.”",
        next: "doctor",
        effect: () => {
          state.trust = clamp(state.trust - 5, 0, 100);
          state.suspicion = clamp(state.suspicion + 10, 0, 100);
          state.day += 1;
          log("You protest your sanity to the nurse. To staff, this sounds like denial rather than proof that you’re sane.");
        }
      }
    ]
  },

  dayroom: {
    title: "Dayroom – Observation",
    text: `Later, you’re in the common room. One patient is pacing and muttering. Another suddenly shouts.
The nurse watches the room from a distance, occasionally glancing at you.

You can feel the label of “patient” sitting on your shoulders.`,
    options: [
      {
        label: "A. Sit quietly, observe, and keep to yourself.",
        next: "doctor",
        effect: () => {
          state.trust = clamp(state.trust + 5, 0, 100);
          state.selfDoubt = clamp(state.selfDoubt + 5, 0, 100);
          state.day += 1;
          log("You stay quiet and controlled. Staff see you as stable, but watching others makes you wonder how different you really are.");
        }
      },
      {
        label: "B. Talk gently with another patient, trying to calm them.",
        next: "doctor",
        effect: () => {
          state.trust = clamp(state.trust + 10, 0, 100);
          state.day += 1;
          log("You talk calmly with another patient. Staff see that you can relate to others and act appropriately.");
        }
      },
      {
        label: "C. Complain to the nurse: “I don’t belong here. Everyone here is crazy except me.”",
        next: "doctor",
        effect: () => {
          state.trust = clamp(state.trust - 5, 0, 100);
          state.suspicion = clamp(state.suspicion + 10, 0, 100);
          state.day += 1;
          log("You protest your sanity to the nurse. To staff, this sounds like denial rather than proof that you’re sane.");
        }
      }
    ]
  },

  doctor: {
    title: "First Meeting with the Doctor",
    text: `You meet your assigned psychiatrist. They ask about your symptoms, the “voice” you reported, and how you feel now.

You know you’re part of a study, but the doctor only sees a psychiatric patient.`,
    options: [
      {
        label: "A. Say you did hear a voice, but now you feel much better and the voice is gone.",
        next: "writing",
        effect: () => {
          state.trust = clamp(state.trust + 15, 0, 100);
          state.suspicion = clamp(state.suspicion - 10, 0, 100);
          state.selfDoubt = clamp(state.selfDoubt + 5, 0, 100);
          state.day += 2;
          log("You fit yourself into their story: symptoms, treatment, improvement. Staff see you as responding well to care.");
        }
      },
      {
        label: "B. Insist you never really had a problem and the whole thing is a mistake.",
        next: "writing",
        effect: () => {
          state.trust = clamp(state.trust - 10, 0, 100);
          state.suspicion = clamp(state.suspicion + 15, 0, 100);
          state.day += 2;
          log("You insist you’re completely fine. To the doctor, this sounds like denial and lack of insight into your condition.");
        }
      },
      {
        label: "C. Say you sometimes still feel a bit strange, but you’re not sure what it means.",
        next: "writing",
        effect: () => {
          state.trust = clamp(state.trust + 5, 0, 100);
          state.selfDoubt = clamp(state.selfDoubt + 15, 0, 100);
          state.day += 2;
          log("You offer a cautious, self-questioning answer. Staff see you as thoughtful, but you begin to doubt yourself more.");
        }
      }
    ]
  },

  writing: {
    title: "Taking Notes",
    text: `As part of the study, you start taking notes about what you see.
You sit in the dayroom with a notebook and a pen. A nurse glances at you while writing in a chart.`,
    options: [
      {
        label: "A. Write calmly, occasionally look around, and smile or nod when people pass by.",
        next: "evaluation",
        effect: () => {
          state.trust = clamp(state.trust + 10, 0, 100);
          state.day += 3;
          log("You write in a calm, open way. Staff see you as organized and socially appropriate.");
        }
      },
      {
        label: "B. Write intensely without looking up, filling page after page.",
        next: "evaluation",
        effect: () => {
          state.suspicion = clamp(state.suspicion + 15, 0, 100);
          state.day += 3;
          log("You get absorbed in writing. Staff may interpret this as obsessive or symptomatic behavior.");
        }
      },
      {
        label: "C. Stop writing, lie down, and stare at the ceiling.",
        next: "evaluation",
        effect: () => {
          state.trust = clamp(state.trust - 5, 0, 100);
          state.selfDoubt = clamp(state.selfDoubt + 5, 0, 100);
          state.day += 3;
          log("You withdraw and stare at the ceiling. Staff may read this as low motivation or depression.");
        }
      }
    ]
  },

  evaluation: {
    title: "Discharge Meeting",
    text: `After some time has passed, the treatment team meets to decide whether you are “ready” to leave.

They don’t know you are healthy.
They only know your file, your diagnosis, and their observations of your behavior.`,
    options: [
      {
        label: "Hear their decision...",
        next: "checkEnding",
        effect: () => {
          log("The team reviews your chart and notes. You wait for their judgment.");
        }
      }
    ]
  },

  // Placeholder; actual ending chosen by logic
  checkEnding: {
    title: "",
    text: "",
    options: []
  },

  endingA: {
    title: "Ending A – Discharged with a Label",
    text: `You are discharged with a diagnosis of “in remission.”

On paper, you are a former psychiatric patient.
The label stays in your record, and may follow you into future interactions.

You got out, but the system still defines you through the lens of deviance.`,
    options: [
      {
        label: "Play again and try a different path.",
        next: "intro",
        effect: resetState
      }
    ]
  },

  endingB: {
    title: "Ending B – Out, and Still Yourself",
    text: `You are discharged, and your chart says your symptoms have improved.

But privately, you know that you were sane all along, and you have seen firsthand how powerful labels are inside this institution.

You leave with your sense of self largely intact – and a sharper sociological eye.`,
    options: [
      {
        label: "Play again and explore other possibilities.",
        next: "intro",
        effect: resetState
      }
    ]
  },

  endingC: {
    title: "Ending C – Trapped by the Label",
    text: `The treatment team decides that your condition is “not yet stable.”
You are kept in the hospital for further observation.

Even without deviant behavior, the label of mental illness keeps you inside.

You entered as a volunteer, but the deviant status now has a life of its own.`,
    options: [
      {
        label: "Play again and see if you can escape the label.",
        next: "intro",
        effect: resetState
      }
    ]
  },

  endingD: {
    title: "Ending D – Escalation and Control",
    text: `Your confrontation with staff is seen as proof that you are dangerous and unstable.

You are placed under stricter supervision, and any chance of early discharge disappears.

In this path, resistance to the label is interpreted as confirmation of it.`,
    options: [
      {
        label: "Restart from the beginning.",
        next: "intro",
        effect: resetState
      }
    ]
  }
};

// ------------------------
// Ending logic
// ------------------------
function determineEnding() {
  if (state.suspicion >= 80) {
    return "endingC";
  }
  if (state.trust >= 70 && state.suspicion <= 40) {
    if (state.selfDoubt <= 40) {
      return "endingB";
    } else {
      return "endingA";
    }
  }
  return "endingC";
}

// ------------------------
// Rendering
// ------------------------
function goToStage(id) {
  if (id === "checkEnding") {
    const endingId = determineEnding();
    state.stageId = endingId;
    state.ended = true;
  } else {
    state.stageId = id;
  }

  const stage = stages[state.stageId];
  if (!stage) return;

  sceneTitleEl.textContent = stage.title;
  sceneTextEl.textContent = stage.text;
  optionsEl.innerHTML = "";

  stage.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt.label;
    btn.onclick = () => {
      if (typeof opt.effect === "function") {
        opt.effect();
      }
      if (state.ended) {
        updateStatsUI();
        renderEndState();
      } else {
        goToStage(opt.next);
        updateStatsUI();
      }
    };
    optionsEl.appendChild(btn);
  });

  updateStatsUI();
}

function renderEndState() {
  restartBtn.style.display = "block";
}

function resetState() {
  state.trust = 50;
  state.suspicion = 20;
  state.selfDoubt = 0;
  state.day = 1;
  state.ended = false;
  logEl.innerHTML = "";
  restartBtn.style.display = "none";
  log("New run started. Try a different set of choices.");
}

// restart button
restartBtn.addEventListener("click", () => {
  resetState();
  goToStage("intro");
});

// Start the game
goToStage("intro");