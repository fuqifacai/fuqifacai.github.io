[Visit the 2img.ai site for more AI/AIGC information](https://2img.ai)
[Visit the personal tech blog: fuqifacai.github.io](https://fuqifacai.github.io)

Most illustrations in this article were generated for free with the WeChat mini program PhotoTalk.
![](/img/小程序码.png)

AIGC technical discussion group
![](/img/RA群永久二维码.png)

## Overview

PhotoTalk is an AIGC WeChat mini program product we have been building as a startup recently. It focuses on using AI capabilities to empower self-media bloggers, traffic stars, individual users, and others, with illustrated AIGC content and digital-human capabilities in various forms, so that everyone can enjoy the efficiency gains and capability boosts of the AI era.

Starting a business is hard. This product is still in operation. As the product manager, this article aims to reveal the startup lessons and the details of how we designed and developed the product, in the hope of giving many founders some reference and ideas.

You can search in WeChat directly, or visit [2img.ai](https://www.2img.ai/) for more AIGC materials. The illustrations, videos, and other content in this article were all generated for free with the PhotoTalk WeChat mini program.

Members of our product R&D team come from Tencent, Activision Blizzard, Youzu, Kingnet, Garena, and others. Well-known product credits include Thunder Assault, Tiantian Kupao, Free Fire, Call of Duty, Xiaoxiaole, and more. However, the downturn in the game industry and the rise of the AI industry forced us to turn toward AI. Of course, if you have any ideas about making games or WeChat mini games, you can contact us at any time.

The product has been live for a little over a month so far, with more than 500 cumulative users, and a stable daily volume of visits and creations. The team is pleased with data and user feedback that exceeded expectations; at least in the early stage we thought traffic would be almost 0. For us starting from zero, the current situation can already be considered above expectations.

First, a funny result, which we call "Girlfriend's Apology"


<video src="https://www.shxcj.com/wp-content/uploads/2025/01/2025011502513689.mp4" controls="controls" width="512" height="512"></video>
## Why we built this product

When our team decided to enter the self-media direction, DaoTingTuShuo was in fact our first AIGC product. We named it PhotoTalk. At the time a few of us developed it together for 3 months and produced a pretty good product.

In early 2024 we decided to keep developing a second version. The team discussed the second-version product for a long time. The overall direction was to build this kind of cloud SD service platform, but a small team did not want to take on something that large at the start, and we also felt an SD platform was too technical and very unfriendly to ordinary users. So the short-term goal was adjusted, and it became the current prototype of an AIGC mini program. We will keep evolving this product to reach our medium- and long-term platform AIGC goal.

![PhotoTalk Listen and Draw: No Regrets in a Product Startup](https://www.shxcj.com/wp-content/uploads/2025/01/baf8dc1d-f95f-4573-9a3b-60648cac2cde.jpg)

## How we started building this product

It is actually very hard for a small team to get results, so from the early stage we paid close attention to controlling cost and measuring the scale we could handle.

Fortunately, after 6 months of team effort, the official version of our second product came out very smoothly. Although we were a bit thin and simple on content and operations, at least on the product R&D and feature side it was complete and usable.

Overall quality was okay. After we pushed it out, in 2 months we accumulated several hundred users or more. However, in the AIGC direction there will be a lot of horizontal capability expansion from open-source frameworks such as SD/ComfyUI, which means we must keep moving forward, go deeper into building a more valuable product system, and have our own unique understanding and positioning. That is how we got **PhotoTalk Listen and Draw**. Because we did not want to stretch the product line too long, we continued using the previous mini program shell and related project content. Our internal product codename is PT3, meaning PhotoTalk3. So externally we promote and operate under PhotoTalk, and internally we keep advancing the product through modules in each minor version. From the current view, this design is reasonable and efficient. For a small team, concentrating all its strength on one direction is the rational choice.

Pushing product design documents and prototype design takes real craft. We still use Modao, and we use AIGC capabilities to produce a large amount of the art content we need. This forced our 3D modeler Riven to spend time learning SD and ComfyUI as well. There is no denying that the arrival of AIGC has put a large number of art careers in crisis. We believe this situation will very likely happen to developers, researchers, and people in every walk of life. If it is not kept in check, the future scene is hard to imagine. Of course we also hope we are being overly anxious and worrying too much.
<video src="https://www.shxcj.com/wp-content/uploads/2025/01/2025011502514817.mp4" controls="controls" width="512" height="512"></video>

## The pain of the product R&D process

In the product R&D process, frontend, backend, art, and product each cooperate with the others. Only deep, efficient collaboration can smoothly evolve even a very small product.

Fortunately, thanks to years of team accumulation, on workflow and efficiency-platform support we have a CTO-level backend platform master — Huoshen — who fully maintains and supports most of our business. In summary, the systems we found very helpful on the R&D side are:

1.  An efficient Git system to help us manage source code. This is the most core piece. It is based on our own internal CI/CD system. We did not consider external systems such as Github or GitCode, also to avoid a future situation where this would require payment.
2.  An efficient, rich, robust knowledge-base system. It supports us in product, documentation, design, workflow, meeting notes, team sharing, document review, and more. Although systems such as WeCom and Feishu can also help, building our own knowledge-base system is also a very important software support and asset platform for the team. WeCom and Feishu are not competitors, but supplements. In this way a small or medium team can also support the business, without progress being affected if these giants' products suddenly start charging. More importantly, we will not reinvent the wheel; this kind of system can be used as-is.
3.  An efficient server operations system. In this area we can use intranet tunneling, CDN, load balancing, Docker, and other components or platforms, so our services can be deployed/tested/operated at the lowest cost.
4.  A task management system. A team collaboration, task management, workflow system, and pipeline system are indispensable (I will not say more about CICD). We tried many Jira systems, Notion, and other collaboration systems, and none of them worked very well. Overall, what fits is best. Never mind whether it is high-end or very small.

![PhotoTalk Listen and Draw: No Regrets in a Product Startup](https://www.shxcj.com/wp-content/uploads/2025/01/92877711-86ac-428d-816c-6fa50a46e988.jpg)

Choosing the frontend and backend tech stack is also a major part of building the product. Nowadays there are many frameworks — uni-app, taro, various Vue frameworks — each with its own strengths. On the backend, do we go with Java Spring Struct, or take a swing with Python or Php, or stay torn between Go and traditional C++? In the end we chose Java, which runs relatively slowly, and the corresponding Spring framework as support, because for us the runtime is slow, but development is fast. The team's backend expert Jie is a Java specialist, and the frontend was fully handled by our full-stack development expert Unbeatable.

On the R&D path, product or management always thinks things are slow. In fact the content involved is truly a lot. Let me give examples:

1.  We need to maintain different server versions for the R&D/test environment and the production deployment. For the R&D environment and the test environment we also need different DB mappings and deployment strategies, plus data sync mechanisms and policies.
2.  Backend development first needs to design the corresponding backend API according to product behavior, then test it through with tools such as Postman, before handing it to frontend colleagues to call.
3.  When the frontend calls the API and pushes Feature content from the product design document, if a design gap is found, product still needs to update the more specific copy and feature design, and then the backend has to iterate and change the API before debugging can pass.
4.  Performance and concurrency issues: because the backend was tested blindly, and early on we had not yet connected, or rather a small team's product has no way early on to have efficient bot testing tools or methods, performance issues, concurrency issues, and queue load issues were all problems we only ran into after the real launch. That made operations, product, and frontend-backend joint debugging to locate problems a typical case.

Although I listed each role's task split individually, the hardest part in practice is collaborative work. In modern software systems this cannot be avoided. I remember when I took part in developing Thunder Assault, the original R&D team had more than 200 people together. On Call of Duty it was even several studios working in coordination. It truly achieved a global sync mode. It left a deep impression.

The most headache-inducing thing, though, is still rework. This is a phenomenon, and also a scene you can see in many funny short videos. Product asks R&D to change a feature; for various reasons the requirements have to change; R&D pulls out a knife, making it clear they do not want to change it; then product pulls out a gun and points it at R&D, and R&D happily agrees to make the change.

This joke also comes from a real work scene.

There are many reasons that lead to rework. I will list them roughly; perhaps we can try hard to avoid them, but fully avoiding them is hard.

1.  It may be that things were not thought through finely enough at the start; it may be that as behavior became more specific later, the design needed adjustment. That is reasonable. People with experience, or work that has gone through review, may do better, but review itself also slows the pace of progress, and this kind of overused process that only corrupt companies would push, our efficient small team does not need for now.
2.  From the development angle it cannot be implemented, and after negotiating with product it needs to be redesigned. In theory, at the early stage of designing project features, R&D has seen the design drafts. The reason this still happens is mainly the various strange situations and problems of the mini program framework, or of frontend frameworks, so R&D also did not foresee a pit here. This kind of technical risk cannot be fully ruled out.
3.  Different ideas: a product does not have only one product manager. Different product managers, and even the same person at different points in time, will have different ideas. Different design ideas on the team can easily send the product in different directions and toward different results. The R&D chaos caused in the process may be one of the most important reasons.

These 3 situations can be seen as triggered at different stages: early, middle, late, and future development of a project.

![PhotoTalk Listen and Draw: No Regrets in a Product Startup](https://www.shxcj.com/wp-content/uploads/2025/01/1353b52f-f9cf-436f-8369-e1ebff4ee2b6.jpg)

## Reflections from the product operations stage

After hard R&D and simple testing, we tried going live to test the waters.

We cannot say we are very professional at self-media playbooks. Through traffic promotion on some platforms, users at least came in. We also brought in a certain number of targeted users through a few small pipeline entries we maintained. For a startup team, it may not be possible to put a large amount of money into ads and traffic acquisition. At this point I think of the old days at the big company G, when our flagship product's monthly revenue exceeded 100 million, but ad spend was also almost 100 million — shiny on the surface, with little real profit.

We do not have several hundred million from investors in hand. We have to rely only on limited pipelines to see how much volume there actually is. That may also be the main reason we keep traffic channels. But over-relying on channels is not something we are happy to see.

In the weekly meetings afterward, what excited the team most was seeing the data at each stage, all kinds of charts and analysis. At those times the team's operations expert KAKA became an interesting figure. If the data was good in this period, everything looked pleasing; if the data did not hold a good state, or even got quite bad, we would feel the operations people had done nothing. Frankly, passing the buck is that easy.

Still, it feels as if a product's performance decides its life or death. Many of us even think that whether a product is good or bad is not 70 or 80 percent settled at the start of design, and is not already knowable halfway through R&D, but is decided in the operations stage. Perhaps that is because we have seen many mediocre products brought to life through operations, or perhaps because we cannot help being a bit restless.

Taking a step back, is there anything in the world whose result you know before you have done it? **What you learn from books is always shallow; to truly know a thing, you must practice it yourself.**

![PhotoTalk Listen and Draw: No Regrets in a Product Startup](https://www.shxcj.com/wp-content/uploads/2025/01/443e41f7-a8df-4e8c-87f6-ea77803350dc.jpg)

## Where we go next

After the stages of product design-R&D-testing-operations, the product is also fairly stable, and the user experience has improved a lot.

User feedback has grown, and suggestions for more product features have grown too. We can feel users' enthusiasm and the product's value. Every day we look at data on various operations platforms and analyze how to serve users better.

In any case this is a sense of achievement. At least, on this startup road, we have begun to walk a path of our own.

Finally, I want to thank every person on the team. You are all creators of this product. These years of moving forward together are days worth remembering. Thank you for this time, and thank you, each of you.

Finally, a beautiful image to wish everyone a lucky Year of the Snake in 2025.

![PhotoTalk Listen and Draw: No Regrets in a Product Startup](https://www.shxcj.com/wp-content/uploads/2025/01/58769dcf-4a68-4cce-a17f-b780998caeba.jpg)
