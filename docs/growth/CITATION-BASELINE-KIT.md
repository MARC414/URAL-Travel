# Citation Baseline Kit — what to paste into ChatGPT, Perplexity and Gemini

**Lifecycle: CURRENT WORKING INSTRUMENT — created 18 December 2026.**
This is a measurement tool, not a strategy document. It exists because URAL has never recorded whether an
AI engine cites it for the questions its pages answer. Until that baseline exists, every claim about "AI
traffic" is a guess.

**Authority.** Subordinate to [`12-AI-ANSWER-LAYER-METHOD.md`](12-AI-ANSWER-LAYER-METHOD.md) §6. Read that
first for why the panel is built this way. This file is the copy-paste layer.

**Time to run:** about 45–60 minutes for one engine, three hours for all three. Run it once now, then monthly.

---

## 0. What this measures, and what it cannot

| It measures | It cannot measure |
|---|---|
| Whether an engine retrieves and cites URAL for a real question | Why it did or did not |
| Which competitor domains appear in the source panel | Market-wide AI traffic |
| Whether the answer's facts are correct | Revenue or conversions |
| Change over time, if the same prompts are re-run | A stable ranking, because answers vary run to run |

A citation is not a recommendation. An engine can cite a page as a source and still recommend a competitor.
Record both separately.

---

## 1. Before you start

1. **Use a fresh chat for every prompt.** Old context changes the answer.
2. **Turn web search on.**
   - ChatGPT: use the search/web button, or type `Search the web before answering.`
   - Perplexity: search mode is the default. Do not use "Writing" or "Spaces".
   - Gemini: use the model with Google Search grounding. If it cannot browse, record "no browsing" and stop.
3. **Turn memory off** if the account has it. A remembered brand changes the answer.
4. **Do not paste the URAL URL into the prompt.** The question must be asked the way a reader asks it. If you
   mention URAL, you measure politeness, not retrieval.
5. **Do not ask "is URAL good" or "what is URAL".** Those are brand prompts. They belong in a different panel.
6. **Run each prompt 3 times, 5 if you can.** AI answers are non-deterministic. One run is an anecdote.
   Record `3/5`, never "we are cited".
7. **Record the date and the engine.** A baseline without a date cannot be compared to anything.
8. **Screenshot the source panel** where the engine shows one. The panel is the actual target list.

**Language.** Run the English prompts in English. If you want the Bengali surface measured, run prompts 1 and
2 again in Bengali, in a separate chat, and label them `BN`.

---

## 2. The ten prompts

Copy each one exactly. They are written in the reader's voice, not in SEO language.

### Prompt 1 — the visa-free count
```text
How many countries can a Bangladeshi passport visit without a visa in 2026?
```

### Prompt 2 — the usable-from-Dhaka question
```text
Can I fly from Dhaka to Nepal or the Maldives without arranging a visa first? What will the airline check at check-in?
```

### Prompt 3 — Malaysia eVisa failure
```text
Malaysia eVisa for a Bangladeshi citizen: what bank statement and documents do I need, and why do applications get rejected?
```

### Prompt 4 — Thailand e-Visa evidence
```text
Thailand tourist e-visa from Bangladesh: how much bank balance do I need, and can I use a business account?
```

### Prompt 5 — dual currency, endorse vs load
```text
In Bangladesh, what is the difference between endorsing dollars and loading dollars on a dual-currency card? Can a student get one?
```

### Prompt 6 — Pakistan visa, UK passport
```text
Pakistan visa for a UK passport holder: what happens if my visa expires during my trip, and can my wife and children apply with me?
```

### Prompt 7 — the real cost of Umrah from the UK
```text
What does Umrah from the UK really cost in 2026, including food and transport for 11 days?
```

### Prompt 8 — the £35 waiver
```text
Is the £35 Saudi visa waiver real for UK passport holders doing Umrah, and how is it different from the eVisa?
```

### Prompt 9 — which visa platform
```text
Which visa platform should I use for Umrah from the UK?
```

### Prompt 10 — the transit trap
```text
Do I need a transit visa to reach visa-free countries from Bangladesh?
```

**Why these ten.** Each one is a decision a reader is actually stuck on, each one maps to a URL URAL already
owns or is about to upgrade, and each one has at least two competing published answers. A prompt nobody asks
would produce a citation nobody sees.

---

## 3. Per-engine instructions

### 3.1 ChatGPT

1. New chat. Search on. Memory off.
2. Paste the prompt.
3. After the answer, paste this follow-up **in the same chat**:

```text
List every source you used, with its full URL and the date it was published or last updated. If you did not browse the web, say so explicitly.
```

4. Record the answer and the source list. If ChatGPT gives no URLs, record `no sources shown` and treat the
   answer as a model-memory answer, not a retrieval result.
5. Open the top three URLs. Note the domain and the claim each one makes.

### 3.2 Perplexity

1. New thread. Default search mode.
2. Paste the prompt.
3. Open the **Sources** panel. Record every domain, in order.
4. Click the top three. For each, note:
   - the domain,
   - the headline,
   - the number or rule it asserts,
   - the date it shows.
5. Ask the follow-up:

```text
Which of your sources is the most authoritative for this specific question, and why?
```

Perplexity's source panel is the closest thing to a direct view of the retrieval set. It is the most useful
of the three engines for this exercise.

### 3.3 Gemini and Google AI Overviews

1. Gemini: new chat, Google Search grounding on. Paste the prompt. Ask for the sources.
2. Google: search the prompt in a normal Google window. Record:
   - whether an AI Overview appears,
   - the links inside it,
   - whether URAL appears anywhere on page one.
3. If an AI Overview appears, screenshot it. The overview is the answer most readers will see.

---

## 4. Recording sheet

Copy this into a spreadsheet. One row per run. Do not collapse runs into one row.

### 4.1 Answer and citation log

| Date | Engine | Prompt # | Language | Run | URAL cited? | URAL URL cited | Top competitor domains (up to 3) | Answer accurate? | What it got wrong | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-18 | ChatGPT | 1 | EN | 1 |  |  |  |  |  |  |
| 2026-12-18 | ChatGPT | 1 | EN | 2 |  |  |  |  |  |  |
| 2026-12-18 | Perplexity | 1 | EN | 1 |  |  |  |  |  |  |

`Answer accurate?` = `Y` / `N` / `Partly`. Judge it against the responsible authority, not against URAL.
If the engine says "35 destinations" and the official position is different, that is `N` even if the number
matches a popular blog.

### 4.2 Source-panel log

| Date | Engine | Prompt # | Source 1 | Source 2 | Source 3 | Source 4 | Source 5 | URAL present? |
|---|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |  |  |

### 4.3 Summary per prompt

| Prompt # | URAL citation rate (runs) | Most-cited domain | Answer accuracy | The page that should fix this |
|---|---|---|---|---|
| 1 | 0/3 |  |  | `/visa-free-countries` |
| 2 | 0/3 |  |  | `/visa-free-countries` |
| 3 | 0/3 |  |  | Malaysia eVisa guide |
| 4 | 0/3 |  |  | Thailand e-Visa guide |
| 5 | 0/3 |  |  | Dual-currency guide |
| 6 | 0/3 |  |  | Pakistan eVisa guide |
| 7 | 0/3 |  |  | UK Umrah cost page |
| 8 | 0/3 |  |  | UK Umrah visa page |
| 9 | 0/3 |  |  | UK Umrah visa page |
| 10 | 0/3 |  |  | `/visa-free-countries` |

---

## 5. How to read the result

Use these rules in order. Do not skip to "get more citations".

1. **Wrong answer, URAL cited.** The page is being read but is not saying the answer plainly. Fix the page
   first. A citation of a vague page is worse than no citation, because it spreads the vagueness.
2. **Wrong answer, URAL not cited.** This is the highest-priority page to fix. The engine is filling a gap
   URAL should own. Write the missing answer block, then re-run the prompt in 30 days.
3. **Right answer, competitor cited.** Open the competitor. Record its claim, its date and its source. That
   is the page to beat on evidence, not to copy on wording.
4. **Right answer, URAL cited.** Record the exact URL and the passage the engine used. That passage is the
   template for the other pages.
5. **No browsing, no sources.** Record it and move on. A model-memory answer is not a retrieval measurement.

**The number that matters most is accuracy, not citation share.** If an engine tells a reader the wrong bank
balance or the wrong visa route, the page that should have stated it plainly is failing. Fix that before
chasing a link.

---

## 6. What to send back

Send either:

- the filled spreadsheet (CSV or a screenshot), or
- one message per prompt with: engine, answer, source URLs, and whether the answer looked right.

If you send screenshots, include the source panel and the date. A screenshot of the answer alone cannot be
scored.

---

## 7. Warnings

- **Never paste the URAL URL into the prompt.** It converts a retrieval test into a brand test.
- **Never ask the engine to compare URAL to a competitor.** That is a different panel and it contaminates
  this one.
- **Never record a single run as a result.** Use `n/3` or `n/5`.
- **Never copy a competitor's number into copy because an engine repeated it.** The engine is repeating a
  claim, not verifying it.
- **Do not run this on a logged-in account with a long memory of URAL.** Use a clean profile or incognito
  where the engine still allows search.
- **Re-run the same prompts, not new ones.** Changing the prompt changes the measurement.

---

## 8. What happens after the baseline

The baseline feeds the upgrade plan in
[`13-CONTENT-UPGRADE-PLAN-REDDIT-AUTHORITY.md`](13-CONTENT-UPGRADE-PLAN-REDDIT-AUTHORITY.md):

- A prompt where URAL is absent and the answer is wrong becomes a Wave 1 page.
- A prompt where a competitor is cited becomes a reconciliation target: same question, dated sources, a table.
- A prompt where URAL is already cited becomes a template: keep the passage, upgrade the rest of the page.

The panel is re-run monthly. The comparison is the citation rate and the accuracy rate, not a single answer.
