[Visit the 2img.ai site for more AI/AIGC information](https://2img.ai)
[Visit the personal tech blog: fuqifacai.github.io](https://fuqifacai.github.io)

Most illustrations in this article were generated for free with the WeChat mini program PhotoTalk.
![](/img/小程序码.png)

AIGC technical discussion group
![](/img/RA群永久二维码.png)

## Hot Mom's Ambition 1 -- Deploying a Personal LLM Stack

We know that Ollama is an open-source large-model framework. In this article, we will deploy our own local large model plus a streamlined UI access framework, and implement a local GPT system.

First, let's look at the final product interface

![9-13 Deploy your personal lightweight LLM stack: Ollama + WebUI Lite](https://www.shxcj.com/wp-content/uploads/2025/01/image-138-1024x625.png)

## Installing Ollama

At present, visiting the official website directly will get you the installation method. As shown in the figure below, every platform is covered.

![9-13 Deploy your personal lightweight LLM stack: Ollama + WebUI Lite](https://www.shxcj.com/wp-content/uploads/2025/01/image-133.png)

The traditional method used to be obtaining it with a curl command, as shown below.

1.  Console run curl -fsSL [https://ollama.com/install.sh](https://ollama.com/install.sh) | sh  
    ![9-13 Deploy your personal lightweight LLM stack: Ollama + WebUI Lite](https://www.shxcj.com/wp-content/uploads/2025/01/image-134.png)  
    ![9-13 Deploy your personal lightweight LLM stack: Ollama + WebUI Lite](https://ewiki.51arena.com/download/attachments/77955424/image-2024-11-4_14-15-1.png?version=1&modificationDate=1737374938660&api=v2)

## Checking after installation

Open a browser and visit

1.  [http://localhost:11434/](http://localhost:11434/). If you see the page content, it counts as success.
2.  Or, use the command ollama serve and look at the console output, as shown below

![9-13 Deploy your personal lightweight LLM stack: Ollama + WebUI Lite](https://www.shxcj.com/wp-content/uploads/2025/01/image-135.png)

![9-13 Deploy your personal lightweight LLM stack: Ollama + WebUI Lite](https://www.shxcj.com/wp-content/uploads/2025/01/image-136.png)

## Installing a large model

What we installed above is an Ollama framework; we still need to download a large model:

For example, run: ollama run qwen2:7b-instruct-q4\_0

Or sometimes you must use the latest one; oddly, ollama run llama2

[**You can download all models here** https://github.com/ollama/ollama](https://github.com/ollama/ollama)    

## Location of Ollama models after download

macOS: ~/.ollama/models  
Linux: /usr/share/ollama/.ollama/models  
Windows: C:Users<username>.ollamamodels

By default Ollama only allows access from 127.0.0.1:11434. We can modify the configuration so that all IPs can access it

Edit the file /etc/systemd/system/ollama.service, and at the bottom of the [Service] block add

Environment=”OLLAMA_HOST=0.0.0.0″

Save, then restart the Ollama service (Ollama Serve)

## How to have a web-interface access method:

1.  [https://github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) This is the complete library and is relatively new. But installation and use are relatively complex
2.  [https://github.com/ollama-webui/ollama-webui-lite](https://github.com/ollama-webui/ollama-webui-lite) This one has stopped being updated, but it is very streamlined and suitable for personal use. I tried this one myself.

Installation method:

After obtaining the [https://github.com/ollama-webui/ollama-webui-lite](https://github.com/ollama-webui/ollama-webui-lite) library locally, just run npm ci in the directory.

After that, run npm run dev 

If everything succeeds, the output looks like this:

![9-13 Deploy your personal lightweight LLM stack: Ollama + WebUI Lite](https://www.shxcj.com/wp-content/uploads/2025/01/image-137.png)

Open a browser and enter the address above and you can see the content: for example http://localhost:3000

![9-13 Deploy your personal lightweight LLM stack: Ollama + WebUI Lite](https://www.shxcj.com/wp-content/uploads/2025/01/image-138-1024x625.png)

Doesn't it look a lot like your GPT page?

There are also many local settings and simple features in Settings, which I leave for everyone to explore.

If you have any questions, please scan the QR code to join the technical discussion group. Let's explore more AIGC capabilities

A massive AI knowledge library; let's all fly together. Technical discussion group

![How to generate a simple digital-human video from one photo - a spoon-feeding tutorial](https://www.shxcj.com/wp-content/uploads/2025/01/d71f77e9-14cb-4b05-9f78-964ead8ff787.png)

AIGC Training Camp official account

![How to generate a simple digital-human video from one photo - a spoon-feeding tutorial](https://www.shxcj.com/wp-content/uploads/2025/01/a7bbe03c-0530-40f9-830b-f3ab7c301a10.png)
