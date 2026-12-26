FFMPEG is extremely powerful, and adding a watermark is really convenient

When running ffmpeg commands, make sure the environment variable or the current environment can call the ffmpeg.exe command directly

My personal approach is to put FFMPEG’s executable files in a directory and add that directory to the system environment variables. That way it can be called anytime, anywhere.

[Visit the personal tech blog: fuqifacai.github.io](https://fuqifacai.github.io)

Most illustrations in this article were generated for free with the WeChat mini program PhotoTalk.
![](/img/小程序码.png)

AIGC technical discussion group
![](/img/RA群永久二维码.png)

## 1 The simplest watermark

`
ffmpeg -hide\_banner -i src.mp4 -i watermark.png -filter\_complex “overlay=x=0:y=0” target.mp4 -y
`

Explanation of the important parameters in the command above

+   src.mp4 the original video
+   watermark.png the watermark image you want to display
+   target.mp4 the output video after the watermark is added
+   x=0:y=0 place the watermark at x=0, y=0 in the upper-left corner of the video

The result is as follows

![How to Add a Watermark to a Video with FFmpeg](https://www.shxcj.com/wp-content/uploads/2025/02/e7418b3f-1c2f-46ed-bc82-f307eeb29856.png)

More control:

The command below places the watermark 10 pixels in from the lower-right corner of the video
`
ffmpeg -i src.mp4 -i watermark.png -filter\_complex “overlay=W-w-10:H-h-10:alpha=0.5” target.mp4
`
Here W and H are the width and height of the video frame, and w and h are the width and height of the watermark image respectively.

alpha=0.5 means the watermark opacity is set to 0.5.

## 2 Rotating watermark
`
ffmpeg -i src.mp4 -loop 1 -i watermark.png -lavfi “\[1:v\]format=rgba,rotate=’PI/2\*t:c=0x00000000:ow=hypot(iw,ih):oh=ow'\[out\];\[0:v\]\[out\]overlay=10:10” -shortest target.mp4 -y
`
Explanation of the important parameters in the command above:

+   Adjust the watermark width and height: use the Pythagorean theorem to calculate the diagonal length of the image (`hypot`), and set that value as the watermark width and height. That way, no matter how the image rotates, it will not exceed the set width and height, and part of the image will not be lost
+   Convert the pixel format of the displayed image to rgba; the final a stands for transparency. In this way, the effect of `c=0x00000000` is to make the background after the image is rotated white and fully transparent, so it will not cover the video
+   \-loop 1 loop
+   overlay=10:10 watermark position

![How to Add a Watermark to a Video with FFmpeg](https://www.shxcj.com/wp-content/uploads/2025/02/6ba86f16-e388-4704-afba-bc1181a0da2d.png)

## 3 More watermark behavior control and presentation

Some further control behaviors are

+   Changes to the watermark itself
+   Changes to the watermark display time
+   Changes to the watermark position

## **Changes to the watermark itself**

Method 1: Use a moving GIF image and keep looping it. `ffmpeg -hide_banner -i src.mp4 -ignore_loop 0 -i watermark.gif -filter_complex overlay -shortest target.mp4 -y`

The second solution is to use the movie filter, which likewise makes the GIF loop. Although this approach is a bit more complex, it supports video watermarks. The command is as follows:
 `ffmpeg -hide_banner -i src.mp4 -vf "movie=watermark.gif:loop=0,setpts=N/FRAME_RATE/TB[out];[0:v][out]overlay=x=main_w-overlay_w:y=0" -shortest target.mp4 -y`
  Two places in the command above are especially important:

+   `loop=0,setpts=N/FRAME_RATE/TB` : set the watermark GIF to loop infinitely
+   `-shortest` : set the duration of the output file to the duration of the first video file. If you do not set this, you will find that the command keeps running and never stops, because the GIF loop is infinite

In this way the GIF / short video will keep playing without stopping.

Of course, if you want the watermark to play once and then stop, set `eof_action` above to `pass`, as follows: `ffmpeg -hide_banner -i src.mp4 -i watermark.gif -filter_complex "overlay=x=0:y=0:eof_action=pass" target.mp4 -y`

Of course, if the video starts playing immediately and the watermark plays only once, a short watermark may pass by without being noticed. In that case you can set a delay before the watermark appears, using the `-itsoffset` option, as follows: `ffmpeg -hide_banner -i src.mp4 -itsoffset 3 -i watermark.gif -filter_complex "overlay=x=0:y=0:eof_action=pass" target.mp4 -y` In this way, the watermark appears only after the video has played for 3 seconds.

## **Changes to the watermark display time**

#### **Set the watermark display duration**

`ffmpeg -hide_banner -i src.mp4 -i watermark.png -filter_complex "overlay=enable='lte(t,5)'" target.mp4 -y` The command above does this: show the watermark for only 5 seconds, then hide it after 5 seconds.

#### **Set the watermark display time range**

`ffmpeg -hide_banner -i src.mp4 -i watermark.png -filter_complex "overlay=enable='between(t,5,10)'" target.mp4 -y` The command above does this: show the watermark during the 5–10 second range of the video

#### **Make two watermarks appear in turn**

`ffmpeg -i src.mp4 -i doggie1.png -i watermark.png -filter_complex "overlay=enable='lte(mod(t,10),4)',overlay=enable='gt(mod(t,10),6)'" target.mp4 -y` The command above does this: the first watermark is shown for 4 seconds and then disappears; 2 seconds later the second watermark is shown for 4 seconds and then disappears.

## **Changes to the watermark position**

#### **Make the watermark move to the right over time**

`ffmpeg -i src.mp4 -ignore_loop 0 -i watermark.gif -lavfi "overlay=x=t*20" -shortest target.mp4 -y` The command above does this: move the watermark 20 pixels to the right every second until it disappears.

#### **Make the watermark move from left to right every 10 seconds until it disappears**

`ffmpeg -i src.mp4 -ignore_loop 0 -i watermark.gif -lavfi "overlay=enable='mod(t,10)':x='100*mod(t,10)-w'" -shortest target.mp4 -y`

## 4 Adding a mosaic

If you need to add a mosaic to a video or image, you can use the boxblur filter. This filter blurs a specified region, thereby achieving a mosaic effect.

`ffmpeg -i src.mp4 -filter\_complex “\[0:v\]boxblur=20\[blur\];\[blur\]crop=200:200:300:300,boxblur=20\[cropped\];\[0:v\]\[cropped\]overlay=300:300” target.mp4`

Here `\[0:v\]boxblur=20\[blur\]` means blur the video frame with a blur radius of 20 pixels and save it as an intermediate variable blur. `\[blur\]crop=200:200:300:300,boxblur=20\[cropped\]` means crop the blurred video frame, keeping only the region whose upper-left starting coordinates are (300, 300) and whose width and height are 200, blur it again, and save it as an intermediate variable cropped.

Finally, use the overlay filter to composite the original video and the cropped mosaic frame together

## 5 Removing a watermark

If a watermark or mosaic in a video cannot be removed with software tools, you can add another layer on top of the video to cover those areas.

Prepare the layer you want to add. It can be an image, a piece of text, another video, and so on.

Enter the following command on the command line:

`ffmpeg -i src.mp4 -i watermark.png -filter\_complex “\[0:v\]\[1:v\] overlay=x=W-w-10:y=10” -c:a copy target.mp4`

`\[0:v\]\[1:v\]` means use the input file and the layer file as the two inputs of the filter chain. overlay=x=W-w-10:y=10 means use the overlay filter to add the layer at the specified position on the video frame. Here (x, y) is the distance from the upper-left corner of the layer to the upper-left corner of the video frame, and W and w are the widths of the video frame and the layer respectively. -c:a copy means keep the audio stream in the video file.

If you have any questions, please scan the QR code to join the technical discussion group and explore more AIGC capabilities

A vast library of AI knowledge; let’s all take off together. Technical discussion group

[![How to Generate a Simple Digital Human Video from a Photo - A Step-by-Step Tutorial](https://www.shxcj.com/wp-content/uploads/2025/01/d71f77e9-14cb-4b05-9f78-964ead8ff787.png)](https://www.shxcj.com/wp-content/uploads/2025/01/d71f77e9-14cb-4b05-9f78-964ead8ff787.png)

AIGC training camp official account

[![How to Generate a Simple Digital Human Video from a Photo - A Step-by-Step Tutorial](https://www.shxcj.com/wp-content/uploads/2025/01/a7bbe03c-0530-40f9-830b-f3ab7c301a10.png)](https://www.shxcj.com/wp-content/uploads/2025/01/a7bbe03c-0530-40f9-830b-f3ab7c301a10.png)
