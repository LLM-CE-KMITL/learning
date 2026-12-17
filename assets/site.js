/* Injects the same header and footer into every page. Edit here to change all pages. */
(function(){
  var HUB='https://llm-ce-kmitl.github.io/learning/';
  var PAGES={
    'ml/linear':['Machine Learning','Linear Regression'],
    'ml/mlp':['Machine Learning','Multilayer Perceptron'],
    'ml/activations':['Machine Learning','Activation Functions'],
    'agent/rag':['Agents','RAG'],
    'agent/graph-rag':['Agents','Graph RAG'],
    'agent/react':['Agents','ReAct Agent'],
    'agent/tooluse':['Agents','Tool Use'],
    'agent/plan':['Agents','Planning Agent'],
    'agent/dev':['Agents','AI Coding Tokens'],
    'dl/rnn':['Deep Learning','RNN'],
    'seq2seq/rnn':['Deep Learning','Seq2Seq'],
    'seq2seq/mtrans':['Deep Learning','Seq2Seq Translation'],
    'seq2seq/mtrans-attn':['Deep Learning','Seq2Seq Attention'],
    'dl/dqn':['Deep Learning','DQN'],
    'token/cbow':['Language Models','Word2Vec (CBOW)'],
    'token/bpe':['Language Models','BPE Tokenizer'],
    'token/message':['Language Models','Messages to Prompt'],
    'transformer/text-gen':['Language Models','Transformer (Text)'],
    'transformer/line-gen':['Language Models','Transformer (Line)'],
    'transformer/qkv-101':['Language Models','Q·K·V 101'],
    'transformer/qkv':['Language Models','Self-Attention (Q·K·V)'],
    'math/softmax':['Math','Why Softmax'],
    'eval/distance':['Evaluation','Vector Distance'],
    'eval/bert':['Evaluation','BERTScore'],
    'eval/rouge':['Evaluation','ROUGE'],
    'eval/perplexity':['Evaluation','Perplexity'],
    'hardware/gpu':['Hardware','GPU Inference Flow'],
    'hardware/sm':['Hardware','GPU Core (SM)'],
    'hardware/slurm':['Hardware','Slurm Scheduler'],
    'transformer/pe-sinusoidal':['Language Models','Positional Embedding'],
    'transformer/pe-rope':['Language Models','RoPE'],
    'transformer/qkv-layer':['Language Models','Transformer (Q·K·V · 2 layers)'],
    'train/pretrain':['Language Models','Pretraining'],
    'train/finetune':['Language Models','Fine-tuning'],
    'train/distillation':['Language Models','Distillation'],
    'train/rlhf':['Language Models','RLHF'],
    'advanced/kv-cache':['Advanced','KV Cache & GQA'],
    'advanced/quantization':['Advanced','Quantization'],
    'advanced/moe':['Advanced','Mixture of Experts'],
    'advanced/vit':['Advanced','Vision Transformer (ViT)'],
    'advanced/decision':['Advanced','Decision Model'],
    'advanced/prompt-cache':['Advanced','Prompt Caching']
  };
  var m=location.pathname.match(/([^\/]+\/[^\/]+?)(?:\.html)?$/);
  var info=(m&&PAGES[m[1]])||['',document.title];
  var base=(document.currentScript&&document.currentScript.src||'').replace(/site\.js.*$/,'');
  var logo=base+'logo.svg';

  function el(html){var d=document.createElement('div');d.innerHTML=html.trim();return d.firstChild;}
  var header=el(
    '<header class="site-header">'+
      '<a class="sh-logo" href="'+HUB+'"><img src="'+logo+'" alt="Rathachai logo"></a>'+
      '<div class="sh-title"><a class="sh-hub" href="'+HUB+'">LLM Learning Hub</a>'+
        (info[0]?'<span class="sh-sep">/</span><span class="sh-section">'+info[0]+'</span>':'')+
        '<span class="sh-sep">/</span><span class="sh-page">'+info[1]+'</span></div>'+
      '<nav class="sh-nav"><a href="'+HUB+'">Home</a>'+
        '<a href="https://github.com/LLM-CE-KMITL/learning">GitHub</a></nav>'+
    '</header>');
  var footer=el(
    '<footer class="site-footer">'+
      '<a href="https://rathachai.creatier.pro/">Rathachai Chawuthai</a>'+
      '<span class="sf-sep">&middot;</span>'+
      '<a href="https://github.com/SAIG-KMITL">SAIG Lab</a>'+
      '<span class="sf-sep">&middot;</span>'+
      '<a href="https://www.ce.kmitl.ac.th/">KMITL CE</a>'+
      '<span class="sf-sep">&middot;</span>'+
      '<span>Powered by Claude</span>'+
    '</footer>');

  function mount(){
    var b=document.body, cs=getComputedStyle(b);
    var pt=parseFloat(cs.paddingTop)||0, pr=parseFloat(cs.paddingRight)||0,
        pb=parseFloat(cs.paddingBottom)||0, pl=parseFloat(cs.paddingLeft)||0;
    // cancel the page's own body padding so header/footer span edge to edge identically
    header.style.margin='-'+pt+'px -'+pr+'px 20px -'+pl+'px';
    footer.style.margin='40px -'+pr+'px -'+pb+'px -'+pl+'px';
    b.insertBefore(header,b.firstChild);
    b.appendChild(footer);
  }
  if(document.body) mount(); else document.addEventListener('DOMContentLoaded',mount);
})();
