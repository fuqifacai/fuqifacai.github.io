[Visit the 2img.ai site for more AI/AIGC information](https://2img.ai)
[Visit the personal tech blog: fuqifacai.github.io](https://fuqifacai.github.io)

Most illustrations in this article were generated for free with the WeChat mini program PhotoTalk.
![](/img/小程序码.png)

AIGC technical discussion group
![](/img/RA群永久二维码.png)

I recently started using the blog feature on Github.io, and it is excellent.
However, I accidentally ran into a pitfall where images disappeared. I am recording it here so others can avoid it.
We know that Windows is case-insensitive. Therefore, image files committed to Git can be correctly recognized and previewed in Markdown whether the extension is png or uppercase PNG.
But Linux is case-sensitive.
So if, in a Windows environment, you wrote xxxx.PNG in Markdown while the actual image is xxxx.png, everything looks fine locally on Windows, but the image cannot be seen on github.io (because, obviously, github.io runs on some kind of Linux server behind the scenes).
Therefore, you need to be especially careful to make sure the case of every file name and file extension is correct.
Of course, if you write Markdown on Linux or Mac, this situation will not occur.


I have recently been writing a large number of technical articles. Along the way I still like to intersperse some attractive illustrations, which makes the reading feel less tiring.
So I developed a WeChat mini program, PhotoTalk. Since it has a free quota anyway, using a few nice images in every article makes the result much better.
![](/img/20241231-2.png)
