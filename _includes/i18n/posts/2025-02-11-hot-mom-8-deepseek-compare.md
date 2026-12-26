## Hot Mom's Ambition 8 — Comparing DeepSeek-r1 and DeepSeek-v3 in Use


Earlier, when we were comparing and analyzing the capabilities of the various large models used in the Ollama framework, we briefly used the Deepseek-r1 model.

Considering that the v3 version seems more powerful, let's do a comparison.

Most illustrations in this article were generated for free with the WeChat mini program PhotoTalk.
![](/img/小程序码.png)

AIGC technical discussion group
![](/img/RA群永久二维码.png)
Summary first:

1.  r1 performs better than v3 on some content.
2.  On code capability and accuracy, v3 is still much better, and of very high quality.

![Hot Mom's Ambition 8 -- Comparing DeepSeek-r1 and DeepSeek-v3 in Use](https://www.shxcj.com/wp-content/uploads/2025/02/bbce154a-4f8a-4c39-af1a-15d3ca92a9c6.jpg)

### **Deepseek official open-source address:**

DeepSeek-r1 Github address: [https://github.com/deepseek-ai/DeepSeek-R1?tab=readme-ov-file](https://github.com/deepseek-ai/DeepSeek-R1?tab=readme-ov-file)

DeepSeek-v3 Github address: https://github.com/deepseek-ai/DeepSeek-V3

Personal tech blog: [fuqifacai.github.io](https://link.juejin.cn/?target=https%3A%2F%2Ffuqifacai.github.io)

More technical information downloads: [2img.ai](https://link.juejin.cn/?target=https%3A%2F%2F2img.ai)

Related illustrations were generated for free with the WeChat mini program PhotoTalk

![Hot Mom's Ambition 8 -- Comparing DeepSeek-r1 and DeepSeek-v3 in Use](https://www.shxcj.com/wp-content/uploads/2025/02/2dc7b058-b526-47bd-ad3a-59d6f8160f65.jpg)

### **The situation of each Deepseek model is as follows**

<table class="has-fixed-layout"><tbody><tr><td><strong>Model size</strong></td><td><strong>Minimum </strong><strong>GPU</strong><strong> VRAM</strong></td><td><strong>Recommended </strong><strong>GPU</strong><strong> model</strong></td><td><strong>Pure </strong><strong>CPU</strong><strong> memory</strong><strong> requirement</strong></td><td><strong>Use cases</strong></td></tr><tr><td>1.5B</td><td>4GB</td><td>RTX 3050</td><td>8GB</td><td>Personal learning</td></tr><tr><td>7B, 8B</td><td>16GB</td><td>RTX 4090</td><td>32GB</td><td>Small projects</td></tr><tr><td>14B</td><td>24GB</td><td>A5000 x2</td><td>64GB</td><td>Professional applications</td></tr><tr><td>32B</td><td>48GB</td><td>A100 40GB x2</td><td>128GB</td><td>Enterprise services</td></tr><tr><td>70B</td><td>80GB</td><td>A100 80GB x4</td><td>256GB</td><td>High-performance computing</td></tr><tr><td>671B</td><td>640GB+</td><td>H100 cluster</td><td>Not feasible</td><td>Supercomputing / cloud computing</td></tr></tbody></table>

Our basic stack is still ollama + web UI. If you are unclear about the usage tutorial, you can look at the earlier [Hot Mom's Ambition 1 — Deploying a Personal LLM Stack](https://www.shxcj.com/archives/8813) and

[Hot Mom's Ambition 3 — A Full Comparison of Major Ollama Models, Part 1](https://www.shxcj.com/archives/8835)

### Official performance overview comparison

![Hot Mom's Ambition 8 -- Comparing DeepSeek-r1 and DeepSeek-v3 in Use](https://www.shxcj.com/wp-content/uploads/2025/02/424ba7ce-c4a0-4416-ab47-83c744183328.png)

### Points to note:

#### 1 Capacity

First, the actual size of r1 is around 10G. Ollama can download it easily and it can be used

But the v3 version, with 672B parameters and a volume of around 400G, is even hard to download. Everyone should pay attention to disk and network traffic when using it themselves.

Especially at runtime, it directly prompts for the required VRAM.

![Hot Mom's Ambition 8 -- Comparing DeepSeek-r1 and DeepSeek-v3 in Use](https://www.shxcj.com/wp-content/uploads/2025/02/4465c6ae-50b8-4db7-a206-a756b810e71f.png)

#### 2 Ollama version

v3 requires an Ollama version of at least 0.5.5 or above. The r1 version does not have this requirement

You can check the version information yourself in cmd with ollama -v.

![Hot Mom's Ambition 8 -- Comparing DeepSeek-r1 and DeepSeek-v3 in Use](https://www.shxcj.com/wp-content/uploads/2025/02/ff398fbd-d35a-4a50-bbac-016bc1834b10.jpg)

## Basic data comparison

r1 data: the most important figures are 7.62B parameters and a storage size of 4.7GB

![Hot Mom's Ambition 8 -- Comparing DeepSeek-r1 and DeepSeek-v3 in Use](https://www.shxcj.com/wp-content/uploads/2025/02/5ada5cde-068b-445e-a3ee-2a71add601eb.png)

v3 data: the most important figures are 671B parameters and a storage size of 404GB

![Hot Mom's Ambition 8 -- Comparing DeepSeek-r1 and DeepSeek-v3 in Use](https://www.shxcj.com/wp-content/uploads/2025/02/6cf2f7d1-0406-4972-9beb-1b03a66e9ccc.png)

## Starting the actual effect comparison

We try asking a few questions and look at its replies.

Basically I will ask questions along several dimensions

### 1 When does your large-model data cut off

r1: Cut off in July 2024 v3: The cutoff date is July 2024

### 2 There is a WeChat mini program in China called PhotoTalk. Do you know what product it is?

r1: Did not find information. But it gave some suggestions and correction information. Not bad.

v3: Had an answer, but it was a wrong reply. It was misleading instead. Poor.

On this question, Tiangong AI's reply was very correct. So the quality comparison among domestic models is much worse.

However, after checking, GPT also gave the same wrong answer.

![Hot Mom's Ambition 8 -- Comparing DeepSeek-r1 and DeepSeek-v3 in Use](https://www.shxcj.com/wp-content/uploads/2025/02/2a2b0c2b-b72f-43e9-ae33-06b45fad12fa.jpg)

### 3 Please act as a feng shui fortune-telling master and tell me how today's wealth luck is. My birthday is August 8, 1988, and my occupation is engineer

r1: The fortune-telling answer surprised me. Very good. As shown below

![Hot Mom's Ambition 8 -- Comparing DeepSeek-r1 and DeepSeek-v3 in Use](https://www.shxcj.com/wp-content/uploads/2025/02/de0fb23b-88ac-4439-a66a-5f0de78b43fa.png)

v3: The answer disappointed me, even worse than r1. Why is that?

The screenshot is below

![Hot Mom's Ambition 8 -- Comparing DeepSeek-r1 and DeepSeek-v3 in Use](https://www.shxcj.com/wp-content/uploads/2025/02/fe12ea84-29e6-422e-a703-c6959a74cc38.png)

### 4 Please act as a C# programming expert and answer how I can use the RestRequest library in C# to request multipart/form-data Post content. Give me the code interface directly

r1: The generated code content is very rich, but after real-world testing, the accuracy appears not high.

Even the excessive content affected the final efficiency and decision-making. If developers take this kind of code and use it directly, they may well end up more exhausted than if they had written it themselves. There are too many places that need to be modified. Some are even wrong guidance.

v3: The code quality is very good. It can be compared with Microsoft's phi4. So it seems that, as far as code is concerned, the full V3 version wins by a lot.

More technical information: join the group
![RA technical group](/img/RA群永久二维码.png)
