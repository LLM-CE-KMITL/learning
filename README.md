# LLM Learning Hub

### Interactive Visualizations for Machine Learning, Deep Learning & Language Models

[![AI Whisperer](https://img.shields.io/badge/AI%20Whisperer-Rathachai-cc0000?logo=deepl)](https://rathachai.creatier.pro/)
[![Made by SAIG Lab](https://img.shields.io/badge/Lab-SAIG-blue?logo=devbox)](https://github.com/SAIG-KMITL)
[![KMITL](https://img.shields.io/badge/KMITL-Computer%20Engineering-orange?logo=ce)](https://www.ce.kmitl.ac.th/)
[![GitHub Pages](https://img.shields.io/badge/Web-Live%20Demo-blueviolet?logo=googleplay)](https://llm-ce-kmitl.github.io/learning/)
[![GitHub Pages](https://img.shields.io/badge/gh-Code-2ea44f?logo=github)](https://github.com/LLM-CE-KMITL/learning)

*Turning complex AI architectures into real-time, interactive, click-and-play experiences.*

---

## Start here

[**Learning Path**](https://llm-ce-kmitl.github.io/learning/) (`index.html`) — the home page: 9 stages from foundations to hardware and advanced topics, each with an auto-rotating screenshot carousel of its key pages and an ordered list of pages that open in a new tab.

---

## About

Welcome to the **LLM Learning Hub** — an interactive educational initiative designed to make machine learning, deep learning, and language models **visual and intuitive**.

Developed by the **SAIG Lab** at **King Mongkut's Institute of Technology Ladkrabang (KMITL)**, these visualizers break down complex AI architectures into real-time, interactive demonstrations — so you can *see* what's happening under the hood, not just read about it.

![Predict Screenshot](images/dl-predict.gif)


---

## Machine Learning

- [**Linear Regression**](https://llm-ce-kmitl.github.io/learning/ml/linear.html) — Watch a model fit a line to data in real time
- [**Multilayer Perceptron**](https://llm-ce-kmitl.github.io/learning/ml/mlp.html) — Explore how neurons and layers combine to learn
- [**Activation Functions**](https://llm-ce-kmitl.github.io/learning/ml/activations.html) — Visualize ReLU, Sigmoid, Tanh and more

## Deep Learning

- [**RNN**](https://llm-ce-kmitl.github.io/learning/dl/rnn.html) — See how recurrent networks process sequences
- [**Seq2Seq**](https://llm-ce-kmitl.github.io/learning/seq2seq/rnn.html) — Explore encoder-decoder sequence modeling
- [**Seq2Seq Translation**](https://llm-ce-kmitl.github.io/learning/seq2seq/mtrans.html) — RNN encoder passing hidden states for English→Japanese translation, with unequal input lengths and padding
- [**Seq2Seq Attention**](https://llm-ce-kmitl.github.io/learning/seq2seq/mtrans-attn.html) — Same translation model with attention: each decoder step weights all encoder hidden states
- [**DQN**](https://llm-ce-kmitl.github.io/learning/dl/dqn.html) — Demonstrate deep reinforcement learning through a game


## Language Models

- [**Word2Vec (CBOW)**](https://llm-ce-kmitl.github.io/learning/token/cbow.html) — Understand how words become vectors
- [**BPE Tokenizer**](https://llm-ce-kmitl.github.io/learning/token/bpe.html) — Learn subword merges step by step and tokenize any word
- [**Messages to Prompt**](https://llm-ce-kmitl.github.io/learning/token/message.html) — step through a 3-question chat: the JSON messages (system / user / assistant) become one prompt with special tokens (Simple, ChatML, Llama 3 templates), the repeated prompt grows each call, a thinking example shows reasoning tokens as output that is not re-sent, and a tool call example shows the tool_calls JSON, the tool-role result and how both become prompt text
- [**Transformer (Text)**](https://llm-ce-kmitl.github.io/learning/transformer/text-gen.html) — Step through text generation, token by token
- [**Transformer (Line)**](https://llm-ce-kmitl.github.io/learning/transformer/line-gen.html) — Visualize transformer attention on sequences
- [**Q·K·V 101**](https://llm-ce-kmitl.github.io/learning/transformer/qkv-101.html) — Q, K and V explained by asking two friends for directions (a doctor and a foodie, or a hiker and a diver): your need is the query, their expertise the keys, the places they point to the values, and the blended arrow lands in between; two switchable stories (food and a mountain-vs-sea trip), the Q vector shown live, a key/value swap demo, and the matrix view
- [**Self-Attention (Q·K·V)**](https://llm-ce-kmitl.github.io/learning/transformer/qkv.html) — one attention head, one layer: Q/K/V, scores, softmax and output with editable cells, add/remove tokens and step-by-step arithmetic
- [**Positional Embedding**](https://llm-ce-kmitl.github.io/learning/transformer/pe-sinusoidal.html) — why attention needs position, why integers and binary bits fail, and why sine/cosine (clock hands, rotation by offset)
- [**RoPE**](https://llm-ce-kmitl.github.io/learning/transformer/pe-rope.html) — rotary position embedding: rotate Q and K by position so the attention score depends only on the gap between tokens
- [**Transformer (Q·K·V · 2 layers)**](https://llm-ce-kmitl.github.io/learning/transformer/qkv-layer.html) — 2-layer, 2-head transformer with editable vectors and matrices, causal mask and feed-forward
- [**Pretraining**](https://llm-ce-kmitl.github.io/learning/train/pretrain.html) — next-token prediction, cross-entropy loss, a tiny model you train live, the training loop and the cost of real runs
- [**Fine-tuning**](https://llm-ce-kmitl.github.io/learning/train/finetune.html) — full fine-tuning vs Adapter vs LoRA vs QLoRA: what is trained, trainable params and memory, a low-rank toy, 4-bit quantization
- [**Distillation**](https://llm-ce-kmitl.github.io/learning/train/distillation.html) — teacher and student, animated soft-label and hard-label training (data forward, loss, backpropagation), and a curve-fitting comparison of what hard vs soft labels produce
- [**RLHF**](https://llm-ce-kmitl.github.io/learning/train/rlhf.html) — learning from human preferences: comparison data you can edit, a reward model shown as a matrix multiply (X·w) you can train, and an animated RL loop that tunes a policy to earn higher reward, plus where RLHF sits in a transformer (which weights train, and the scalar reward head)

## Advanced

- [**KV Cache & GQA**](https://llm-ce-kmitl.github.io/learning/advanced/kv-cache.html) — why generation recomputes K/V without a cache (side-by-side step grids), what one cached step reuses, a cache-size calculator (model, context, batch, FP16/FP8), and how GQA/MQA shrink it
- [**Prompt Caching**](https://llm-ce-kmitl.github.io/learning/advanced/prompt-cache.html) — reuse K and V of an unchanged prompt start: send-twice row tables (cache hit vs computed, toy K/V that depend on all earlier tokens), edit a token to see what breaks the cache, tools/system/messages layers, and a cost + lifetime calculator (5-minute vs 1-hour cache, read multipliers) with a timeline
- [**Quantization**](https://llm-ce-kmitl.github.io/learning/advanced/quantization.html) — round weights onto a 2-8 bit grid (dashed lines show the allowed values), click any weight to see its 16/8/4-bit patterns, drag a 2-D output to see when the nearest word flips, and weight memory for FP16/INT8/INT4
- [**Mixture of Experts**](https://llm-ce-kmitl.github.io/learning/advanced/moe.html) — the router as a matrix (scores = W·x), a 6-step Play animation (router scores, top-k, experts compute, mix, pass to the next block), and a real example: Qwen3.5-35B-A3B (256 experts, 8 routed + 1 shared, 40 layers)
- [**Vision Transformer (ViT)**](https://llm-ce-kmitl.github.io/learning/advanced/vit.html) — cut a toy image into 16/8/4 px patches, watch a patch's pixels flatten one by one and turn into a token, watch the patch tokens (+ [CLS] and positions) line up as the transformer's input, see patches attend to each other, why patch size drives cost (N² attention), and how a question joins the image tokens in a vision-language model
- [**Decision Model**](https://llm-ce-kmitl.github.io/learning/advanced/decision.html) — choose instead of write: generate vs choose (11 passes vs 1), the pointer head as dot product + softmax with a threshold slider, and the open Strands Decider as a real example

## Agents

- [**RAG**](https://llm-ce-kmitl.github.io/learning/agent/rag.html) — Follow retrieval-augmented generation: embed, search, top-k, augment, generate
- [**Graph RAG**](https://llm-ce-kmitl.github.io/learning/agent/graph-rag.html) — build an entity/relationship graph from 6 toy chunks (extract, graph, communities, summaries), compare plain top-k vector search with graph local search (start entities by similarity, hops), and a realistic late-shipment case (12 documents, live TF-IDF vs graph walk with community report, same budget); follows Microsoft's GraphRAG docs
- [**Tool Use**](https://llm-ce-kmitl.github.io/learning/agent/tooluse.html) — See how an LLM asks for a tool call as JSON, your app runs it, and the result returns to the model
- [**Planning Agent**](https://llm-ce-kmitl.github.io/learning/agent/plan.html) — Watch a planner write a step plan, an executor run it in parallel, and the planner re-plan on failure
- [**ReAct Agent**](https://llm-ce-kmitl.github.io/learning/agent/react.html) — Watch an agent with intent, memory, loop guard and MCP tools think and act step by step
- [**AI Coding Tokens**](https://llm-ce-kmitl.github.io/learning/agent/dev.html) — where the input and output tokens go when a coding agent creates 3 files, changes one colour, or edits all three: fixed base re-sent every turn, tool results, prompt cache, targeted edit vs whole-file rewrite, a model dropdown that turns the tokens into USD/THB, and an animation of one task where tokens fly from the system prompt, tools, agent.md, cache and files into the input, output tokens fly back to update files, and random check failures show what retries add to the bill in USD or THB

## Math

- [**Why Softmax**](https://llm-ce-kmitl.github.io/learning/math/softmax.html) — Step by step: why dividing by the sum, abs, square or ReLU fail (negative values, flipped signs), why e^x works, and how temperature reshapes the probabilities

## Evaluation

- [**Vector Distance**](https://llm-ce-kmitl.github.io/learning/eval/distance.html) — Drag a reference and two candidate vectors across 4 quadrants and compare cosine, dot product and Euclidean distance; normalize to unit length
- [**BERTScore**](https://llm-ce-kmitl.github.io/learning/eval/bert.html) — Split reference and candidates into words, embed them (toy lexicon, no real model), match each word to its most similar word, and average into Precision, Recall and F1
- [**ROUGE**](https://llm-ce-kmitl.github.io/learning/eval/rouge.html) — Score a candidate against a reference by n-gram overlap (ROUGE-1, -2, -3) and by longest common subsequence (ROUGE-L), with your own text split at spaces
- [**Perplexity**](https://llm-ce-kmitl.github.io/learning/eval/perplexity.html) — See how surprised a tiny bigram language model is by each word of a text, average the surprise and turn it into perplexity (lower = better)

## Hardware

- [**GPU Inference Flow**](https://llm-ce-kmitl.github.io/learning/hardware/gpu.html) — CPU loads weights from RAM into VRAM and launches GPU kernels; simulate small, large, MoE and several models in parallel on 1–8 GPUs
- [**GPU Core (SM)**](https://llm-ce-kmitl.github.io/learning/hardware/sm.html) — How a kernel is cut into tiles for SMs, the life of one tile with VRAM, L2, shared memory, registers and tensor cores, and how warps hide memory latency
- [**Slurm Scheduler**](https://llm-ce-kmitl.github.io/learning/hardware/slurm.html) — Submit GPU jobs of different sizes (by hand or automatically) and watch queueing, priority and backfill on a cluster

---

## Credits

- **AI Whisperer** — [Rathachai Chawuthai](https://rathachai.creatier.pro/) — [SAIG Lab](https://github.com/SAIG-KMITL), Computer Engineering, KMITL
- **Main Contributor** — Claude

---

This project is actively evolving — new visualizers are added regularly, so star and watch this repo to stay updated.
