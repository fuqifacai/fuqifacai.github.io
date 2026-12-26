[Visit the 2img.ai site for more AI/AIGC information](https://2img.ai)
[Visit the personal tech blog: fuqifacai.github.io](https://fuqifacai.github.io)

Most illustrations in this article were generated for free with the WeChat mini program PhotoTalk.
![](/img/小程序码.png)

AIGC technical discussion group
![](/img/RA群永久二维码.png)

## Chapter 2: Overall Streaming Architecture



## Overall architecture diagram

![Chapter 2: Overall Streaming Architecture](https://www.shxcj.com/wp-content/uploads/2024/09/image-571.png)

## Overall enterprise deployment diagram

![Chapter 2: Overall Streaming Architecture](https://www.shxcj.com/wp-content/uploads/2024/09/image-572-1024x471.png)

## Composition and evolution of the overall components

![Chapter 2: Overall Streaming Architecture](https://www.shxcj.com/wp-content/uploads/2024/09/image-573-1024x834.png)

## Hardware environment

<table class="has-fixed-layout"><tbody><tr><td><strong>Device</strong></td><td><strong>Parameter requirements</strong></td></tr><tr><td><strong>CPU</strong></td><td>Intel i7 6th generation or later</td></tr><tr><td><strong>RAM</strong></td><td>8 GB or more, 16 GB recommended</td></tr><tr><td><strong>GPU</strong></td><td>NVIDIA 970 or later</td></tr></tbody></table>

## Software environment

+   Windows 7 or later, Windows 10 recommended, Windows Server 2012
+   64-bit systems only
+   Qinglong SignalServer

## Notes

+   The Qinglong system is based on network transport. Firewall, port-opening, and similar policies may need to be enabled. Please work with the relevant maintenance engineers to ensure that port communication is normal and that the network path performs well under jitter, packet loss, delay, and similar conditions.

## Advantages of the streaming technology

The current streaming technology has the following advantages

1.  Cross-platform support: Windows, Mac, Linux (Debian), Android, iPhone
2.  No plugin installation or runtime
3.  Multi-browser support, including mainstream browsers such as Google Chrome, Firefox, and Apple Safari
4.  One-click deployment and configuration. Supports quickly deploying C/S applications to a B/S model
5.  Rich configuration options, supporting private and public clouds. Can be deployed on a LAN or WAN.
6.  Transmitted data is encrypted by protocol, and end-to-end encryption is supported.
7.  Supports quickly porting heavy 3D applications, digital twins, and similar applications to the web platform
8.  Built-in encoding methods such as VP8, VP9, and H264, with GPU CUDA hardware acceleration
9.  Supports an additional custom data channel for transmitting data
10.  Supports 1-to-1, 1-to-many, and many-to-many client-server schemes
11.  Provides extra parameters and REST APIs for secondary development

## Specific technical metrics:

### Recommended image resolution / frame rate / bitrate / bandwidth [based on the H264 encoder]

<table class="has-fixed-layout"><tbody><tr><td></td><td><strong>Image resolution</strong></td><td><strong>FPS</strong></td><td><strong>Recommended network bandwidth</strong></td><td><strong>H264 hardware encoder recommended bitrate Medium</strong></td><td><strong>Recommended bitrate Low</strong></td><td><strong>Recommended bitrate High</strong></td></tr><tr><td>1</td><td>720P 1280X720</td><td>30</td><td>3~5Mbps</td><td>2500 Kbps</td><td>1500 Kbps</td><td>4500 Kbps</td></tr><tr><td>2</td><td>1080P 1920X1080</td><td>30</td><td>5~7Mbps</td><td>4500 Kbps</td><td>2500 Kbps</td><td>8500 Kbps</td></tr><tr><td>3</td><td>2K 2560*1440</td><td>30</td><td>10Mbps</td><td>8000 Kbps</td><td>4500 Kbps</td><td>16000 Kbps</td></tr><tr><td>4</td><td>4K 3840*2160</td><td>30</td><td>20Mbps</td><td>16000 Kbps</td><td>8000 Kbps</td><td>32000 Kbps</td></tr></tbody></table>

### Recommended impact of encoding method / frame rate / resolution [industry rules of thumb]

<table class="has-fixed-layout"><tbody><tr><td><strong>Aspect</strong></td><td><strong>Impact</strong></td></tr><tr><td>Resolution impact</td><td>When resolution doubles, the compression ratio is expected to increase by about 15%</td></tr><tr><td>Bandwidth</td><td>Recommended network bandwidth = bitrate * 1.6</td></tr><tr><td>Frame rate impact</td><td>When frame rate doubles, the compression ratio is expected to increase by about 50%</td></tr><tr><td>Encoding impact</td><td>From H.264 to H.265, and from H.265 to H.266, the compression ratio is expected to increase by about 30% in each step</td></tr></tbody></table>



### Related recommendations
