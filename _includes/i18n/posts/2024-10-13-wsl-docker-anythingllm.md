[Visit the 2img.ai site for more AI/AIGC information](https://2img.ai)

I recently found that using WSL is very convenient. You can avoid installing Linux on a physical machine, and you can also avoid wasting extra space. So I plan to deploy a personal knowledge base system on the local network. In this way, I can build a powerful knowledge and large-model system and truly make use of AI capabilities.
[Visit the personal tech blog: fuqifacai.github.io](https://fuqifacai.github.io)

Most illustrations in this article were generated for free with the WeChat mini program PhotoTalk.
![](/img/小程序码.png)

AIGC technical discussion group
![](/img/RA群永久二维码.png)

First, install WSL
To install WSL, a typical tutorial is to open CMD or PowerShell as administrator and run the command
Wsl --install

The necessary illustrations below were all generated for free with a WeChat mini program, PhotoTalk.
![](/img/20241231-B-7.jpg)


In practice, however, you will run into many problems, and you also want to know more clearly which Linux you are going to install, what the version is, and whether it can be installed.
1. First, we use the following command to make sure the network is working, and to see which versions and systems your machine can currently install.
WSL --list --online
List the versions that can be installed

2. Next, run the following command, specify a particular product, and start the installation
WSL --install -d Specify one of the versions listed above to install
or like this
wsl --install -d Ubuntu-22.04

If an error appears:
Unable to start the service. The cause may be that it has been disabled, or that a device associated with it has not started
Solution: Enable Windows Update, open [Turn Windows features on or off], check the following services, and restart the computer
![](/img/20241013-2.PNG)


An equivalent method: if some components are not installed, you can run scripts in Console as administrator to enable them
Windows Subsystem for Linux dism.exe /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart
Virtual Machine Platform dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart

Next, install Docker
After Linux is installed, although Docker is said not to be installed by default, most versions currently include it.
Of course, if it is not present, run sudo apt-get install docker-ce to install it

Install AnythingLLM in Docker
AnythingLLM is a decent personal knowledge base, and it can also be applied at the enterprise level
Official installation documentation entry:
 https://docs.anythingllm.com/installation-docker/overview

Local Docker deployment address: https://docs.anythingllm.com/installation-docker/local-docker

The official site provides a standalone version and a Docker version. The differences between the two
(We currently want to support multiple users on the local network, so we use the Docker deployment method)
This content cannot currently be displayed outside of Feishu Docs

According to the official instructions, run
docker pull mintplexlabs/anythingllm
But perhaps because of the source, it has never succeeded.
We downloaded this image and loaded it with sudo docker load -imyImage.docker. In this way, the component can be installed on any local machine, even one that is not connected to the network.
![](/img/20241013-4.png)

After installation, you need to set the environment and run Docker
Run the following commands in Terminal. First set the environment variables, then run the Docker command. You can see that it points to port 3001

export STORAGE_LOCATION=$HOME/anythingllm && \
mkdir -p $STORAGE_LOCATION && \
touch "$STORAGE_LOCATION/.env" && \
docker run -d -p 3001:3001 \
--cap-add SYS_ADMIN \
-v ${STORAGE_LOCATION}:/app/server/storage \
-v ${STORAGE_LOCATION}/.env:/app/server/.env \
-e STORAGE_DIR="/app/server/storage" \
mintplexlabs/anythingllm

Note:
Sometimes the installation does not succeed, possibly because of a permissions issue.
When running this, the STORAGE_LOCATION/anythingllm directory needs something like sudo chmod 777 anythingllm, to ensure that the directory is writable.

After installation, visit http://127.0.0.1:3001. If you see the interface at this address, the deployment is successful.
Then create an admin user and follow the on-page instructions step by step to set things up. There is a pitfall in the large-model settings. Unlike the desktop version, the Docker version does not include built-in large-model capability and needs to be specified yourself. We currently use the locally deployed Ollama framework.

Install the Ollama large-model framework in Docker
1. Run as administrator in the command line
 curl -fsSL https://ollama.com/install.sh | sh
![](/img/20241013-5.png)
1. Open a browser and visit http://localhost:11434/. If you see content, it succeeded.
![](/img/20241013-6.png)
You can try using many of Ollama's built-in commands to check the running status.
![](/img/20241013-7.png)

This means the service is already running.
Ollama still needs to download a usable large model,
Download a large model
For example, run: ollama run qwen2:7b-instruct-q4_0
Or sometimes you must use the latest one: ollama run llama2 or the latest model

Location of Ollama models after download
macOS: ~/.ollama/models 
Linux: /usr/share/ollama/.ollama/models
Windows: C:Users<username>.ollamamodels

Make it accessible from Docker
To let Ollama be accessed by the knowledge base we just deployed in Docker, you need to change the address.
By default, Ollama only allows access from 127.0.0.1:11434. We can change the configuration so that all IPs can access it
Edit the file /etc/systemd/system/ollama.service, and at the bottom of the [Service] section add
Environment="OLLAMA_HOST=0.0.0.0"
Save, then restart the Ollama service (Ollama Serve)


Configure AnythingLLM to use the Ollama large model
In the AnythingLLM settings menu,
we need to set it as shown in the figure below so that the LLM capability can run normally.

![](/img/20241013-8.png)

In the figure above, remember to write Http for the Ollama Base URL
Also do not use a local address such as 127.0.0.1. Even on the same machine, replace it with the machine's real IP.
Also, if the configuration is incorrect, or if the Ollama large model has not been downloaded, no content will appear in the OllamaModel dropdown list, and the overall LLM functionality will also be unavailable.
The interface settings here are not particularly good, and users may feel it is quite poor when they first start using it.

Final usage illustration
Finally, when all configurations are correct, create a workspace in the interface.
The workspace settings are a bit cumbersome, but they also serve a purpose. Each workspace can upload and embed different local file data to implement RAG.
I do not know why AnythingLLM's locally deployed RAG capability is extremely, extremely slow when embedding data files.
Perhaps it is the difference between the open-source version and the enterprise version. As shown in the figure below, we can already start using the knowledge base. To summarize, there are the following highlights
1. Independent large-model capability, with update functionality
2. An independent knowledge base system, with update functionality
3. Local network deployment: flexible, efficient, and low cost
4. Multi-user support, like a simple internal enterprise application.
![](/img/20241013-9.png)
