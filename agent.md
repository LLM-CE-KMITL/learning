# agent.md — Working notes for LLM Learning Hub

Guidance for any AI agent (or human) continuing work on this repository. Read this before editing.

## 1. What this repo is

**LLM Learning Hub** is a collection of **single-file, interactive HTML visualizations** that teach ML / DL / LLM concepts. It is a static site (GitHub Pages) with no build step and no backend.

- Site: `https://llm-ce-kmitl.github.io/learning/`
- Owner: Rathachai Chawuthai, SAIG Lab, KMITL CE. The user writes in **Thai**; reply in Thai unless asked otherwise. Page content (UI text, comments, docs) is **English**.
- Nothing calls a real API. Everything is simulated in the browser.

## 2. Layout

```
ml/          linear.html, mlp.html, activations.html
dl/          rnn.html, dqn.html
seq2seq/     rnn.html
token/       cbow.html (Word2Vec CBOW), bpe.html (BPE tokenizer), message.html (messages JSON -> chat-template prompt: system + 3 user/assistant exchanges, Back/Next stepper and slider (no autoplay), template switch Simple (made up) / ChatML / Llama 3 written from memory and flagged as 'check the model's chat_template', rough token estimates ~4 chars/token, shows the whole prompt re-sent each call; links to agent/dev). Section 3 is thinking (two questions about primes: <think> text before the answer, thinking tokens are billed as output, the old turn's thinking is shown struck-through and not re-sent; shortened toy thinking, estimates 4 chars/token, flagged to check chat_template/API docs). Section 4 shows one tool call (system lists the tool, assistant tool_calls JSON, tool-role result, final answer) rendered per template: ChatML in Hermes/Qwen style with <tools>/<tool_call>/<tool_response> tags shown as dashed 'tg' pills, Llama 3 simplified with ipython role and <|eom_id|>, all from memory and flagged to check chat_template; the template switches of sections 1, 3 and 4 are synced (setFM). Stage 3 images in assets/index/s3_1..4.jpg (message is s3_2)
transformer/ text-gen.html (next-word generation), qkv-101.html (Q/K/V explained by asking two friends for directions; scenario tabs: doctor vs foodie, hiker vs diver; key/value swap demo, matrix view), line-gen.html, pe-sinusoidal.html (positional embedding: integer vs binary vs sin/cos), pe-rope.html (rotary embedding)
train/        pretrain.html (next-token pretraining: examples, loss, live tiny LM, sliding window, LR schedule, compute), finetune.html (full vs adapter vs LoRA vs QLoRA), distillation.html (teacher/student idea, animated soft-label and hard-label training, hard vs soft curve-fit result), rlhf.html (preference pairs, reward model as X·w, animated RL loop, where it sits in a transformer)
math/        softmax.html (why softmax, temperature)
eval/        distance.html (cosine / dot / Euclidean on draggable vectors), bert.html (BERTScore P/R/F1, toy embeddings), rouge.html (ROUGE-1/2/3/L), perplexity.html (toy bigram LM perplexity)
hardware/    gpu.html (CPU→RAM→PCIe→VRAM→GPU cores flow), sm.html (inside one SM), slurm.html (job scheduler)
agent/       rag.html, tooluse.html, plan.html, react.html, dev.html
assets/      site.js, site.css, logo.svg, favicon.svg
images/      README screenshots
README.md    public index of all pages
```

Folder names have **no `-viz` suffix**. (Old names such as `ml-viz`, `word2vec-viz` were renamed; do not recreate them.)

## 3. Page conventions (every page must follow)

1. **One self-contained `.html` file**: inline `<style>` and `<script>`, vanilla JS, SVG/Canvas. No frameworks, no bundler, no CDN dependencies.
2. Required `<head>` pieces (paths are relative to the page's folder):
   ```html
   <html lang="en" data-theme="light">
   <link rel="icon" type="image/svg+xml" href="../assets/favicon.svg">
   <link rel="stylesheet" href="../assets/site.css">
   <script src="../assets/site.js"></script>
   ```
3. **Do not hand-write a header or footer.** `assets/site.js` injects the shared header (logo 52×28, "LLM Learning Hub / section / page", Home, GitHub) and footer. It cancels the page's body padding so both span edge to edge. Never add a second footer.
4. **Register every new page** in the `PAGES` map in `assets/site.js` (key = last two path segments without `.html`, value = `[section, page title]`) and add a line to `README.md` under the right section.
5. **Responsive**: use `minmax(0, 1fr)` grids and `min-width:0` on grid children to avoid overflow; collapse to one column under ~1000 px.

## 4. Visual design

Brand palette (light theme everywhere):

| Role | Value |
|---|---|
| Brand orange (accents, primary buttons, highlights) | `#E35205` |
| Page background | `#ffffff` |
| Panels / "smoke gray" | `#f5f5f5`, borders `#dcdcdc` |
| Text / dim text | `#111` / `#666` |
| Header | black `#000` with 3 px orange bottom border |
| Footer | gray `#666666`, white text, one centered line |

Other conventions: orange tint `#fdeee5` for hint boxes; mono font for numbers; blue `#1f5fbf` is used for the "final vector h" in the transformer page. Keep fonts, spacing and control styles consistent with existing pages. Reuse the existing patterns: left column = scenarios/examples, center = live diagram, right = **message stack** (see `agent/react.html`).

## 5. Page notes

- **`agent/react.html`**: 900×710 SVG. Nodes: ui → intent → memory → ReAct → MCP client → MCP server → tools, plus transient dashed lines to LLM/Embedding with animated packets. Intent labels: `in_scope | out_scope | llm_only | need_more_detail`. Memory clears on topic shift. A loop guard blocks repeated tool+args. 8 scenarios. The step controls sit at the top of the center column.
- **`agent/dev.html`**: AI-coding token accounting with toy sizes in k tokens (system 3, tools 8, agent.md slider, question 0.1, files html 1.5/css 1.5/js 2 by default, each adjustable by slider 0.5-8k). Three tasks (create 3 files, change one colour, change touching all 3), toggles for targeted edit vs whole-file rewrite, prompt cache (cached input counted at 0.1, output at 5, illustrative) and files already in chat; per-turn stacked context bars with Play, plus a side-by-side table. Section 1 also has collapsible example system prompt / agent.md (written for illustration, not a real tool's prompt) and collapsible blocks for the typical-tools table and an example tool definition (Edit) with the call the model writes back. Section 3 has a model dropdown (Haiku 5.5, Sonnet 5.5, Opus 5.5, Fable 5.2, Sonnet 4.6, Haiku 4.5) that converts tokens to USD with list prices from platform.claude.com/docs/en/about-claude/pricing read on 2026-12-17 (input, 5-min cache write, cache read, output); prices change, so re-check before editing. A THB per USD input (default 33, approximate and user-editable; no authoritative current rate was found) adds a baht figure in brackets after each total. Section 4 is a time-driven SVG animation (requestAnimationFrame, speed 1x/2x/4x) of one task chosen with buttons (5 tasks): source boxes (system prompt, tools, agent.md, question, chat so far, prompt cache) send token chips into an input bar (cached part shown with a green stripe and white boundary line), the LLM box writes an output bar, output chips fly to destination boxes (files, terminal, you) and tool results come back as input next turn; random check failures (rate 0-60%, seeded dice, Re-roll, gives up after 4) add retry turns; a money panel and a per-turn table show cost in USD or THB (switch) and what errors added versus a no-failure run. It reuses file sizes, edit style, cache, model and exchange rate from the earlier sections. Token counts are illustrative, not measured.
- **`agent/rag.html`**: 12 pre-embedded chunks, 5 questions, steps embed → search → top-k → augment → generate, with a pulsing query ripple.
- **`agent/graph-rag.html`**: loads viz.css/viz.js. Section 1: 6 made-up chunks, hand-written entities/edges (ND, ED) and 3 hand-set communities, Back/Next through extract -> graph -> communities -> summaries. Section 2: three questions (3 = 'Which company employs the co-author of Lena's paper?', a 3-hop chain from one start entity; the old no-entity question was removed and Global search is no longer demonstrated); plain RAG = cosine top-k on hand-set 3-number toy vectors (CV, QS[].v), labelled in the page as made-up, chosen so that question 2 ranks #1, #4, #3, #2 on request, graph local search = step 1 picks the top-n entities with hand-set similarity >= 0.5 (QS[].es, labelled as made up; matches the docs' 'semantically-related entities' / entity description embedding, which the docs do not detail), step 2 takes edges within h hops of one start entity or all routes of at most h hops between each pair of start entities; verdict = whether the chunks cover the needed set (QS[].need). Section 3: realistic example (12 made-up documents about a late shipment; the explaining documents never mention the shipment id). Plain RAG = real TF-IDF cosine computed in JS (no hand-set numbers); graph side = start entities by TF-IDF similarity to entity text, BFS within h hops, optional community report (hand-written, built 'before any question'), ranked by hop then similarity, same budget k as plain. Answers are assembled only from the facts present in the retrieved items (FT, CF, RPF). Question 2 deliberately shows plain RAG being enough or better. Global search was removed from the page (backup: /private/tmp/claude-501/graph-rag_before_real.html) and is only described in the section 4 table. Pipeline, local/global definitions, 'resource-intensive' and prompt-tuning advice come from microsoft.github.io/graphrag (read 2026-12-17); paper title/authors deliberately not stated (only the arXiv 2404.16130 link shown in the docs); no call counts/prices given because the pages read had none.
- **`agent/tooluse.html`**: sequence diagram (User / App / LLM / Tool) built step by step, message stack on the right. Stresses that the model only *asks* for a call; the app runs it. Scenarios include parallel calls and an error + retry.
- **`agent/plan.html`**: plan-and-execute. SVG nodes (User, Planner, Executor, Tools, Results store, LLM) with packets, a dependency graph of steps, a results store, and a message stack. Scenarios include a failure that triggers a re-plan. Do not add memory/intent here (explicitly excluded).
- **`token/bpe.html`**: Byte-Pair Encoding only (no embeddings). `▁` marks a space and is part of tokens. Panels: corpus, merges (with *target vocabulary size*), final vocabulary with ids, all tokens, corpus as colored token blocks, tokenizer for any text (unseen characters become `<unk>`). 13 presets including numbers.
- **`transformer/text-gen.html`** (next-word generation) — see section 6.

## 6. `transformer/text-gen.html` model (easy to break)

A tiny **hand-made** model, not a trained LLM. Be honest about that in the UI.

- 15 tokens placed by polar angle and nearly equal length (2.30–2.36): `a`(0°), adjectives (52–102°), nouns (130–160°), verbs (204–231°), `.`(288°). Going around the circle follows sentence order. **Do not show word-type names or colors** (the user removed them); tokens are neutral gray, the chosen token is orange.
- Pipeline: `x = e + p(i)` (position embedding: length 0.3, +15° per position) → previous-word attention (`exp(-3·distance)`) → context `c = Σ w·x` → **`h = W·c`** with `W` = 72° rotation → score = **`h · e` (dot product only)** → softmax with temperature.
- UI shows only **h** (blue) and the chosen token's vector (dashed dark line). `c` and `W` appear only in "Under the hood".
- "Next word" animation order: (1) position shift (originals fade, dark numbered circles appear), (2) thin dashed lines from earlier words pull h (opacity = attention, thin lines), (3) h moves **from its previous position** to the new one, (4) the chosen token's vector stretches, (5) the word is revealed.
- Tuning is fragile: changing angles, lengths, `KAPPA`, PE size, or W can produce ungrammatical text (`eats talks`, missing `a`). After any change, simulate many sampled sentences and check grammar. Large length differences make the dot product disagree with the smallest angle; keep lengths close.

## 7. Verification workflow

No test suite. Verify by running pages:

1. **Syntax check** the inline script:
   ```bash
   python3 - <<'EOF'
   s=open('path/page.html').read()
   open('/tmp/chk.js','w').write(s[s.index('<script>')+8:s.rindex('</script>')])
   EOF
   node --check /tmp/chk.js
   ```
   (Pages with `<script src=...>` in the head: slice the last inline `<script>` block.)
2. **Drive the page** with Playwright for Python (`python3 -I`, `chromium.launch(channel="chrome")`) over `file://` URLs: click through every scenario/preset, collect `pageerror` events, take screenshots, and read them.
3. A local HTTP server (`python3 -m http.server`) may be denied by the harness; `file://` works for everything here.
4. `timeout` does not exist on macOS; do not use it. Do not run commands that wait on stdin.
5. For layout bugs, screenshot at ~1300 px wide and check for overflow.

## 8. Working agreements

- **Deliver into the main directory**: `/Users/rathachai/Desktop/RC Projects/llm-learning`. Edit in the worktree, then **copy with `cp`** (a hook blocks Write/Edit directly into the main path). Verify with `cmp` when it matters.
- **Do not commit or push** unless the user asks.
- Keep the change scoped to what was asked; keep other pages untouched. Updating `site.js` / `README.md` for a new or renamed page is part of the task.
- Prefer small, verifiable edits with Python string replacement, and re-run the syntax check after each. macOS `sed -i` needs a backup-suffix argument; use Python instead.
- Be honest in summaries: say what was tested and what was not (for example, animation timing cannot be judged from still screenshots).
- No real network/API calls from any page. No external assets.

## 9. Ideas the user has not asked for yet (do not do unprompted)

- Move the removed matrix-heavy "Signal Lab" text-gen view into its own page (it exists in git history).
- Add more agent pages (for example multi-agent, reflection).
- Make bars and ranking tables sortable.

index.html (repo root): home page / learning path. 9 stages (Foundations, Sequences, Words and tokens, The transformer, Training language models, Evaluating, Agents, Hardware, Advanced; stage 9 images are assets/index/s9_1..5.jpg), data in a JS array `ST` inside the file; links open in a new tab. Each stage has an auto-rotating carousel (advances every 4.5 s, pauses only when offscreen or the tab is hidden, arrows and dots; images are not links). Images are assets/index/s<stage>_<n>.jpg, listed with title and caption in the `imgs` array of each stage in `ST`; they are static screenshots (about 900 px wide) of the pages, retake them if a page changes a lot. When adding a page, add it to `ST` as well as PAGES in assets/site.js.

advanced/ kv-cache.html (KV cache and GQA/MQA: no-cache vs cache step grids, one-step detail with toy 2-D vectors, cache-size calculator with stand-in 7B/13B/70B models, GQA diagram). quantization.html (symmetric rounding grid with level lines, click-a-weight bit inspector for FP16/INT8/INT4, draggable 2-D word-flip demo with a 2x2 layer plus flip-rate-per-bit bars, weight memory calculator; outlier/per-group content and the 16-column table were deliberately removed). moe.html (router box shows toy W (8x4) times token vector x = 8 scores, softmax top-k, a 6-step Play animation, toy expert outputs mixed with shares; plus a Qwen3.5-35B-A3B example whose numbers come from its Hugging Face card: 35B total/3B active, 40 layers, hidden 2048, 256 experts, 8 routed + 1 shared, expert dim 512, layout 10x(3 DeltaNet+MoE, 1 Gated Attention+MoE); the 256-expert picks are random, labelled as illustration). vit.html (32x32 toy image cut into patches, patch -> token with toy random W and position, patch->token (with a pixel-by-pixel flatten animation) and the animated 'patches fly into the input token row' share one section (CLS + positions, ellipsis when >16 tokens; one patch-size selector for the whole page), toy colour-similarity attention overlay, N^2 cost bars for 224px images; the last section is the vision-language demo (16 image tokens then question word tokens in one row, toy keyword-colour word-to-patch attention, fixed example answers); ViT-Base/16 numbers from the original paper). Shared helpers: advanced/ pages load ../assets/viz.css (common card/slider/legend styles) and ../assets/viz.js ($, f, sn/sg, rng, gauss); keep page-specific CSS/JS in the page and do not hand-copy these again. decision.html (generate-vs-choose animation, toy 4-number pointer head: option vectors dot h then softmax with a threshold slider and escalate/auto-route verdict, facts about Strands Decider taken from its blog post; license deliberately not stated because the blog does not give it). prompt-cache.html (section 1: two toy K/V row tables, Back/Next, shared-start slider S; a row's values come from a hash of all tokens up to it, so a change spoils later rows; section 2: preset edits + click-a-token, and a tools/system/messages layer table taken from the Anthropic docs invalidation table; section 3: cost bars for no cache / 5-min / 1-hour with n, gap, read multiplier and base price inputs, plus a timeline; section 4: limits table. Multipliers 1.25x/2x/0.1x (0.05x Opus 5.5 and Sonnet 5.5, 0.025x Fable 5.x), min lengths, 4 breakpoints and 20-position lookback were read from the docs on 2026-12-17 but the page fetch was truncated; the workspace-sharing rule is from a summary only, and 'a 1-hour entry is refreshed by a hit' is assumed, not confirmed; the page says so). (stage 9 on index.html, 6 pages).
