Earlier, when we were comparing and analyzing the capabilities of the various large models used in the Ollama framework, we briefly used the Deepseek-r1 model.

At the time it felt average. Perhaps more content was not shown. This article shows more usage results. And analyzes them together

### **Deepseek official open-source address:**

Github address: [https://github.com/deepseek-ai/DeepSeek-R1?tab=readme-ov-file](https://github.com/deepseek-ai/DeepSeek-R1?tab=readme-ov-file)

Personal tech blog: [fuqifacai.github.io](https://link.juejin.cn/?target=https%3A%2F%2Ffuqifacai.github.io)

More technical information downloads: [2img.ai](https://link.juejin.cn/?target=https%3A%2F%2F2img.ai)

Related illustrations were generated for free with the WeChat mini program PhotoTalk

![Hot Mom's Ambition 3 -- A Full Comparison of Major Ollama Models, Part 1](https://www.shxcj.com/wp-content/uploads/2025/02/fd8ce661-9702-4cf6-81df-e6036cd0006b.jpg)

### **The situation of each Deepseek model is as follows**

<table class="has-fixed-layout"><tbody><tr><td><strong>Model size</strong></td><td><strong>Minimum </strong><strong>GPU</strong><strong> VRAM</strong></td><td><strong>Recommended </strong><strong>GPU</strong><strong> model</strong></td><td><strong>Pure </strong><strong>CPU</strong><strong> memory</strong><strong> requirement</strong></td><td><strong>Use cases</strong></td></tr><tr><td>1.5B</td><td>4GB</td><td>RTX 3050</td><td>8GB</td><td>Personal learning</td></tr><tr><td>7B, 8B</td><td>16GB</td><td>RTX 4090</td><td>32GB</td><td>Small projects</td></tr><tr><td>14B</td><td>24GB</td><td>A5000 x2</td><td>64GB</td><td>Professional applications</td></tr><tr><td>32B</td><td>48GB</td><td>A100 40GB x2</td><td>128GB</td><td>Enterprise services</td></tr><tr><td>70B</td><td>80GB</td><td>A100 80GB x4</td><td>256GB</td><td>High-performance computing</td></tr><tr><td>671B</td><td>640GB+</td><td>H100 cluster</td><td>Not feasible</td><td>Supercomputing / cloud computing</td></tr></tbody></table>

We currently use Ollama to deploy a local Deepseek environment (7B model), and try asking a few questions of different levels to see its feedback. Overall, 80 points.

There are several characteristics:

1.  The answers are relatively complex and think about a lot
2.  Fast and lightweight.
3.  Code generation quality is acceptable, but not as good as llama3 or phi3. Basically cannot be used directly.
4.  Perhaps suitable for Chinese people writing documents; a pile of this and that is still okay. It considers a lot.
5.  Some data still seems to contain the original English. I suspect the training data may have improperly used GPT.

Our basic stack is still ollama + web UI. If you are unclear about the usage tutorial, you can look at the earlier [Hot Mom's Ambition 1 — Deploying a Personal LLM Stack](https://www.shxcj.com/archives/8813) and

[Hot Mom's Ambition 3 — A Full Comparison of Major Ollama Models, Part 1](https://www.shxcj.com/archives/8835)

![Hot Mom's Ambition 4 -- Personal Impressions of the DeepSeek-r1 Model](https://www.shxcj.com/wp-content/uploads/2025/02/158334f0-8645-4404-ac55-d68ce391cc2a.jpg)

## Let's begin

We try asking a few questions and look at its replies.

### Question: How to promote a WeChat mini program

Hmm, now the user is asking "how to promote a WeChat mini program." They may have already developed a WeChat mini program similar to "PhotoTalk" and want to know how to promote it in the WeChat ecosystem.

First, I need to consider what the user's specific needs are. Promoting a WeChat mini program usually involves several aspects to consider: publicity, acquiring users, increasing activity, converting to sales or services, and so on. The user may need a comprehensive strategy covering these aspects.

Then, I will think about what possible promotion channels there are. For example, Moments ads, official-account articles, short-video platforms (such as Douyin and Kuaishou), WeChat group chat marketing, and so on. Each channel has its own characteristics and advantages, and different promotion goals may require choosing different channels.

Next, I need to analyze the user's content operation capabilities. If they have content resources, they can consider showcasing the mini program's features through WeChat articles or videos. This not only lets users understand the mini program more intuitively, but also increases their stickiness.

Then there is feature marketing. Users can attract target users by highlighting the mini program's unique features or value. For example, emphasizing its strong interactivity, personalized experience, or easy-to-use interface.

Community building is also a key point. If the mini program's service audience is relatively specific (for example, a certain interest group), building related WeChat groups or communities, letting users share usage experiences and get support there, may be very effective.

A data-driven promotion strategy is also very important. Analyze the mini program's current user behavior and feedback, understand which features need to be improved or strengthened, and thereby adjust the promotion strategy to raise the conversion rate.

Finally, operations and maintenance are long-term issues in the promotion process. The mini program needs to continuously optimize the user experience and promptly resolve issues in user feedback, so that user activity and satisfaction can be maintained.

Overall, I need to organize these thoughts into a comprehensive promotion strategy to help the user effectively promote their WeChat mini program.

Promoting a WeChat mini program is a systematic process involving publicity, acquiring users, increasing activity, and multiple other aspects. The following are some specific promotion strategies and methods:

* * *

### **1.** **Precisely locate the target users**

+   Clarify who the mini program's target users are (age, gender, interests, usage scenarios, and so on).
+   Design content or features according to user needs to attract more potential users.

* * *

### **2.** **Use the core platforms of the WeChat ecosystem for promotion**

+   **WeChat Moments ads**:
    +   Place mini program ads in Moments to attract the attention of target users.
    +   Set ad targeting (gender, age, interests, and so on) and display times (such as weekday mornings, evenings, and so on) to improve precision.
+   **WeChat official-account articles or videos**:
    +   Combine the mini program's features and write content related to users (such as tutorials, tutorial sharing, experience reports, and so on).
    +   Promote through the "Mini Programs" section in the "Discover" app.

* * *

### **3.** **Create attractive content**

+   **Short videos + mini program**:
    +   Publish content related to the mini program on short-video platforms such as Douyin and Kuaishou, for example feature demo videos or usage-scenario introductions.
    +   Use WeChat's mini program display effects to attract user attention.
+   **Articles or illustrated tutorials**:
    +   If the mini program involves a specific skill (such as programming, photography, and so on), write detailed articles or illustrated tutorials and share them with target users.

* * *

### **4.** **Use WeChat group chats for viral spread**

+   Find the mini program's core user group, pull them into WeChat group chats, and share the mini program's features and usage experience.
+   Encourage users to invite friends around them to use the mini program, and give rewards (such as coupons, small gifts, and so on) to stimulate virality.

* * *

### **5.** **Cooperate with partners or institutions**

+   If the mini program involves a certain industry or field, you can cooperate with related platforms or institutions for promotion (such as educational institutions, enterprise service platforms, and so on).
+   Jointly launch limited-time events to attract user participation.

* * *

### **6.** **Use the mini program's own features for publicity**

+   If the mini program has unique features or value (such as strong interactivity, personalized experience, and so on), you can show its advantages to users through an in-mini-program guide page or footer information.
+   You can set up a "Usage notes" page that explains in detail how to obtain, use, and share the mini program.

* * *

### **7.** **Regularly collect user feedback and optimize**

+   Collect user opinions through the mini program's built-in feedback features (such as pop-up prompts) or external channels.
+   Continuously optimize the mini program's features and services based on user feedback to attract more users.

* * *

### **8.** **Formulate an operations plan and budget**

+   Set a clear promotion goal (such as how many users to add, how much to raise activity, and so on).
+   Design a specific operations plan according to the promotion goal, and allocate the budget to different promotion channels or activity formats.

* * *

### **9.** **Data analysis and optimization**

+   Use the data analysis tools provided by WeChat to track the mini program's usage data and user behavior.
+   Adjust the promotion strategy according to the data results, such as optimizing ad targeting, improving content types, and so on.

* * *

### **10.** **Long-term maintenance and operations**

+   Regularly update the mini program's features and services to keep user activity.
+   Pay attention to the mini program's service quality (such as technical support, after-sales service, and so on) to improve the user experience.

Question:

What do you think of the market prospects of making a fortune-telling WeChat mini program now

Okay, I now need to help the user analyze the market prospects of a "fortune-telling" WeChat mini program. The user has already asked how to promote a WeChat mini program; this time the question is more specific—they want to know the market situation of a fortune-telling mini program.

First, I should consider the target user group. Fortune-telling mini programs mainly target people who believe in feng shui, horoscopes, fortune, or psychological counseling services. These users usually like to seek psychological comfort or Interesting information, especially in a fast-paced life; they may use a mini program to quickly obtain some spiritual comfort.

Next is market size and competition. I know that a considerable number of users in China pay attention to small problems in life. Fortune-telling mini programs belong to service-type applications, and the market space is still relatively large. However, it should be noted that fortune-telling mini programs may face privacy and compliance issues. After all, handling users' life information requires special care, otherwise it may violate the law.

Then comes user needs analysis. Fortune-telling is not just divination; more people now hope to get professional advice or psychological support. Therefore, the mini program should provide professional services, such as psychological counseling or personalized fortune analysis, so that it can attract more users.

The technical side is also very important. Mini program development needs to consider user experience and functional diversity. It can combine modules such as real-time weather, horoscope fortune, and feng shui layout, giving users richer choices. At the same time, data analysis is also key: continuously optimize the service by collecting user feedback.

On promotion strategy, besides traditional ad placement, you can also use official accounts, Moments, and WeChat group chats in the WeChat ecosystem for publicity. On content marketing, produce some interesting fortune-telling tidbits or share psychology articles, which can attract users without seeming too dry. Community building is also important: create related WeChat groups or communities so that users can share experiences and get support there.

In addition, data-driven promotion can help the mini program understand user needs and adjust operations strategy, raising activity and conversion rates. In the long run, if the mini program can provide high-quality service and continuously optimize, the market prospects should be good.

Finally, I need to remind the user to pay attention to compliance and privacy protection, because fortune-telling involves sensitive information such as personal destiny. Only by ensuring safety and reliability can users truly be retained and trust be won.

The market prospects of making a "fortune-telling" WeChat mini program can be analyzed from the following aspects:

* * *

### **1.** **Target user group**

This answer is mixed with English; it feels like training data was improperly obtained from GPT.

+   **Potential users**: primarily interested in seeking psychological or spiritual guidance, looking for quick answers to life questions.
+   These users usually like to obtain convenient services through mobile apps, and mini programs, because of their lightweight nature, are very suitable for this kind of scenario.

* * *

### **2.** **Market size**

+   **Market demand for fortune-telling mini programs**: As people's pace of life speeds up and inner needs increase, the group seeking psychological comfort or life advice continues to expand.
+   **Typical users of fortune-telling mini programs**:
    +   People with psychological distress about life pressure, interpersonal relationships, career development, and so on.
    +   People who like exploring new things or who find feng shui, horoscopes, and so on Interesting.

* * *

### **3.** **Competitive analysis**

+   **Market size**: There are already many fortune-telling apps on the market, but mini programs, as a more lightweight form, still have considerable market potential.
+   **User preferences**:
    +   Most users may be skeptical of the features and effectiveness of fortune-telling mini programs.
    +   Users are more inclined to choose professional and reliable services, rather than trying things casually.

* * *

### **4.** **Market demand and pain points**

+   **Pain points**: Traditional fortune-telling services may lack personalization, interactivity, and convenience.
+   **Demand**:
    +   Users hope to obtain professional psychological counseling or psychological advice.
    +   Users hope to quickly obtain information and interact through a mini program.
    +   Users have strong curiosity about the fortune-telling process and results, but do not want to rely on them too much.

* * *

### **5.** **Technical feasibility**

+   **Mini program development**: Developing a fortune-telling mini program needs to consider the following aspects:
    +   **User experience (UX)**: Ensure operations are simple and features are easy to use.
    +   **Functional diversity**: Can combine modules such as fortune-telling, fortune analysis, and feng shui layout to attract different user groups.
    +   **Data analysis**: Optimize the service by collecting user feedback.

* * *

### **6.** **Market prospects**

+   **Potential market size**:
    +   According to the data, China has about 300 million active WeChat users, some of whom may be interested in fortune-telling mini programs.
    +   The market size of fortune-telling mini programs is expected to rise to tens of millions within years.
+   **Advantages**:
    +   The natural advantages of the WeChat ecosystem: it can connect directly with WeChat users and use WeChat's distribution channels.
    +   The lightweight nature of mini programs: suitable for user groups that want to obtain services quickly.

* * *

### **7.** **Potential risks**

+   **Privacy and compliance issues**: Fortune-telling mini programs may involve sensitive information such as users' destinies, and need to strictly comply with data privacy protection regulations.
+   **Intense market competition**: There are already many fortune-telling apps, and competition among mini program versions is also very intense.
+   **Insufficient user trust**: Users may have doubts about the reliability and accuracy of the mini program.

* * *

### **8.** **Promotion strategy**

+   **Content marketing**:
    +   Produce interesting, useful fortune-telling tidbits or psychological counseling services to attract user attention.
    +   Combine psychological knowledge and provide professional advice.
+   **SEO optimization**: Optimize for search engines such as Baidu to attract more potential users.
+   **Word of mouth**: Raise credibility through user recommendations and positive reviews.

* * *

### **9.** **Operations suggestions**

+   **Feature design**:
    +   Provide professional fortune-telling services (such as psychological counseling services, fortune analysis, and feng shui layout).
    +   Combine modules such as real-time weather, horoscope fortune, and feng shui layout to enrich the user experience.
+   **Data-driven**: Continuously optimize mini program features and services through user feedback and data analysis.

* * *

### **10.** **Summary**

+   The market prospects of fortune-telling mini programs are positive, but the key to success lies in how to provide professional, convenient services on the basis of compliance and user trust.
+   If the advantages of the WeChat ecosystem can be combined to build a professional, reliable mini program, there is considerable market potential.

## Final conclusion: If developed well, a fortune-telling mini program can occupy a place in the market.

However, for Deepseek, I give 80 points: not bad, and not poor either. Keep learning and analyzing, and give more in-depth content to every ordinary user.

The models tested in this article are relatively not the most complete. I look forward to having an environment that can test the most complete model data. If there is any bias in this article, please contact me at any time to delete or modify it.
