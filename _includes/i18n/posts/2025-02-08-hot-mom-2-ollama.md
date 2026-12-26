## Hot Mom's Ambition 2 – Ollama Configuration Tips


In versions after 0.1.13, Ollama **supports multi-concurrency for user access and multi-concurrency for model loading.**

This lets us avoid queuing. Of course, if running on the same machine, even though there is no queuing, the GPU processing power and VRAM required for parallel computation are still a sum. Distributed setups do not have this problem.

Of course, personal users can simply use it, and that is also quite good.

More technical information downloads: [2img.ai](https://link.juejin.cn/?target=https%3A%2F%2F2img.ai)

Related illustrations were generated for free with the WeChat mini program PhotoTalk

![Hot Mom's Ambition 2 -- Ollama Configuration Tips](https://www.shxcj.com/wp-content/uploads/2025/02/70fdf6d6-56f6-42d2-9391-f538c077a037.jpg)

### Step 1: Make sure the version supports it.

In Cmd, run ollama -v to check the current version. As shown below

![Hot Mom's Ambition 2 -- Ollama Configuration Tips](https://www.shxcj.com/wp-content/uploads/2025/02/012fa609-d872-4ff3-a930-3656e26e2ea2.png)

### Step 2: How do you control multi-concurrency for user access and multi-concurrency for model loading?

Just add a few settings in the system's environment variables. Windows is used as the example here; for Linux, please modify accordingly.

OLLAMA\_NUM\_PARALLEL=8 Set 8 concurrent user requests

OLLAMA\_MAX\_LOADED\_MODELS=8 Set 8 models loaded at the same time

Similar to the figure below

![Hot Mom's Ambition 2 -- Ollama Configuration Tips](https://www.shxcj.com/wp-content/uploads/2025/02/590810fb-3572-48d8-83a0-5022a5d2bb90.png)

### Other important parameter settings can also be set in the same way.

### Listed as follows

OLLAMA\_HOST=0.0.0.0 Allow external network access

OLLAMA\_MODELS=E:\\MyOllamaFolders Solve the problem of insufficient disk space caused by models downloading to the C drive by default

OLLAMA\_KEEP\_ALIVE=24h Set the model to stay loaded in memory for 24 hours (by default, a model is kept in memory for 5 minutes before being unloaded)

OLLAMA\_HOST=0.0.0.0:9871 Change the default port 11434 to port 9871 here

OLLAMA\_NUM\_PARALLEL=8 Set 8 concurrent user requests

OLLAMA\_MAX\_LOADED\_MODELS=8 Set 8 models loaded at the same time

![Hot Mom's Ambition 2 -- Ollama Configuration Tips](https://www.shxcj.com/wp-content/uploads/2025/02/7d1b8c5f-5bf6-478e-9a98-9d9a7f403914.jpg)
