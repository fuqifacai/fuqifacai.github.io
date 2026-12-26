[Visit the 2img.ai site for more AI/AIGC information](https://2img.ai)
[Visit the personal tech blog: fuqifacai.github.io](https://fuqifacai.github.io)

Most illustrations in this article were generated for free with the WeChat mini program PhotoTalk.
![](/img/小程序码.png)

AIGC technical discussion group
![](/img/RA群永久二维码.png)


## What is WebRTC

WebRTC (Web Real-Time Communication) is a browser-based technology for real-time multimedia communication. It is designed to give web browsers real-time communication capabilities. By encapsulating those capabilities and exposing them to web application developers as JavaScript APIs, it lets developers quickly build browser-based real-time audio and video applications with HTML tags and JavaScript APIs, without relying on any third-party plugins. The technology turns the web browser into a general-purpose platform for real-time audio, video, and data communication across all user devices, such as mobile smart terminals and personal computers. Before WebRTC, multimedia communication services in web browsers were built on specific browser plugins (such as Adobe Flash Player), because the HTTP protocol that browsers rely on is a connectionless protocol: the browser connects to the server, downloads a file, disconnects, and then displays the received file. As a result, the browser cannot exchange data with the server dynamically in real time. The connectionless nature of HTTP meant that services that need real-time communication (such as chat) could only be implemented by periodically accessing the server (that is, by polling). When user traffic increased, this approach consumed server resources heavily and seriously affected server performance.

As hardware and software platforms become increasingly diverse, the following problems stand out in multimedia applications based on browser plugins:

+   Higher R&D and maintenance costs for IT companies that build plugins and applications on top of those plugins
+   More development, testing, and maintenance work for plugin developers and for applications built on those plugins
+   Greater difficulty integrating technologies protected by copyright
+   4) Greater difficulty persuading users to install plugins.

Currently, WebRTC is standardized jointly by the IETF (Internet Engineering Task Force) and the W3C (World Wide Web Consortium). The IETF defines the Internet protocol standards for WebRTC, a body of work also known as RTCWeb (Real-Time Communication in Web-browsers).

The W3C is responsible for defining the client-side JavaScript API standards for WebRTC. Companies currently involved in defining these technical standards mainly include Cisco, Microsoft, Google, and Ericsson. Microsoft, in order to expose shortcomings in the existing WebRTC work and thereby push it forward, proposed another form of WebRTC, namely CU-RTC-Web (Customizable, Ubiquitous Real Time Communication over the Web).

### **System composition**

WebRTC provides a unified real-time multimedia communication platform for heterogeneous systems by integrating the following functions into existing browsers: session management, audio engine, video engine, and network transport. At the same time, WebRTC provides web developers with Web APIs (that is, JavaScript APIs) for building web-based audio and video applications, and provides browser vendors with the WebRTC Native C++ API used to implement the function set behind the Web APIs (as shown in Figure 1). In this chapter, we first introduce the component modules of WebRTC; second, we introduce the WebRTC APIs; and finally, we introduce the correspondence between the component modules and the APIs. **2.1 Component modules** A. Session management Session management in WebRTC is also called abstract signaling. The role of abstract signaling is to separate specific business logic from signaling control, so that it can adapt to signaling control across a wide range of web applications. Session management can be implemented in two ways: one is the browser-centric approach ROAP (RTCWeb Offer/Answer Protocol), and the other is the JavaScript-centric approach JSEP (Javascript Session Establishment Protocol). The former has the advantage that it can be implemented directly on existing protocol stacks; the disadvantage is lower flexibility and no support for proprietary protocols. In addition, integrating too many protocol stacks into the browser would make the browser “bloated.” The latter has the advantage of high flexibility and can apply to many protocols. To improve the generality of session management and to simplify it, the W3C, after multiple rounds of discussion, ultimately adopted JSEP (JavaScript Session Establishment Protocal) for session management. B. Audio engine The audio engine is responsible for audio processing from the microphone to the network side, and from the network side to the speakers. Its functions mainly fall into two parts: audio encoding/decoding and sound processing. For audio encoding and decoding, WebRTC mainly uses two speech coding formats, iSAC (internet Speech Audio Codec) and iLBC (internet Low Bitrate Codec), to encode speech in wideband and narrowband environments respectively. For sound processing, WebRTC mainly includes echo cancellation, error concealment, and noise reduction, which reduce the impact of network jitter and packet loss on sound quality and keep audio delay as low as possible. C. Video engine The video processing engine is responsible for video processing from the camera to the network side, and from the network side to the screen. It mainly includes video encoding/decoding and image processing. For video encoding and decoding, WebRTC currently mainly uses VP8 technology (VP9 will also be integrated into WebRTC in the future), which allows WebRTC to provide higher-quality video in lower-bitrate environments. For image processing, WebRTC mainly includes jitter buffering and image enhancement, which reduce noise in images captured by the camera. D. Network transport Network transport is responsible for encrypting captured audio and video data, traversing firewalls, and transmitting the data. WebRTC transmits captured audio and video data encrypted with the SRTP protocol, ensuring security during transmission. In addition, WebRTC uses protocol stacks such as STUN, TURN, and ICE to traverse firewalls or NAT in VoIP networks. STUN can handle most NAT traversal problems; TURN is an enhanced version of the STUN protocol, specifically used to handle symmetric NAT traversal; ICE is a framework that integrates STUN and TURN, providing reliable services for VoIP or video-call configuration and media transport.

![Chapter 1: Introduction to the WebRTC Framework](https://www.shxcj.com/wp-content/uploads/2024/09/image-570.png)

**Figure 1 Overall WebRTC architecture**

**2.2 Encapsulated APIs** WebRTC encapsulates the functions involved in capturing audio and video data from devices through to network transport into the following three main APIs: MediaStream, PeerConnection, and DataChanel. MediaStream (that is, getUserMedia) represents acquired media data, such as audio and video streams from a microphone and camera. PeerConnection represents a connection between two browsers. DataChannel represents a bidirectional data channel between two nodes. It is worth noting that, because WebRTC standardization is not yet complete, the names of these APIs currently differ slightly across browsers and across versions of the same browser. For example, PeerConnection is called mozRTCPeerConnection on Firefox, and webkitRTCPeerConnection on the current version of Chrome.

**2.3 Relationship between modules and APIs** In this section, we explain the relationship between WebRTC’s component modules and the encapsulated JavaScript APIs through how WebRTC works. Figure 2 is a schematic of how WebRTC works. In Figure 2, there are two browsers that integrate WebRTC, one signaling server, and one STUN/TURN server. The browsers access a WebRTC-based web application. The signaling server parses signaling for the web application. The STUN/TURN server performs NAT or firewall traversal for the web application so that a communication connection can be established between the two clients. The specific workflow is as follows: first, both parties using the web application send call and answer requests to the signaling server through the PeerConnection API; then, the STUN/TURN server traverses the firewalls and NAT of both calling parties; after that, MediaStream captures audio and video data through the audio and video engines; finally, the web application sends the captured audio and video data to DataChanel and transmits it using the RTP/SRTP protocols.

![Chapter 1: Introduction to the WebRTC Framework](https://www.shxcj.com/wp-content/uploads/2024/09/image-568.png)

**Figure 2 Relationship between WebRTC component modules and the encapsulated JavaScript APIs**

**2.4 Application scenarios** WebRTC audio and video applications can be divided, by the number of connected clients, into one-to-one mode and multi-party mode. At the same time, for WebRTC to grow quickly, it must interconnect seamlessly with traditional networks such as SIP, XMPP, and PSTN. A. One-to-one mode This is the simplest application mode. The example used above in Figure 2 to explain the relationship between WebRTC modules and APIs is a one-to-one mode. The working principle of this mode is described as follows. First, the WebRTC-based web application performs signaling parsing through a web server. Then, each browser sends locally captured audio and video data to the peer browser. Finally, each browser processes and displays both local and remote multimedia data.

![Chapter 1: Introduction to the WebRTC Framework](https://www.shxcj.com/wp-content/uploads/2024/09/image-566.png)

**Figure 3 One-to-one mode** B. Multi-party mode Compared with one-to-one mode, multi-party mode is more complex. Unlike one-to-one mode, each browser broadcasts locally captured audio and video data to all other browsers (as shown in Figure 4(a)). Because of limits on terminal processing power, battery life, and network bandwidth, WebRTC currently supports at most six people using audio and video services at the same time. To lift the limit that terminal capacity places on the number of participants in WebRTC multi-party mode, some companies (for example Intel) currently provide MCU media control units for specific WebRTC applications. The MCU is responsible for transcoding audio and video in different formats and for combining the audio and video streams in multi-party mode before broadcasting them to each terminal. The workflow of MCU-based multi-party mode is shown in Figure 4(b).

![Chapter 1: Introduction to the WebRTC Framework](https://www.shxcj.com/wp-content/uploads/2024/09/image-569.png)

**Figure 4 (a) Native WebRTC multi-party communication mode, (b) MCU-based multi-party communication mode.** C. Interworking between WebRTC and existing networks Real-time communication services had already developed substantially before WebRTC appeared. Therefore, WebRTC needs to interconnect seamlessly with existing real-time communication services in order to grow quickly. To interconnect seamlessly with traditional real-time communication services, vendors have developed corresponding gateway devices based on WebRTC and existing real-time communication services, such as servers corresponding to SIP/XMPP and PSTN (Public Switched Telephone Network) gateways. The gateway is responsible for adapting signaling between web applications accessed through a browser and existing real-time communication applications accessed through traditional clients, and even for converting between multimedia formats. The specific business logic is shown in Figure 5.

![Chapter 1: Introduction to the WebRTC Framework](https://www.shxcj.com/wp-content/uploads/2024/09/image-567.png)

**Figure 5 Interworking between WebRTC and existing networks**

### **Development and impact of WebRTC**

**3.1 Development** First, the browser built into Android and mainstream web browsers on personal computers (for example Chrome, Firefox, and Opera) already support WebRTC. According to Dialogic’s 2013 “WebRTC Impact Survey” report, in 2013 Android’s market share among mobile smart terminals was 69%; the three mainstream web browsers Chrome, Firefox, and Opera had a combined market share of 39% on personal computers. In addition, other web browsers (for example Maxthon) will also support WebRTC. Therefore, WebRTC will be deployed quickly on everyday devices (that is, mobile smart terminals, personal computers, and so on). Second, because WebRTC is essentially a browser-based real-time communication technology, it will first be applied in the IM (Instant Messenger) field. Because IM applications are usually used on social networks, WebRTC can be adopted quickly by users by relying on the small-world network property of social networks (that is, although most nodes in such a network are not connected to each other, most nodes can be reached from one another in a few steps — excerpted from Wikipedia). Based on these two points, the deployment and use of WebRTC technology will grow explosively.

**3.2 Impact** The rapid spread of WebRTC technology will have a huge impact on many existing fields. First, the existing VoIP business field will be affected. We are currently living through an era of hardware diversification, such as the rise of wearable devices. This will promote the emergence of operating systems adapted to new devices and increase the fragmentation of existing operating systems. The heterogeneity and complexity of operating systems therefore sharply increase the complexity and cost of developing, updating, and maintaining VoIP applications. As WebRTC is integrated into browsers, web-based real-time communication applications can be developed quickly with HTML tags and JavaScript APIs, avoiding duplicate development caused by operating-system heterogeneity and the maintenance costs and inconvenience caused by version upgrades. This will lead existing application developers to shift from plugin-based or native VoIP application models to web application development with WebRTC, and in turn cause ordinary users of existing VoIP applications to migrate to browser-based web applications. Customer service and online education, which involve VoIP services, are currently paying close attention to applying WebRTC technology in their own fields. Second, existing IM applications have large user bases, and derivative applications built on those IM applications form ecosystems. These IM applications and the ecosystems they form are trying to replace the browser as the internet entry point. This phenomenon is even more pronounced on mobile smart terminals. However, as described above, the deployment and use of WebRTC technology will grow explosively, which will lead IM applications to become IM web applications and users to migrate to IM web applications. Therefore, the ecosystems built on existing IM applications will be broken. Existing IM applications and their ecosystems will have to adjust their positioning accordingly to adapt to the new technical environment. At the same time, the spread of WebRTC will bring regulatory and security issues for enterprises. Some companies currently block the ports of IM applications (such as QQ and Skype) inside the company, to prevent security problems caused by employees’ careless use of audio and video tools at work. New IM web applications based on WebRTC look no different from ordinary web pages, so they are hard to detect. This creates a major hidden risk for enterprise regulation and security. Next, the presentation form and business model of smart TVs will be greatly affected. Smart TVs currently mainly include a smart operating system and a display device. The main services on smart TVs are also mainly live and on-demand playback of multimedia sources. As WebRTC spreads and a large number of IM web applications appear, smart TVs will very likely include a camera natively. At the same time, video conferencing will become a main service of smart TVs, just as live and on-demand playback of multimedia sources is today. Next, as mentioned above, because of limits on the audio and video formats WebRTC supports, and because of the optional mesh structure WebRTC uses in multi-party video sessions (currently six people), new service providers will emerge. These providers mainly offer 1) conversion between different video codecs; 2) combining and broadcasting video streams in multi-party sessions. Current service providers and products include Dialogic’s PowerMedia XMS 2.1 and Intel’s Collaboration Service for WebRTC. Finally, web browsers that integrate WebRTC will further change the traditional landscape of applications, web browsers, and operating systems. The web browser will become a platform between the operating system and web applications, further paving the way for the spread of web operating systems. Browsers that include WebRTC will further consolidate their position as the internet entry point — in recent years, super apps (for example WeChat) have tried to become the internet entry point through their large user bases and the derivative applications developed on top of them. The web browser and its web applications will become an ecosystem. Development of high-performance browsers will become the next competitive hotspot. And browser security issues will become even more prominent.

## Related licensing

In the process of software development and use, if commercial activity is involved you need to pay careful attention to its license. The good news is that you can use it in commercial products with confidence. The details are as follows:

The license type of webRTC is the Apache 2.0 license

Google has a dedicated page introducing the license. The address is: [https://webrtc.org/support/license](https://webrtc.org/support/license)

## Other places to get knowledge:

A fundamentals site on GitHub

https://github.com/RTC-Developer/WebRTC-knowledge-base

Official samples

https://webrtc.github.io/samples

The official website for the China region, which can be considered a site with relatively more Chinese-language material

This person has written a particularly large number of samples

https://github.com/muaz-khan/WebRTC-Experiment

## Existing commercial products

Once we have a complete understanding of the basics of WebRTC, users or companies care more about what they can do with it. What products can be built? Can it improve enterprise efficiency, or can it be used to create a strong product?

Below we list some commercial products that major companies have built on top of the WebRTC framework.

Tencent TRTC

https://cloud.tencent.com/product/trtc

ToDesk, a very popular remote-control application

https://www.todesk.com

Google Meet

https://meet.google.com

Microsoft Teams

https://www.microsoft.com/en-us/microsoft-teams/group-chat-software

Besides these very well-known products, many other products in more specialized industries also use it to a greater or lesser extent.

Social and communication applications

**Facebook Messenger**: Integrates WebRTC to provide video calling.

**WhatsApp Web**: Uses WebRTC in its web version for real-time audio and video calls.

**Signal**: A privacy-focused instant messaging application that uses WebRTC for end-to-end video calls.

Customer support and service

**LiveChat**: Provides real-time chat and video support, using WebRTC technology for video communication.

**Zendesk**: A customer-service tool that integrates WebRTC and can perform video chat and screen sharing.

Education and online training

**Coursera**: Some courses and online training use WebRTC technology for real-time discussion and teaching.

**Kaltura**: A video platform that provides real-time video teaching and interaction, implemented with WebRTC technology.

Developer tools and platforms

**Twilio**: A platform that provides WebRTC APIs, allowing developers to create custom audio and video calling features.

**Agora.io**: Provides APIs and SDKs for real-time communication services, based on WebRTC technology.

Games and entertainment

**Twitch**: Uses WebRTC technology in its interactive live-streaming features.

**Discord**: Although it mainly uses its own technology, it also integrates WebRTC in some features.

Healthcare

**Doxy.me**: A WebRTC-based telemedicine platform that allows doctors and patients to conduct video consultations
