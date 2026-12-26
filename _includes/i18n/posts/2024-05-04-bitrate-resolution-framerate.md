[Visit the 2img.ai site for more AI/AIGC information](https://2img.ai)
[Visit the personal tech blog: fuqifacai.github.io](https://fuqifacai.github.io)

Most illustrations in this article were generated for free with the WeChat mini program PhotoTalk.
![](/img/小程序码.png)

AIGC technical discussion group
![](/img/RA群永久二维码.png)

## Chapter 4: Bitrate, Resolution, and Frame Rate



## Resolution,

refers to how many pixels of the screen an image occupies. The higher the pixel density in the image, the higher the image resolution. For real-time communication, the default image resolution is generally set to 640×480 or 640×360. If the resolution is lower than that, the image contains too little information — essentially only a face can be seen — and the result will be poor. In addition, resolution also indicates the maximum upper bound of image clarity.

## · Frame rate,

refers to the number of frames (images) a video plays per second. The more frames played, the smoother the video. Animated films and movies generally have a frame rate of 24 frames per second or higher, and HD video has a frame rate of 60 frames per second or higher. For real-time communication video, 15 frames per second is a dividing line: when the frame rate is below 15 frames per second, most people will feel that the video quality is poor and that stuttering is severe.

## · Bitrate,

refers to the size of the data stream per second after the video is compressed. In principle, the larger the resolution, the larger the bitrate. If a large resolution is paired with a small bitrate, a large amount of image information was discarded during video encoding, which means the image cannot be fully restored during decoding and distortion results. We can therefore conclude: at the same resolution, a larger bitrate gives better fidelity and a clearer image. Of course, bitrate is limited here: after a certain threshold (MOS=5), an even larger bitrate no longer has meaning.

This MOS chart represents the relationship between bitrate and image resolution.
![Chapter 4: Bitrate, Resolution, and Frame Rate](https://www.shxcj.com/wp-content/uploads/2024/09/image-588.png)
