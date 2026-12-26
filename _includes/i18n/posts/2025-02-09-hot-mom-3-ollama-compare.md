## Overview 

## First, what is Ollama

Ollama is a platform for building and running custom AI models. It allows developers and enterprises to train specialized AI models using their own data, and it provides some tools that make it possible to deploy these models in different application scenarios. Ollama's goal is to make it easier for users to create and manage their own artificial intelligence applications, while providing efficient computing resources and an easy-to-use interface.

It also supports compatibility with open-source models, allowing developers to run and customize GPT-style models in a local environment, thereby reducing dependence on external cloud services. For enterprises or individuals who want to achieve private deployment, Ollama provides a flexible and easy-to-operate solution.

Personal tech blog: [fuqifacai.github.io](https://link.juejin.cn/?target=https%3A%2F%2Ffuqifacai.github.io)

More technical information downloads: [2img.ai](https://link.juejin.cn/?target=https%3A%2F%2F2img.ai)

Related illustrations were generated for free with the WeChat mini program PhotoTalk

![Hot Mom's Ambition 3 -- A Full Comparison of Major Ollama Models, Part 1](https://www.shxcj.com/wp-content/uploads/2025/02/fd8ce661-9702-4cf6-81df-e6036cd0006b.jpg)

## Second, who maintains Ollama

Its open-source address: https://github.com/ollama/ollama

Its official website: https://ollama.com/

From information obtained on search engines, this company was founded by a few young people. But there really is not more information. This is very strange.

## Third, how do you mainly use Ollama

Users can visit the official website, or the library on Github, and see the instructions. Roughly as follows:

1.  Install the executable packages for different operating systems, then make sure the service is running correctly
2.  Use the model download or run commands to download various models. For specific model names and usage, see the official page: https://ollama.com/search
3.  Chat directly in the built-in command interface. Or, better, interact more friendly through various web interfaces. For example ollama-webui-lite

## In short:

Overall, my personal feeling about what Ollama is, and what it can mainly help us with

1.  It is an LLM framework and tool that can help us download, use, and train the large-model capabilities provided by various other vendors.
2.  It provides some API capabilities. You can call this framework and combine it into your own applications.
3.  It is very suitable for local deployment, giving you a local large-model framework and everything in the AI world that you can own.

There are currently quite a few frameworks like this. This article introduces Ollama in detail; comparisons with peer products will be expanded in subsequent documents.

![Hot Mom's Ambition 3 -- A Full Comparison of Major Ollama Models, Part 1](https://www.shxcj.com/wp-content/uploads/2025/02/bee34e71-3edf-4a01-a369-bd3e733905ea.jpg)

## Main text

The focus of this article is to list and analyze the situation and performance of large models from various vendors.

## 1 Large model list

<table class="has-fixed-layout"><tbody><tr><td>Model name</td><td>Overall score</td><td>Chinese capability</td><td>License</td><td>Notes</td></tr><tr><td>deepseek-r1</td><td>80</td><td>Supported</td><td>MIT License</td><td>DeepSeek's first-generation reasoning model, achieving performance comparable to OpenAI-o1 on math, code, and reasoning tasks. The content is indeed very rich, but the quality is not very high.</td></tr><tr><td>llama3.3</td><td>90</td><td>Supported</td><td>The license is relatively permissive. Llama uses an "open-source license + usage policy" model to constrain and adjust its relationship with developers. The former license is mainly used to adjust the relationship, while the latter policy is mainly used to constrain behavior. For details visit https://www.llama.com/llama3/license/</td><td>The quality feels quite high. It just has requirements for GPU performance when loading</td></tr><tr><td>phi4</td><td>92</td><td>Supported</td><td>MIT License</td><td>A very interesting model. I personally like it a lot. The code quality is really super high. Made by Microsoft.</td></tr></tbody></table>

## 2 Detailed explanation and study of each large model

## 2.1 Deepseek-r1

### Overall evaluation

Feels like 70 points

I asked about PhotoTalk

It displayed other outdated information.

### Model introduction

DeepSeek's first-generation reasoning model, achieving performance comparable to OpenAI-o1 on math, code, and reasoning tasks.

#### Model

DeepSeek-R1

```
ollama run deepseek-r1:671b
```

#### Distilled models

The DeepSeek team has shown that the reasoning patterns of larger models can be distilled into smaller models, thereby obtaining better performance than the reasoning patterns discovered through RL on small models.

The following are models created by fine-tuning several dense models widely used by the research community, using reasoning data generated by DeepSeek-R1. Evaluation results show that the distilled smaller dense models perform excellently on benchmarks.

### Question tests

I asked about the PhotoTalk WeChat mini program

It has a certain intelligence and actually started designing a mini program. It considered product design, requirements, framework, front-end and back-end design, and so on.

I asked [

In C#, how do you use the RestRequest library to request multipart/form-data Post content? Give me the code interface directly

]

The answer contained a lot of content. It had structure and hierarchy, but the code usability was not very high.

![Hot Mom's Ambition 3 -- A Full Comparison of Major Ollama Models, Part 1](https://www.shxcj.com/wp-content/uploads/2025/02/b12dd104-b2be-4850-8864-f7e2bd168885.jpg)

## 2.2 llama 3.3

### Overall evaluation

Feels like 90 points (hardware VRAM requirements are a bit high)

After loading, the VRAM requirement felt high, and processing performance was slow.

### Model introduction:

Meta's brand-new advanced 70B model has performance similar to the Llama 3.1 405B model.

The Meta Llama 3.3 multilingual large language model (LLM) is a pre-trained and instruction-tuned generative model with a size of 70B (text input/text output). The Llama 3.3 instruction-tuned text-only model is optimized for multilingual dialogue use cases and outperforms many available open-source and closed chat models on common industry benchmarks.

![Hot Mom's Ambition 3 -- A Full Comparison of Major Ollama Models, Part 1](https://www.shxcj.com/wp-content/uploads/2025/02/dd5347ca-86b0-436f-a83a-bb48d8a89320.png)

Supported languages: English, German, French, Italian, Portuguese, Hindi, Spanish, and Thai.

#### New features

This release introduces new features, including a longer context window, multilingual input and output, and capabilities that developers may integrate with third-party tools. In addition to the best practices that usually apply to all generative AI use cases, building with these new features requires specific considerations.

Tool use: As with standard software development, developers are responsible for integrating the LLM with the tools and services of their choice. They should define clear policies for their own use cases and evaluate the integrity of the third-party services they use, in order to understand the safety and security limits when using this capability. For best practices on safely deploying third-party safeguards, see the Responsible Use Guide.

Multilinguality: Llama 3.3 supports 7 languages besides English: French, German, Hindi, Italian, Portuguese, Spanish, and Thai. In addition to languages that meet the safety and usefulness performance thresholds, Llama can also output text in other languages. We strongly recommend that developers not use this model to communicate in unsupported languages unless they implement fine-tuning and system controls according to their own policies and the best practices shared in the Responsible Use Guide.

#### Intended use

Intended use cases: Llama 3.3 is suitable for commercial and research use in multiple languages. The instruction-tuned text-only model is suitable for assistant-like chat, while the pre-trained model can be adapted to various natural language generation tasks. Llama 3.3 models also support using the outputs of their models to improve other models (including synthetic data generation and distillation). The Llama 3.3 Community License allows these use cases.

Out-of-scope use: Use in any way that violates applicable laws or regulations (including trade compliance laws). Use in any other way prohibited by the Acceptable Use Policy and the Llama 3.3 Community License. Use in languages other than the supported languages explicitly mentioned in this model card**.

Note: Llama 3.3 has been trained on more languages than the 8 supported languages. Developers may fine-tune Llama 3.3 models for languages other than the 8 supported languages, provided they comply with the Llama 3.3 Community License and the Acceptable Use Policy, and in that case they are responsible for ensuring that Llama 3.3 is used in a safe and responsible manner in the other languages.

### Question tests

I asked about PhotoTalk

It did not find information, but it helped me analyze the simple literal meaning. I was very satisfied with the result.

I asked about the PhotoTalk WeChat mini program

Overall it was okay

I asked [In C#, use the RestRequest library to request a multipart/form-data Post, and give me the code interface directly]

The code accuracy was very high. At the same time, it also marked the dependencies I used. Overall it was very good

![Hot Mom's Ambition 3 -- A Full Comparison of Major Ollama Models, Part 1](https://www.shxcj.com/wp-content/uploads/2025/02/7c85d1a3-a3f8-4b5b-9e28-5c9ba2de7f95.jpg)

## 2.3 Phi4

Overall evaluation

Feels like 92 points.

The speed was very fast. The results were a bit of a surprise.

### Model introduction:

Phi-4 is a 14B-parameter state-of-the-art open model, built on a mix of synthetic datasets, data from filtered public-domain websites, and acquired academic books and question-answering datasets.

![Hot Mom's Ambition 3 -- A Full Comparison of Major Ollama Models, Part 1](https://www.shxcj.com/wp-content/uploads/2025/02/153ebf8a-db5b-460f-aa98-a5d6204b5b99.png)

The model went through a rigorous enhancement and alignment process, combining supervised fine-tuning and direct preference optimization, to ensure precise adherence to instructions and strong safety measures.

![Hot Mom's Ambition 3 -- A Full Comparison of Major Ollama Models, Part 1](https://www.shxcj.com/wp-content/uploads/2025/02/6fe8b3de-97c3-49a6-b16d-18810aac097d.png)

Context length: 16k tokens

#### Primary use cases

The model is designed to accelerate research on language models, serving as a foundation for generative AI capabilities. It provides uses for general AI systems and applications (primarily in English) that require:

1.  Memory/compute-constrained environments.
2.  Latency-constrained scenarios.
3.  Reasoning and logic.

### Question tests

I asked about PhotoTalk

There was a chart-style reply, and the approach felt novel. Very good, as shown below

![Hot Mom's Ambition 3 -- A Full Comparison of Major Ollama Models, Part 1](https://www.shxcj.com/wp-content/uploads/2025/02/c7086930-786e-4529-bc0a-4547c008f295.png)

I asked about the PhotoTalk WeChat mini program

It was a bit close to Deepseek, and fully designed a complete mini program.

I asked [In C#, use the RestRequest library to request a multipart/form-data Post, and give me the code interface directly]

Wow. This code reply may be the best. Very complete, well structured. Completeness was high, much better than Deepseek, and a bit better than llama3 as well.

![Hot Mom's Ambition 3 -- A Full Comparison of Major Ollama Models, Part 1](https://www.shxcj.com/wp-content/uploads/2025/02/cadb9ee8-2686-4d03-ad6a-079434ad02f9.jpg)
