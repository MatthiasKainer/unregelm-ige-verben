import { pfusch, html, script } from "https://matthiaskainer.github.io/pfusch/pfusch.min.js";

const VERBS = [
  { de: "sein", base: ["be"], past: ["was", "were"], part: ["been"] },
  { de: "werden", base: ["become"], past: ["became"], part: ["become"] },
  { de: "beginnen; anfangen", base: ["begin"], past: ["began"], part: ["begun"] },
  { de: "bringen; mitbringen", base: ["bring"], past: ["brought"], part: ["brought"] },
  { de: "bauen", base: ["build"], past: ["built"], part: ["built"] },
  { de: "kaufen", base: ["buy"], past: ["bought"], part: ["bought"] },
  { de: "auswählen; wählen", base: ["choose"], past: ["chose"], part: ["chosen"] },
  { de: "kommen", base: ["come"], past: ["came"], part: ["come"] },
  { de: "schneiden", base: ["cut"], past: ["cut"], part: ["cut"] },
  { de: "machen; tun", base: ["do"], past: ["did"], part: ["done"] },
  { de: "zeichnen", base: ["draw"], past: ["drew"], part: ["drawn"] },
  { de: "trinken", base: ["drink"], past: ["drank"], part: ["drunk"] },
  { de: "fahren", base: ["drive"], past: ["drove"], part: ["driven"] },
  { de: "essen", base: ["eat"], past: ["ate"], part: ["eaten"] },
  { de: "fallen", base: ["fall"], past: ["fell"], part: ["fallen"] },
  { de: "füttern", base: ["feed"], past: ["fed"], part: ["fed"] },
  { de: "(sich) fühlen", base: ["feel"], past: ["felt"], part: ["felt"] },
  { de: "kämpfen; (sich) streiten", base: ["fight"], past: ["fought"], part: ["fought"] },
  { de: "finden; herausfinden", base: ["find"], past: ["found"], part: ["found"] },
  { de: "vergessen", base: ["forget"], past: ["forgot"], part: ["forgotten", "forgot"] },
  { de: "einfrieren; frieren", base: ["freeze"], past: ["froze"], part: ["frozen"] },
  { de: "bekommen; werden", base: ["get"], past: ["got"], part: ["got", "gotten"] },
  { de: "aufstehen", base: ["get up"], past: ["got up"], part: ["got up", "gotten up"] },
  { de: "geben", base: ["give"], past: ["gave"], part: ["given"] },
  { de: "gehen; fahren", base: ["go"], past: ["went"], part: ["gone"] },
  { de: "wachsen; anbauen; züchten", base: ["grow"], past: ["grew"], part: ["grown"] },
  { de: "rumhängen (mit); sich treffen (mit); sich herumtreiben (mit)", base: ["hang out"], past: ["hung out"], part: ["hung out"] },
  { de: "haben; essen", base: ["have"], past: ["had"], part: ["had"] },
  { de: "hören", base: ["hear"], past: ["heard"], part: ["heard"] },
  { de: "halten; festhalten; tragen", base: ["hold"], past: ["held"], part: ["held"] },
  { de: "weh tun; verletzen", base: ["hurt"], past: ["hurt"], part: ["hurt"] },
  { de: "behalten; halten; aufbewahren", base: ["keep"], past: ["kept"], part: ["kept"] },
  { de: "wissen; kennen", base: ["know"], past: ["knew"], part: ["known"] },
  { de: "lernen", base: ["learn"], past: ["learnt", "learned"], part: ["learnt", "learned"] },
  { de: "abfahren; verlassen; lassen", base: ["leave"], past: ["left"], part: ["left"] },
  { de: "lassen", base: ["let"], past: ["let"], part: ["let"] },
  { de: "machen; tun; bilden", base: ["make"], past: ["made"], part: ["made"] },
  { de: "bedeuten; meinen", base: ["mean"], past: ["meant"], part: ["meant"] },
  { de: "treffen; kennenlernen", base: ["meet"], past: ["met"], part: ["met"] },
  { de: "bezahlen", base: ["pay"], past: ["paid"], part: ["paid"] },
  { de: "stellen; setzen; legen", base: ["put"], past: ["put"], part: ["put"] },
  { de: "lesen", base: ["read"], past: ["read"], part: ["read"] },
  { de: "fahren; reiten", base: ["ride"], past: ["rode"], part: ["ridden"] },
  { de: "rennen; laufen", base: ["run"], past: ["ran"], part: ["run"] },
  { de: "sagen; sprechen", base: ["say"], past: ["said"], part: ["said"] },
  { de: "sehen", base: ["see"], past: ["saw"], part: ["seen"] },
  { de: "verkaufen", base: ["sell"], past: ["sold"], part: ["sold"] },
  { de: "schicken; senden", base: ["send"], past: ["sent"], part: ["sent"] },
  { de: "schütteln", base: ["shake"], past: ["shook"], part: ["shaken"] },
  { de: "zeigen", base: ["show"], past: ["showed"], part: ["shown", "showed"] },
  { de: "singen", base: ["sing"], past: ["sang"], part: ["sung"] },
  { de: "sich hinsetzen; sich setzen", base: ["sit down"], past: ["sat down"], part: ["sat down"] },
  { de: "schlafen", base: ["sleep"], past: ["slept"], part: ["slept"] },
  { de: "riechen", base: ["smell"], past: ["smelt", "smelled"], part: ["smelt", "smelled"] },
  { de: "sprechen", base: ["speak"], past: ["spoke"], part: ["spoken"] },
  { de: "buchstabieren", base: ["spell"], past: ["spelt", "spelled"], part: ["spelt", "spelled"] },
  { de: "(Zeit) verbringen; (Geld) ausgeben", base: ["spend"], past: ["spent"], part: ["spent"] },
  { de: "stehen", base: ["stand"], past: ["stood"], part: ["stood"] },
  { de: "kleben", base: ["stick"], past: ["stuck"], part: ["stuck"] },
  { de: "schwimmen", base: ["swim"], past: ["swam"], part: ["swum"] },
  { de: "nehmen; mitnehmen; dauern", base: ["take"], past: ["took"], part: ["taken"] },
  { de: "sagen; erzählen", base: ["tell"], past: ["told"], part: ["told"] },
  { de: "finden; denken; glauben", base: ["think"], past: ["thought"], part: ["thought"] },
  { de: "werfen", base: ["throw"], past: ["threw"], part: ["thrown"] },
  { de: "verstehen", base: ["understand"], past: ["understood"], part: ["understood"] },
  { de: "aufwachen; wecken", base: ["wake up"], past: ["woke up"], part: ["woken up"] },
  { de: "(Kleidung) tragen; anhaben", base: ["wear"], past: ["wore"], part: ["worn"] },
  { de: "gewinnen; siegen", base: ["win"], past: ["won"], part: ["won"] },
  { de: "schreiben", base: ["write"], past: ["wrote"], part: ["written"] }
];

const SLOT_LABELS = {
  base: "Infinitiv",
  past: "Simple Past",
  part: "Past Participle"
};

const clean = (value) => (value ?? "").toString().trim().toLowerCase();
const eqAny = (candidate, allowed) => allowed.some((item) => clean(item) === clean(candidate));
const blankInputs = () => ({ base: "", past: "", part: "" });

const shuffle = (items) => {
  const copy = Array.isArray(items) ? items.slice() : [];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const randomVerb = (verbs, exclude) => {
  if (!Array.isArray(verbs) || verbs.length === 0) return null;
  if (verbs.length === 1) return verbs[0];
  let next = verbs[Math.floor(Math.random() * verbs.length)];
  if (!exclude) return next;
  while (next === exclude) {
    next = verbs[Math.floor(Math.random() * verbs.length)];
  }
  return next;
};

const buildChoices = (current, verbs) => {
  if (!current || !Array.isArray(verbs)) return [];
  const distractors = shuffle(verbs.filter((verb) => verb !== current)).slice(0, Math.min(5, Math.max(0, verbs.length - 1)));
  const pool = shuffle([current, ...distractors]);
  return ["base", "past", "part"].map((key) => ({
    key,
    label: SLOT_LABELS[key],
    options: shuffle(pool.map((verb) => verb[key]?.[0] || ""))
  }));
};

let feedbackTimer = null;
const clearFeedbackTimer = () => {
  if (feedbackTimer) {
    clearTimeout(feedbackTimer);
    feedbackTimer = null;
  }
};
const schedule = (delay, action) => {
  clearFeedbackTimer();
  feedbackTimer = setTimeout(() => {
    action();
    feedbackTimer = null;
  }, delay);
};

const resetGame = (state, trigger) => {
  clearFeedbackTimer();
  state.lives = 3;
  state.goals = 0;
  state.streak = 0;
  state.round = 1;
  state.feedback = null;
  state.hintUsed = false;
  state.inputs = blankInputs();
  state.current = randomVerb(state.verbs, null);
  state.choices = state.mode === "mc" ? buildChoices(state.current, state.verbs) : [];
  trigger?.("game-reset", { round: state.round, lives: state.lives, goals: state.goals });
};

const nextRound = (state, trigger) => {
  state.round = state.round + 1;
  state.current = randomVerb(state.verbs, state.current);
  state.inputs = blankInputs();
  state.hintUsed = false;
  state.choices = state.mode === "mc" ? buildChoices(state.current, state.verbs) : [];
  trigger?.("round-progressed", { round: state.round, lives: state.lives, goals: state.goals, streak: state.streak });
};

const applyHint = (state) => {
  const current = state.current;
  if (!current) return;
  state.hintUsed = true;
  const existing = state.inputs || blankInputs();
  state.inputs = {
    base: existing.base || (current.base?.[0] || "").slice(0, 1),
    past: existing.past || (current.past?.[0] || "").slice(0, 1),
    part: existing.part || (current.part?.[0] || "").slice(0, 1)
  };
};

const clearInputs = (state) => {
  state.inputs = blankInputs();
};

const checkAnswer = (state, trigger, candidate) => {
  const current = state.current;
  if (!current) return;
  const answer = candidate || state.inputs || blankInputs();
  const okBase = eqAny(answer.base, current.base);
  const okPast = eqAny(answer.past, current.past);
  const okPart = eqAny(answer.part, current.part);

  if (okBase && okPast && okPart) {
    const bonus = state.hintUsed ? 0 : Math.min(2, Math.floor(state.streak / 3));
    const nextStreak = state.streak + 1;
    state.goals = state.goals + 1 + bonus;
    state.streak = nextStreak;
    state.feedback = { ok: true, message: bonus > 0 ? `Tor! +${1 + bonus}` : "Tor!" };
    trigger?.("goal", { goals: state.goals, streak: nextStreak, bonus });
    schedule(900, () => {
      state.feedback = null;
      nextRound(state, trigger);
    });
  } else {
    const remaining = Math.max(0, state.lives - 1);
    state.lives = remaining;
    state.streak = 0;
    const past = current.past.join("/");
    const part = current.part.join("/");
    state.feedback = { ok: false, message: `Daneben. Richtig wäre: ${current.base[0]} - ${past} - ${part}` };
    trigger?.("miss", { lives: remaining });
    schedule(1400, () => {
      state.feedback = null;
      if (state.lives <= 0) {
        resetGame(state, trigger);
      } else {
        nextRound(state, trigger);
      }
    });
  }
};

const initialState = {
  mode: "mc",
  lives: 3,
  goals: 0,
  streak: 0,
  round: 1,
  current: null,
  inputs: blankInputs(),
  feedback: null,
  hintUsed: false,
  choices: [],
  verbs: VERBS
};

pfusch("verb-trainer", initialState, (state, trigger) => {
  const current = state.current;
  const inputs = state.inputs || blankInputs();

  const hearts = state.lives > 0 ? "❤️".repeat(state.lives) : "—";

  const updateInput = (slot, value) => {
    state.inputs = { ...inputs, [slot]: value };
  };

  const pickChoice = (slot, value) => {
    const next = { ...inputs, [slot]: value };
    state.inputs = next;
    if (next.base && next.past && next.part) {
      checkAnswer(state, trigger, next);
    }
  };

  const setMode = (mode) => {
    if (mode === state.mode) return;
    state.mode = mode;
    state.inputs = blankInputs();
    state.feedback = null;
    state.hintUsed = false;
    state.choices = mode === "mc" ? buildChoices(state.current, state.verbs) : [];
  };

  if (state.mode === "mc" && (!state.choices || state.choices.length === 0)) {
    state.choices = buildChoices(state.current, state.verbs);
  }

  const field = (slot, label, placeholder) =>
    html.div(
      { class: "trainer__field" },
      html.label(
        { class: "trainer__label" },
        html.span({ class: "trainer__label-text" }, label),
        html.input({
          class: "trainer__input",
          type: "text",
          name: slot,
          autocomplete: "off",
          value: inputs[slot] || "",
          placeholder,
          input: (event) => updateInput(slot, event.target.value),
          keydown: (event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              checkAnswer(state, trigger);
            }
          }
        })
      )
    );

  const tippenForm = html.form(
    {
      class: "trainer__form trainer__form--grid",
      novalidate: true,
      submit: (event) => {
        event.preventDefault();
        checkAnswer(state, trigger);
      }
    },
    field("base", "Infinitiv", "z. B. go"),
    field("past", "Simple Past", "z. B. went"),
    field("part", "Past Participle", "z. B. gone")
  );

  const mcSection = html.div(
    { class: "trainer__mc" },
    ...(state.choices || []).map((group) =>
      html.div(
        { class: "trainer__mc-group" },
        html.span({ class: "trainer__label-text" }, group.label),
        html.div(
          { class: "trainer__mc-options" },
          ...group.options.map((option) =>
            html.button(
              {
                type: "button",
                class: `trainer__chip${inputs[group.key] === option ? " trainer__chip--active" : ""}`,
                click: () => pickChoice(group.key, option)
              },
              option
            )
          )
        )
      )
    )
  );

  const feedback = state.feedback
    ? html.div(
        {
          class: `trainer__feedback${state.feedback.ok ? " trainer__feedback--ok" : " trainer__feedback--bad"}`,
          role: "status",
          "aria-live": "polite"
        },
        state.feedback.message
      )
    : null;

  return [
    script(function () {
      const { component, state: compState } = this;
      if (component._trainerReady) return;
      component._trainerReady = true;

      const verbsNode = component.querySelector('script[type="application/json"][data-verbs]');
      if (verbsNode) {
        try {
          const parsed = JSON.parse(verbsNode.textContent || "[]");
          if (Array.isArray(parsed) && parsed.length > 0) {
            compState.verbs = parsed;
          }
        } catch (error) {
          console.warn("Konnte Verb-Liste nicht lesen:", error);
        }
      }

      if (!Array.isArray(compState.verbs) || compState.verbs.length === 0) {
        compState.verbs = VERBS;
      }

      compState.mode = compState.mode || "mc";
      compState.lives = Number.isFinite(compState.lives) ? compState.lives : 3;
      compState.goals = Number.isFinite(compState.goals) ? compState.goals : 0;
      compState.streak = 0;
      compState.round = Number.isFinite(compState.round) && compState.round > 0 ? Math.floor(compState.round) : 1;
      compState.feedback = null;
      compState.hintUsed = false;
      compState.inputs = blankInputs();
      compState.current = randomVerb(compState.verbs, null);
      compState.choices = compState.mode === "mc" ? buildChoices(compState.current, compState.verbs) : [];

      compState.subscribe("mode", (mode) => {
        if (mode === "mc") {
          compState.choices = buildChoices(compState.current, compState.verbs);
        } else {
          compState.choices = [];
        }
      });

      compState.subscribe("current", (verb) => {
        if (verb && compState.mode === "mc") {
          compState.choices = buildChoices(verb, compState.verbs);
        }
      });

      component.addEventListener("disconnected", () => {
        clearFeedbackTimer();
      });
    }),
    html.main(
      { class: "trainer-shell" },
      html.header(
        { class: "trainer__top" },
        html.h1({ class: "trainer__title" }, "Fußball-Verbtrainer"),
        html.div(
          { class: "trainer__modes" },
          html.button(
            {
              type: "button",
              class: `trainer__mode${state.mode === "tippen" ? " trainer__mode--active" : ""}`,
              click: () => setMode("tippen")
            },
            "Tippen"
          ),
          html.button(
            {
              type: "button",
              class: `trainer__mode${state.mode === "mc" ? " trainer__mode--active" : ""}`,
              click: () => setMode("mc")
            },
            "Multiple Choice"
          ),
          html.button(
            {
              type: "button",
              class: "trainer__mode",
              click: () => resetGame(state, trigger)
            },
            "Neustart"
          )
        )
      ),
      html.section(
        { class: "trainer__pitch" },
        html.div(
          { class: "trainer__scoreboard" },
          html.div(
            { class: "trainer__stat" },
            html.span({ class: "trainer__stat-label" }, "Runde"),
            html.span({ class: "trainer__stat-value" }, String(state.round))
          ),
          html.div(
            { class: "trainer__stat" },
            html.span({ class: "trainer__stat-label" }, "Tore"),
            html.span({ class: "trainer__stat-value" }, String(state.goals))
          ),
          html.div(
            { class: "trainer__stat" },
            html.span({ class: "trainer__stat-label" }, "Leben"),
            html.span({ class: "trainer__stat-value" }, hearts)
          )
        ),
        html.section(
          { class: "trainer__prompt" },
          html.span({ class: "trainer__prompt-label" }, "Deutsch:"),
          html.span({ class: "trainer__prompt-word" }, current?.de || "..."),
          html.span({ class: "trainer__prompt-help" }, "Finde Basisform, Simple Past und Partizip II.")
        ),
        state.mode === "tippen" ? tippenForm : mcSection,
        html.div(
          { class: "trainer__actions" },
          html.button(
            {
              type: "button",
              class: "trainer__button trainer__button--primary",
              click: () => checkAnswer(state, trigger)
            },
            "Schießen"
          ),
          html.button(
            {
              type: "button",
              class: "trainer__button",
              click: () => applyHint(state)
            },
            "Tipp zeigen"
          ),
          html.button(
            {
              type: "button",
              class: "trainer__button",
              click: () => clearInputs(state)
            },
            "Eingaben löschen"
          )
        ),
        feedback,
        html.p(
          { class: "trainer__rules" },
          "Regeln: 3 Leben. Korrekte Antwort = Tor. Ohne Tipp gibt es Serien-Bonus. Alle Eingaben sind case-insensitive. Britische und amerikanische Varianten sind gültig."
        )
      ),
      html.footer(
        { class: "trainer__footer" },
        "Wortliste aus deinem Arbeitsblatt übertragen. Für be, read, show, learn, smell, spell, get/get up sind Varianten erlaubt."
      )
    )
  ];
});

console.assert(eqAny("Learnt", ["learnt", "learned"]), "eqAny should match case-insensitive variants");
console.assert(!eqAny("x", ["y"]), "eqAny should reject non-members");
