[Visit the 2img.ai site for more AI/AIGC information](https://2img.ai)
[Visit the personal tech blog: fuqifacai.github.io](https://fuqifacai.github.io)

Most illustrations in this article were generated for free with the WeChat mini program PhotoTalk.
![](/img/小程序码.png)

AIGC technical discussion group
![](/img/RA群永久二维码.png)

I recently needed to look up the corresponding city location from an IP address. I searched some web materials, and the results were poor, especially on CSDN. Not only was the article quality low and a lot of time wasted, the code was unusable. There were also all kinds of restrictions. So after updating the usage method in this article, I will not publish it on CSDN either.

Let’s get straight to it.

Note: The screenshots/illustrations in this article were made with the WeChat mini program PhotoTalk. Thanks to that software for its free support. AI course university hall [2img.ai](https://2img.ai/)

![How to Use IP2Region in C# to Look Up the Location of an IP Address](https://www.shxcj.com/wp-content/uploads/2025/01/aab8aff8-f21e-43f2-a265-2b2d723638c5.jpg)

## What is IP2Region

The official main introduction is:

ip2region is an offline IP address location library and IP location data management framework, with query efficiency at the 10-microsecond level, and it provides `xdb` data generation and query client implementations for many mainstream programming languages.

## Step 1 Find the IP library IP2Region

The address of this library: https://github.com/lionsoul2014/ip2region

You can download the full library and use the ip2region.xdb file in the data directory

You can also download it directly from https://github.com/lionsoul2014/ip2region/tree/master/data/ip2region.xdb

This is the most essential offline IP library, and you will need it in your code later. Put it somewhere on your disk.

## Step 2 Use it in C# code

First, in Visual Studio’s package manager, install the dependency package directly by running the following command

Install-Package IP2Region.Net

The code directly

using IP2Region.Net.Abstractions;

using IP2Region.Net.XDB;

ISearcher searcher = new Searcher(CachePolicy , “the full path of the XDB file you downloaded in step 1”);

String location=searcher.Search(“your IP address, for example 10.10.9.9”);

The final effect in our DEMO is as follows

![How to Use IP2Region in C# to Look Up the Location of an IP Address](https://www.shxcj.com/wp-content/uploads/2025/01/afb79d9e-f9fd-4344-b4c0-5c4f8c3a2507.png)

Very convenient, efficient, and fast.

For more about generating the address data, adding data, and more query details,

you can visit the official site directly for more information:

https://github.com/lionsoul2014/ip2region

If you have any questions, please scan the QR code to join the technical discussion group and explore more AIGC capabilities

![How to Use IP2Region in C# to Look Up the Location of an IP Address](https://www.shxcj.com/wp-content/uploads/2025/01/e8ae4ed4-a96e-4d10-891a-2ae3e3cf0621.png)

A vast library of AI knowledge; let’s all take off together. Technical discussion group

AIGC training camp official account

![How to Use IP2Region in C# to Look Up the Location of an IP Address](https://www.shxcj.com/wp-content/uploads/2025/01/475923fa-49af-49d5-ab13-87384166d161.png)
