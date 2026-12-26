[Visit the 2img.ai site for more AI/AIGC information](https://2img.ai)
[Visit the personal tech blog: fuqifacai.github.io](https://fuqifacai.github.io)

Most illustrations in this article were generated for free with the WeChat mini program PhotoTalk.
![](/img/小程序码.png)

AIGC technical discussion group
![](/img/RA群永久二维码.png)

Lately the ability of AI to generate video really keeps growing every day, and I always feel I cannot keep up with the high-speed momentum of AIGC.
This article tries to share content in as much detail as possible. I analyzed each item myself; if there are any errors, please contact the author at any time.
The screenshots, or rather the illustrations, in this article were all made with the WeChat mini program PhotoTalk
![](/img/20241014-1.JPEG)

Notes:
This article does not provide the final generated videos from testing, because many platforms do not offer that kind of feature.
If you need them, please contact me.

1 AnimateDiff
This video capability is a plugin in the SD ecosystem
Plugin URL:
https://github.com/continue-revolution/sd-webui-animatediff

Basic usage
1. Open the AnimateDiff panel and check Enable AnimateDiff
2. For SaveFormat we generally choose GIF and MP4
3. Set Number of Frames (total frame count); the default is 8 frames per second (that is FPS, which you can change yourself)
4. Click the Generate button to generate content according to the Prompt and finish. The output is in the AnimateDiff directory under the Output directory
The parameter configuration screen is as follows
![](/img/20241014-2.PNG)

Parameter notes:
Save format:
The output file format. Select at least one: "GIF"|"MP4"|"WEBP"|"png". If you need extra information text, check "TXT"; it will be saved in the same directory as the output GIF file.
Number of frames:
The number of frames in the ultra-short video being generated; generally 20 frames or fewer is recommended.
FPS:
Choosing 30-60 is best.
Display loop number:
The number of times the GIF loops; a value of 0 means the GIF never stops playing.
Context batch size:
The number of frames passed to the motion module each time. The SD1.5 motion module was trained on 16 frames, so the effect is best when the frame count is set to 16.
Closed loop:
A closed loop means this extension will try to make the last frame the same as the first frame. Choose different closed-loop options (N|R-P|R+P|A) to determine how the closed loop is achieved.
N means absolutely no closed loop. If the number of frames is less than the context batch size and is not 0, this is the only available option.
R-P means the extension will try to reduce the number of closed-loop contexts. Prompt travel will not be interpolated into a closed loop.
R+P means the extension will try to reduce the number of closed-loop contexts. Prompt travel will be interpolated into a closed loop.
A means the extension will actively try to make the last frame the same as the first frame. Prompt travel will be interpolated into a closed loop.
Stride:
The maximum motion stride, expressed as a power of 2 (default: 1). Because of limits in the infinite context generator, this parameter only takes effect when the number of frames is greater than the context batch size. Only when Stride is 1 is "Absolutely no closed loop" possible.
Overlap:
The number of overlapping frames in the context. If overlap is set to -1 (the default), the overlap will be one quarter of the context batch size. Because of limits in the infinite context generator, this parameter only takes effect when the number of frames > the context batch size.
Frame Interpolation:
Uses Deforum's FILM implementation to interpolate between frames. Requires the Deforum extension.
Interp X:
Replaces each input frame with X interpolated output frames.

Screenshot of a successful run
1. Motion module injection succeeded
2. No error messages at all; GIF, png, and MP4 were output successfully

![](/img/20241014-3.png)

Note:
The models you need can be downloaded here: https://huggingface.co/conrevo/AnimateDiff-A1111/tree/main
Then you need to download them manually and put them in the plugin's model directory.
The configured models were downloaded manually and placed in the plugin's model directory, as shown below
![](/img/20241014-4.png)
Common errors
This link points out some configuration, but it does not seem to help much: https://blog.csdn.net/watson2017/article/details/134421393
If an error appears in txt2img mode (note that exporting to mp4 and jpg may produce somewhat different error messages, but they are much the same)
 raise EinopsError(message + '\n {}'.format(e))
    einops.EinopsError:  Error while processing rearrange-reduction pattern "(b f) c h w -> b c f h w".
     Input tensor shape: torch.Size([2, 320, 1, 64, 64]). Additional info: {'b': 2}.
     Expected 4 dimensions, got 5
  einops.EinopsError: Shape mismatch, can't divide axis of length 2 in chunks of 16

Also
If you switch to img2img mode, the error message is as follows.
  AttributeError: 'NoneType' object has no attribute 'mode'
![](/img/20241014-5.png)


2 Infinite Zoom 
Plugin introduction
Infinite Zoom is a very interesting plugin in SD. It lets you customize the content of each frame, then string them together to form an infinitely looping video.
You can start from a small point and then enter a larger field of view. The difficulty is that you may need to control this switching process carefully.

Official URL:
https://github.com/v8hid/infinite-zoom-automatic1111-webui

The quality of an AI video has an important relationship with continuity between elements. Otherwise the forced video result is not very good. Below is a usage guide and screenshots of the main interface
![](/img/20241014-6.png)

Specific usage
Step one, we use the model. https://civitai.com/models/299933/halcyon-sdxl-photorealism
Step two, try specific keywords
Keywords

A deep underwater scene with a sunken pirate ship illuminated lit from within by a ghostly glow, cannons, surrounded by ghostly sea creatures in the dark waters, (tilt shift lens effect:1.2), light shafts, cinematic color grading, cinematic, epic, depth of field, bokeh, highly detailed, light leak, darkness, haunted, ghostly, dark and moody lighting

A deep underwater scene with a sunken pirate ship illuminated lit from within by a ghostly glow, cannons, surrounded by ghostly sea creatures in the dark waters, (tilt shift lens effect:1.2), light shafts, cinematic color grading, cinematic, epic, depth of field, bokeh, highly detailed, light leak, darkness, haunted, ghostly, dark and moody lighting

4K photograph, Cinematic scene of a strong human (Buzz Lightyear:1.2) astronaut wearing massive heavy (warhammer 40k:1.2) chaos marine grey gold armor, (glowing green magic:1.5), glass bubble helmet, cinematic lighting, (cinematic color grading:1.2), rocky alien planet, dark moody lighting, casting a spell, extremely detailed armor, adeptus mechanicus, walking through a sandstorm, small (helmet:1.4), sword, detailed textures, fuji cinestill, sunset  <lora:Dystopia:0.3> <lora:add-detail-xl:1>

1girl, photograph of a young gypsy woman looking over shoulder at viewer, tiny transparent shawl, ((partially braided sunkissed hair blowing in the wind)), ((backlighting)), (cinematic color grading:1.2), turquoise and silver jewelry, large statement amulet, epic, perfect female face, realism, Beautiful desert dusk, light leak, lens flare, aesthetic, realism, masterpiece, studio quality, warm Cinematic lighting, HDR, HQ, 8k, 4k, Amazing, Photorealistic, Hyper realistic, light rays, f2.0, dust particles, sharp focus, light particles  <lora:add-detail-xl:1>, backlit, dark moody lighting

a cyan scifi futuristic concept motorcycle, (TRON rider:1), curvy and aerodynamic, Kowloon walled city narrow winding alleyway, light speed, flash, (heavy rain:1.2), motion trail, darkness, (speed lines:1.1), (motion blur:1.1), high contrast, deep focus, TRON, style by Ridley Scott, Cyberpunk 2077, Bladerunner, fog, mist, epic visual effects, arc lightning, underglow, interstellar, flow, detailed, scifi, extremely detailed textures, star blast, dark vibrant colors, cosmic art, stars in background, headlights, cinematic scene, lens flare, cinematic color grading, film still, god rays, glow, art of Doug Chiang and John Park glowneon, fuji cinestill, light leak, glowing, sparks, lightning, ultra detailed  <lora:add-detail-xl:2>, dramatic lighting  <lora:blacklight_makeup_v2:1> ultraviolet blacklight reactive paint, powerlines, catwalks, alleyway  <lora:SDS_Contrast tool_XL:0.8>

At this point, generate 5s of content, and the video output result.

![](/img/20241014-7.png)
If you run into an MPEG problem, it may be that the FFMPEG4 component is missing. Put it anywhere and add it to PATH.
The 3 final executable files in the figure below: if you do not have them, you can download and compile FFMPEG yourself, or contact me directly and I will send them to you.

![](/img/20241014-8.png)


3 Mov2Mov
This plugin is also in SD. The main purpose is obvious from the name: generate a Movie from a Movie.
I once saw a live-action NBA video in which the people were replaced by cartoon characters. I tried it myself, but the result was not very good. Whether some important piece is missing may still need readers to research and dig deeper. I can only skim the surface.
Plugin introduction

Download URL: https://github.com/Scholar01/sd-webui-mov2mov
After downloading, just put it in SD's plugin directory.

Main usage steps:
See the figure below

![](/img/20241014-9.png)


Convert an AI video into an anime style
The specific steps are as follows:
1. In the Stable Diffusion WebUI, select the "mov2mov" tab.
2. Click the "Select video" button and choose the AI video file to convert.
3. In "Model selection", we can choose a model suited to an anime style, for example the "AWPainting" model. This model can be downloaded from the well-known Chinese AI model sharing community "LiblibAI", and placed in the corresponding Stable Diffusion folder.
4. Adjust other parameters, such as "iteration count" and "step size", to achieve a satisfactory result.
5. Click the "Start conversion" button and wait for the conversion to finish.
After conversion, we can see the converted anime-style video in the "output folder". At this point we can use video editing software to edit and process it further, such as adding sound effects and subtitles, to produce a more polished AI animation.

Note:
The essence of Mov2Mov is frame-by-frame processing: replace the content of each original frame with AI-generated content, then form a video. Therefore it also takes a relatively long time.

![](/img/20241014-10.png)

The one below uses the original NBA video and replaces the people with cartoon characters. But the real people's movements are roughly preserved, producing a cartoon-video effect.

![](/img/20241014-11.png)

Text2Video

Text2Video generates a video in one click. It is also a plugin in SD, mainly letting the user enter text and then automatically generating video content in one click.
It sounds good, but the actual result may differ quite a lot. Still, it is simple and easy to use, right?

Plugin introduction
Official URL:
https://github.com/kabachuha/sd-webui-text2video?tab=readme-ov-file

Models and VRAM usage
6 GB of VRAM should be enough to run at 256x256 resolution on a GPU with a low-VRAM VAE
A 24-frame 256x256 video can definitely fit in a 12GB NVIDIA GeForce RTX 2080 Ti, or if you have a graphics card that supports Torch2 attention optimization, you can fit a video of up to 125 frames (8 seconds) into the same 12 GB of VRAM!
Under the same conditions, 250 frames (16 seconds) needs 20 GB.

Specific usage
1. Before use, we need to download the model files for the 2 categories under Model Type; they are fairly large, more than about 20G.
2. ModelScope download URL: https://huggingface.co/ali-vilab/modelscope-damo-text-to-video-synthesis/tree/main . After downloading, please put them in the directory stable-diffusion-webui/models/ModelScope/t2v
3. VideoCrafter download URL: https://drive.google.com/file/d/13ZZTXyAKM3x0tObRQOQWdtnrI2ARWYf_/view . After downloading, please put it in the directory models/VideoCrafter/model.ckpt
   
![](/img/20241014-12.png)
We enter keywords in this plugin's Prompt area to describe the main content of our video. Click generate.
You can see the Console start various processing

![](/img/20241014-13.png)


Make a girl smile.
Generation is fast, and the result is okay.

![](/img/20241014-14.png)
Overall, it is still acceptable.
At least it is fairly interesting.

MoneyPrintTurbo
I translate this as a banknote printer. It is an open-source framework developed by Chinese developers. It is convenient to use, though problems appear from time to time.
Official URL: https://github.com/harry0703/MoneyPrinterTurbo
Version: MoneyPrinterTurbo v1.1.2
Main interface:

![](/img/20241014-15.png)
Real usage requires configuring specific content:

1. You need to go to the website to apply for an API Key. https://www.pexels.com/
pexels_api_key
pexels_api_keys = [ "r6116DzQWaT8nhUIjM8Nnkn0pKXccRjOIXw7EWzTlqaT3xsUBXuHoYDB",]
The content in the config file looks like this

1. Configure the large-model OpenAI content
openai_api_key = "your Key"
openai_base_url = "https://api.openai.com/v1"
openai_model_name = "gpt-3.5-turbo"

1. You may need to configure Console proxy access
Run in CMD; you need
set http_proxy=http://127.0.0.1:7890 & set https_proxy=http://127.0.0.1:7890  run under cmd
Make sure proxy access succeeds.

Features
-  A complete MVC architecture; the code structure is clear and easy to maintain, and it supports an API and a Web interface
-  Supports AI automatic generation of video copy, and also custom copy
-  Supports multiple HD video sizes
  -  Portrait 9:16, 1080x1920
  -  Landscape 16:9, 1920x1080
-  Supports batch video generation: you can generate multiple videos at once, then pick the one you like best
-  Supports setting video clip duration, making it easy to adjust how often footage switches
-  Supports Chinese and English video copy
-  Supports multiple voice synthesis options
-  Supports subtitle generation; you can adjust font, position, color, and size, and also subtitle stroke settings
-  Supports background music, random or a specified music file, and you can set background music volume
-  Video footage sources are HD and copyright-free; you can also use your own local footage
-  Supports connecting many models, including OpenAI, moonshot, Azure, gpt4free, one-api, Tongyi Qianwen, Google Gemini, and Ollama

Future plans
-  GPT-SoVITS voiceover support
-  Optimize speech synthesis, using large models so the synthesized voice is more natural and the emotion richer
-  Add video transition effects so it looks smoother
-  Add more video footage sources and improve the match between footage and copy
-  Add video length options: short, medium, long
-  Add a free network proxy so access to OpenAI and footage downloads is no longer restricted
-  Provide real-time preview of narration voice and background music
-  Support more speech synthesis providers, such as OpenAI TTS
-  Automatically upload to the YouTube platform

It also offers one-click install and Docker as different methods. However, the places it gets video sources from are not very targeted at the Chinese market; Bilibili videos and the like are not yet supported in the current version. So the video content does not match the text content very well.
Still, the ability to generate junk videos is fully sufficient.

Note:
Recently the TTS voice module seems sometimes unable to be accessed. Combined with a fix from the forum, you can refer to the figure below.
Just add a section of Proxy setup code.

![](/img/20241014-16.png)

All right, that is all for today's introduction. I rate these video-making capabilities as 4-star value.
Later I will introduce stronger 5-star video capabilities.
Of course these are all free solutions; please do not compare them with paid commercial solutions. You know what I mean.

![](/img/20241014-17.jpg)

Setting out in 2025.
