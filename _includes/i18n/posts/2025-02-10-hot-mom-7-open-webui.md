The latest AI framework Ollama, used together with the latest Open-WebUI interface framework, is the best way to deploy large models locally. We previously also introduced using the webui-lite version; reference document: [Hot Mom's Ambition 1 — Deploying a Personal LLM Stack](https://www.shxcj.com/archives/8813)

Starting with this article, we introduce the latest complete Open WebUI framework. This article mainly introduces the white paper of that framework. It includes the core design thinking and is worth developers studying. English original link: [https://openwebui.com/assets/files/whitepaper.pdf](https://openwebui.com/assets/files/whitepaper.pdf)

Complete framework documentation address: [https://docs.openwebui.com/](https://docs.openwebui.com/)

Complete framework open-source repository address: [https://github.com/open-webui/open-webui](https://github.com/open-webui/open-webui)

More technical information downloads: [2img.ai](https://link.juejin.cn/?target=https%3A%2F%2F2img.ai)


Most illustrations in this article were generated for free with the WeChat mini program PhotoTalk.
![](/img/小程序码.png)

AIGC technical discussion group
![](/img/RA群永久二维码.png)

The main purpose of Open-WebUI is to design an open-source LLM interface and social platform for collectively driven LLM evaluation and auditing

![Hot Mom's Ambition 7 -- Open WebUI Chinese White Paper](https://www.shxcj.com/wp-content/uploads/2025/02/01704b13-6749-4808-9df7-cd23dca7c28b.png)

Figure 1: Overview of our social platform for LLM evaluation and auditing.

(A) Users interact with an open-source user interface,

which allows them to easily switch among many models and submit their chat records (including model details and user information) to a community data lake.

(B) An automated evaluation pipeline analyzes the collected chat records and performs comparative analysis based on user feedback, thereby providing an initial quantitative assessment of model performance and satisfaction.

(C) Crowdsourcing in specialized subcommunities performs double-blind evaluation of chat records, solicits feedback on desired model behavior, promotes qualitative analysis, and aligns model development with subcommunity preferences.

(D) Aggregated evaluations from the automated and crowdsourced pipelines inform the development of community-specific model configurations and provide curated datasets, enabling tailored LLM solutions. Users receive comprehensive evaluation results and recommendations for effective model and prompt configurations, and continuous improvement is promoted based on actual usage and community feedback.

## Abstract

In the emerging field of large language models (LLMs), establishing robust evaluation and auditing mechanisms is essential to ensure that they are ethical and aligned with user needs.

This workshop paper proposes a new human-centered framework for LLM evaluation and auditing, centered on an open-source chat user interface (UI) that facilitates direct interaction with a variety of models.

This approach allows rich datasets to be collected from a variety of user interactions, which are essential for nuanced evaluation. Building on this, we propose a social platform designed to leverage the collective intelligence of users through crowdsourcing to enable LLM evaluation and auditing across various domains.

The platform supports a two-tier evaluation process: an automated preliminary evaluation based on user feedback, and a deeper community-driven analysis within domain-specific subcommunities.

The final outcome of this process informs the development of customized model configurations and curated datasets, ensuring that LLMs meet the specific needs of different user groups. By combining an open-source UI with a socially driven evaluation platform, our approach fosters a community-centered ecosystem for continuously improving LLMs, emphasizing transparency, inclusivity, and alignment with human values.

## Introduction

The rapid development of large language models (LLMs) shows an urgent need for human-centered, interactive evaluation and auditing methods to grasp how these systems operate [6].

So far, LLM evaluation has largely relied on benchmarks that summarize LLM performance, but often fails to capture the nuanced requirements of different user contexts and needs, because each evaluation set represents the perspective of a set of users and contexts, which limits them in certain respects.

Besides the core challenge that creating evaluation sets requires prioritizing perspectives and values, current evaluation paradigms also have other problems, including dataset leakage and the resulting overfitting to evaluation data [17].

One path to improving LLM evaluation and auditing is to design new interfaces and platforms that allow users to choose to share "in-the-wild" data.

There have already been some attempts to integrate evaluation interfaces with crowdsourcing platforms. For example, Lmsys's Chatbot Arena [15] draws on gamification patterns from social computing [12]. However, existing implementations have many shortcomings: designing an ecologically valid environment is challenging, and more engaged users may be much higher than other users. This lack of representation is especially important for using crowdsourced data to evaluate and audit LLM use in domains such as workplace and educational settings, because the usage context is crucial in those domains.

In this workshop paper, we describe early research aimed at applying an open-source user interface (UI) and a social platform to the problem of LLM evaluation and auditing. We describe the potential of designing a social platform that allows communities or individuals operating local, decentralized LLMs to choose to share data for evaluation and auditing. We discuss two aspects of local LLM interfaces relevant to auditing, propose a preliminary set of design goals for a social platform that provides incentives for high-quality data sharing, and describe ongoing work toward realizing these design goals. We highlight core challenges that will become increasingly prominent for HCI and ML

## Researchers

With the proliferation of "local LLM" products, and with users being given the opportunity to decentralize and opt out of data collection, how can we provide a center that promotes a symbiotic relationship?

In other words, what interface and platform design considerations are needed so that individual LLM users, user communities, and the LLM research community can all benefit?

Our work draws heavily on social computing and crowdsourcing, aiming to integrate the perspectives of many users. By collecting richer, more representative datasets that reflect the different ways different communities interact with LLMs, we can gain a more nuanced understanding of model performance across different contexts and use cases. This approach of using an open-source user interface also offers the potential to integrate evaluation more seamlessly into the workflows of people who use LLMs for work or personal reasons, thereby allowing evaluation metrics to evolve according to changing user needs and preferences.

## 1.1 Contributions This workshop paper has two main contributions.

First, we describe how an open-source, extensible, and local interface for LLMs (rather than an interface operated through a private service) can help support evaluation.

Second, we describe how a social platform that combines elements of crowdsourcing and data sharing can enable highly diverse evaluation research and auditing (that is, evaluation with more perspectives and values).

In addition, we raise the ethical challenges of data collection and the possibility of conflicting human values inherent in this approach.

Our paper aims to support a paradigm shift in LLM evaluation, emphasizing insights and frameworks from HCI and social computing. Through appropriately designed interfaces and social platforms, the research community can benefit from online communities that choose to share data in the form of new datasets for evaluation and auditing, data that represent a broader range of user needs and human values.

In the subsequent sections, we will go deeper into the importance of using user-interface interaction to evaluate LLMs.

Here, the focus is on the importance of using an open-source user interface, which not only facilitates seamless interaction with many models, but is also a cornerstone of using crowdsourcing as a tool to overcome the existing limitations of LLM evaluation methods. Crucially, open-source software contributors have already carried out multiple lines of work, and we describe how the research community can leverage these efforts.

Building on the foundation laid by the open-source user interface, the next section explores the role of social platforms in the field of LLM evaluation. This discussion is not limited to the symbiotic relationship between user interfaces and crowdsourcing techniques, but also extends to the concept of data stewardship through community-driven evaluation. We emphasize the need to strike a balance between centralized and decentralized evaluation practices, and explore future potential as well as the challenges inherent in fostering a social-network ecosystem committed to nuanced evaluation of LLMs.

## 2 Evaluating LLMs through user

interface interaction

## 2.1 The interface as an evaluation tool

The interface someone uses to interact with an LLM greatly affects how the underlying system is evaluated. The user interface is intrinsically linked to the user experience.

It is the primary medium through which users interact with the LLM, and therefore plays a key role in shaping their perception of the model and their overall satisfaction. Every LLM evaluation (implicit or explicit) involves an interface through which the model's capabilities can be accessed and judged.

Therefore, the interface becomes a fundamental aspect of evaluation, providing a window into how users naturally interact with the model. By integrating interface evaluation into LLM evaluation, we ensure that understanding of these models is grounded in real-world use, thereby enhancing the relevance and applicability of research findings.

This section goes deeper into the rationale and advantages of treating the user interface as an important component of evaluating LLMs.

A key challenge of LLM evaluation is ensuring that results reflect real-world use and are ecologically valid.

Widely used open-source chat interfaces [1, 7, 10, 13] allow us to obtain a more authentic picture of how LLMs are used in various situations.

For example, the way users interact with an LLM for educational purposes may be very different from the way they use it for creative writing or coding assistance in a workplace setting [14].

The dynamic nature of the user interface also supports continuous and evolving evaluation. As users interact with LLMs, their needs and expectations may change, and new challenges may emerge.

A one-off evaluation process cannot capture this evolution. However, by leveraging the user interface, we can continuously collect data and feedback, and adjust the evaluation process to adapt to the changing landscape of LLM use. This approach ensures that evaluation remains relevant and aligned with current users' needs

and expectations. The diversity of users who interact with LLMs through the interface ensures that evaluation can capture a wide range of perspectives and use cases. This diversity is essential for developing fair, unbiased, and broadly applicable LLMs.

By analyzing data from different users, we can identify and address biases or gaps in model performance, ensuring that LLMs are effective and applicable to a wide range of users and scenarios.

## 2.2 Case study of an extensible evaluation interface

: Open WebUI

LLM evaluation has reached a critical moment, and traditional metrics and benchmarks are no longer sufficient [17].

Open WebUI [13] is an open-source software (OSS) interface for local (for example, Meta's downloadable Llama 2) and/or private (for example, OpenAI's GPT) LLMs.

Its design and functionality provide a novel paradigm that is more aligned with the actual use and expectations of LLMs.

In the subsequent paragraphs, we will go deeper into the various aspects that make Open WebUI an indispensable tool in the field of LLM evaluation.

The main advantage of open-source UIs such as Open WebUI is their ability to obtain data from real interactions between users and LLMs.

Open WebUI is an open-source LLM UI that runs entirely locally. Unlike platforms that run on centralized servers (such as ChatGPT) [8], it provides end users with an experience similar to the ChatGPT they are accustomed to.

This local deployment capability allows Open WebUI to be used in a variety of environments, from high-security environments to remote locations with limited internet access.

Its open-source nature not only democratizes the evaluation process, but also promotes a community-led approach to understanding and improving LLMs.

In addition, Open WebUI allows users to interact with multiple LLMs in various configurations within the same UI, including the OpenAI API. This flexibility is essential for evaluating model performance across different settings and use cases. It opens a path to comparing different models under the same conditions, or comparing the same model under different conditions, providing a rich dataset for nuanced analysis. This customization and flexibility cannot be achieved by traditional evaluation methods. Unlike isolated test environments, open-source UIs including Open WebUI enable users to use LLMs in their natural digital environments—whether for work, education, or personal use.

These real-world interaction data are extremely valuable and can provide insight into how LLMs perform under various and often unpredictable conditions. By analyzing these interactions, we can measure the usefulness, adaptability, and reliability of LLMs in real usage scenarios. In addition, Open WebUI's local execution allows collection of data on model speed and performance across various hardware configurations. This aspect is crucial for stakeholders who need to understand the operational requirements and limitations of LLMs in different hardware environments. By providing insight into how LLMs perform on different hardware, Open WebUI can enable more comprehensive analysis, helping optimize LLMs for a wide range of applications.

A notable advantage of Open WebUI is its streamlined data exportability, which can also be easily extended and implemented in other open-source UI projects.

This capability greatly facilitates evaluation data collection using an existing user base. Open WebUI can seamlessly aggregate user interaction data, which is essential for conducting accurate evaluations that reflect various real-world scenarios.

Historically, this kind of in-depth and diverse data collection could only be achieved in industry settings, where companies could leverage their centralized systems to engage their loyal audiences [2, 3, 8]. By contrast, Open WebUI provides a more transparent and accessible option, breaking down the barriers that previously limited research to industry through crowdsourcing.

This not only enables researchers to develop more robust evaluation metrics, but also opens a large number of opportunities for experimentation and analysis using real usage data. The potential applications of this approach are very broad, going far beyond mere evaluation, and can explore unknown territory in LLM applications and performance.

## 2.3 Crowdsourcing as an evaluation method

A fundamental advantage of crowdsourcing in LLM evaluation is its ability to capture a wide range of user interactions, covering different languages, cultural backgrounds, and application domains.

Traditional evaluation methods often rely on a limited set of benchmarks or datasets that may not adequately represent the broad mass of potential LLM users. Open-source UIs, by facilitating interactions from users of different backgrounds and with different needs, can collect data that is more representative of the global user base. This inclusive data collection is essential for identifying and addressing bias in LLMs, ensuring that these models are fair and effective for a wide range of users.

Crowdsourcing methods can also quickly identify problems and challenges in LLMs.

In traditional evaluation settings, the process of identifying flaws or biases is often slow and iterative, usually limited to the perspectives of a small group of developers or evaluators. By contrast, crowdsourcing allows immediate feedback from a large and diverse user base. This feedback is not limited to technical performance, but also includes the ethical and social implications of LLM responses. Users can report inappropriate or biased responses, abnormal behavior, or other issues, which developers can then quickly address. Anonymity.

## 2.4 Enhancing crowdsourced LLM evaluation

User engagement The success of evaluating LLMs through user interfaces such as Open WebUI hinges on the active participation of stakeholders. This participation is not merely having users interact with the model; it is having them deeply involved in the evaluation process, thereby transforming them from passive consumers into active contributors. Therefore, encouraging broad user participation is not merely a supplementary goal; it is a fundamental requirement for the effectiveness and validity of this evaluation method.

### 2.4.1 Creating a community-centered evaluation ecosystem

The first step in enhancing user engagement is to foster a community around LLMs. This community should be built on the principles of collaboration, shared learning, and mutual benefit. By participating in the evaluation process, users can not only contribute to the improvement of LLMs, but also gain a deeper understanding of their capabilities and limitations. This two-way street creates a sense of ownership and responsibility among users, which is essential for sustained engagement.

### 2.4.2 Gamification and recognition

Gamification elements can significantly increase user engagement [4, 12]. Adding elements such as badges, leaderboards, or points for active contributors can create a more engaging and rewarding experience. Publicly recognizing top contributors within the community not only motivates them, but also motivates others to participate actively.

### 2.4.3 Facilitating peer learning and sharing

Encouraging users to share their best practices, interesting findings, and custom prompts can foster a learning environment within the community [5]. This peer-to-peer interaction ensures that users not only contribute data to evaluation, but also learn from one another, making their participation more valuable.

### 2.4.4 Open questions: effective strategies for sustained engagement

The strategies above lay a foundation for promoting active, meaningful user participation in LLM evaluation through Open WebUI. However, questions remain: how can we most effectively implement these strategies? This is not merely a matter of logistical planning, but also of understanding the different motivations and constraints of potential users. What kinds of incentives are most compelling? How do we balance the need for high-quality, meaningful interaction with the desire to involve as many users as possible? These questions lead us to the next section, which will explore potential solutions and a blueprint for incentivizing participation, ensuring that users are not only willing but eager to contribute to this critical evaluation effort.

## 3 Social platforms for evaluation and beyond

Incorporating social platforms into large language model evaluation marks a significant shift in how we understand and improve these technologies.

This section goes deeper into the multifaceted role of social platforms in large language model evaluation, emphasizing the dynamic interplay among user interfaces, crowdsourcing methods, and community-driven data stewardship.

First, we emphasize the delicate balance needed between centralized and decentralized evaluation ecosystems, advocating a middle path that leverages the strengths of both to promote open research and diverse perspectives.

Subsequently, we explore the existing landscape, future possibilities, and the challenges of building a social-network-like large language model evaluation ecosystem.

### 3.1 Navigating the centralization-decentralization spectrum

The operating principle of the social platform we propose is to find an optimal balance between centralization and decentralization in the overall landscape of large language model operations (see, for example, the discussion of the complexity of decentralization as a concept and rhetorical strategy [9]).

This balance is essential for obtaining broad and diverse data and perspectives, which are crucial for effectively evaluating large language models.

A centralized approach, while effective for data collection, may fail to capture the nuanced needs and contexts of different user groups.

A purely centralized approach also risks homogenizing the collected data, mainly representing active user groups while ignoring the perspectives of potential users and non-users.

This narrow data capture may fail to reflect the different contexts in which LLMs operate, thereby limiting the model's ability to generalize across different populations and use cases.

In addition, centralization often sets up barriers to open science, making it difficult for academia to access, use, and contribute datasets, thereby stifling collaborative innovation and transparency in LLM development.

On the other hand, decentralization offers a distributed model of data collection and management, in which control and ownership are dispersed among a broader set of participants. This approach naturally helps capture data and perspectives more broadly, because it enables users from different backgrounds to contribute their unique interactions and feedback.

However, the challenge of decentralization lies in aggregating enough data to obtain meaningful insights and evaluations. Without sufficient participation, the collected data may be too sparse to inform robust LLM evaluation, or to comprehensively understand complex user interactions.

Our platform aims to mediate this by encouraging broad participation and allowing users to control their data, thereby ensuring that the dataset is rich and covers a wide range of interactions and perspectives.

To ensure that the platform successfully attracts and retains a diverse user base, participation incentives must be created. Recognizing contributors' valuable insights or data, thereby improving the model, can motivate continued participation.

In addition, the platform must attract a variety of users, from casual conversationalists to professionals who need reliable decision-support tools. This diversity is essential for evaluating LLMs in different scenarios, ensuring that robust, reliable, and broadly applicable models are developed.

### 3.2 Current landscape and future vision

Currently, Open WebUI's social platform stands at the forefront of combining LLM interaction with social-platform dynamics, creating an ecosystem in which users can actively participate in LLM evaluation and enhancement [13]. This integration not only enhances user engagement, but also creates a collective space to design an open-source LLM interface and social platform for collectively driven LLM evaluation and auditing, for learning, sharing, and customizing model interactions. The platform's features (such as sharing model configurations as well as chat records, and participating in collaborative prompt engineering) demonstrate the potential of this hybrid model to have a significant impact on the field of LLM evaluation.

Looking ahead, we envision a social platform that not only supports interaction with LLMs, but also enables users to actively participate in and contribute to the evaluation and development process. This future platform will operate like a social network, but with one focus: collaboratively improving LLMs. A key aspect of this vision is recognizing that community participation in curating and evaluating datasets will bring a more refined, representative, and community-led approach [11].

This participation greatly enriches the AI evaluation process, ensuring that the technologies developed are not only technically advanced, but also aligned with the diverse needs and perspectives of the user community. By adopting community-driven evaluation and dataset stewardship, our social platform can leverage users' collective intelligence and diversity to foster a more inclusive, accurate, and effective LLM evaluation ecosystem.

### 3.3 Crowdsourced evaluation methods

Our social platform introduces a dual-track evaluation process designed to leverage the power of crowdsourcing for nuanced evaluation of LLMs. This novel approach combines automated evaluation with deep community-driven auditing, providing a comprehensive evaluation framework that is both scalable and adaptable to different user needs and preferences. Automated evaluation pipeline: The foundation of our evaluation framework is an automated pipeline that uses raw chat records collected from users' interactions with LLMs.

Each interaction is labeled with the model used and its ID, allowing organized comparative analysis based on user feedback, such as mechanisms like "thumbs up" or "thumbs up" ratings or response regeneration history. This system helps provide an initial quantitative assessment of model performance and user satisfaction, serving as a crucial initial filter in our comprehensive evaluation framework.

The efficiency of the automated pipeline lies in its ability to quickly aggregate and analyze large amounts of feedback, thereby providing a foundational understanding of model strengths and areas for improvement. Community-driven evaluation pipeline: Building on automated evaluation, we further refine the evaluation process through a robust crowdsourcing process. This process leverages the intrinsic value of the platform's diverse subcommunities—groups with specialized interests or expertise, such as those focused on medical, legal, or programming domains. By involving these groups in double-blind review of chat records and model interactions, we solicit deeper qualitative insights into model performance.

Key questions posed to these communities, such as "Would you like your model to behave more like this?", help produce a more nuanced evaluation. This approach not only assesses the adequacy of the model, but also aligns future model development with the specific needs and preferences of different user groups, thereby promoting a highly customized and community-centered approach to LLM improvement.

Roles and responsibilities:

(1) Data contributors: These users are at the core of our evaluation ecosystem, interacting directly with LLMs and contributing valuable interaction logs. This role is essential for generating the raw data that informs both evaluation tracks. Contributors can enhance their submissions with tags and annotations, thereby providing key metadata that enriches the dataset and guides subsequent evaluation and model improvement.

(2) Data auditors: Alongside contributors are data auditors responsible for managing the dataset. They review submissions according to quality, relevance, and adherence to ethical standards, using upvotes or downvotes to indicate the value of each contribution. This process not only maintains the integrity of the dataset, but also democratizes the evaluation process, enabling the community to reach consensus on standards and benchmarks for LLM performance. This dual-track approach provides a dynamic and flexible framework for LLM evaluation, combining the scalability of automated processes with the depth and contextuality of human judgment. By leveraging the collective intelligence of our platform's subcommunities, we achieve a more democratic and inclusive evaluation process. This not only improves the quality of the dataset, but also ensures that model development is continuously informed by real-world feedback and evolving user needs. This crowdsourcing approach not only motivates participation by giving users a tangible impact on model development, but also aligns with the broader goal of creating more reliable, ethical, and user-centered LLMs.

### 3.4 Data stewardship as a byproduct of evaluation

Data stewardship is a natural byproduct of the evaluation process on a social platform designed for LLM auditing. This highlights an often-overlooked opportunity to improve model performance by strategically collecting and organizing evaluation data. When users interact with and evaluate LLMs, their inputs, feedback, and interaction context produce a large amount of data that, if properly managed, can greatly guide and improve the model training process. The act of evaluation itself, especially when it draws on diverse user experiences and insights, produces highly relevant and contextualized datasets. These datasets not only reflect a wide range of user needs and preferences, but also embody the nuances of language and interaction patterns across different domains and demographics. By stewarding this data, the platform can create rich annotated resources that provide valuable insights for fine-tuning LLMs. Effective data stewardship requires a thoughtful approach to the design of evaluation activities and the platform UI. Encouraging users to provide detailed feedback, ask questions, and share their interaction context helps collect more nuanced and actionable data. In addition, integrating prompts or questions that guide users to reflect on specific aspects of their interaction with the LLM can enrich the dataset, providing targeted insights into model behavior, user expectations, and potential improvements. This approach not only promotes direct improvement of LLMs through enhanced training datasets [16], but also contributes to the broader field of AI research by generating publicly available Anon. datasets that capture a wide range of human-computer interactions. Such datasets are very valuable for developing models that are more aligned with human needs, ethical standards, and social values.

### 3.5 Challenges and ethical

considerations As we explore this new territory, several challenges arise. Ensuring the authenticity of user contributions, incentivizing stakeholders from all aspects of the user distribution to participate in order to mitigate representation harms, establishing effective moderation systems to maintain data quality, determining the appropriate weight of community votes, and building a user interface that is intuitive enough to facilitate the entire process are all key considerations. In addition, the ethical implications of data collection, privacy concerns, and the need for mechanisms to anonymize sensitive information must be handled rigorously. Integrating social platforms into large language model evaluation represents a significant advance in how we understand and improve these complex systems. By leveraging the collective intelligence and diverse experiences of a broad user base, we can develop models that are more nuanced, more contextual, and more ethical. This paradigm shift not only enriches the evaluation process, but also democratizes it, fostering a more inclusive and participatory ecosystem for large language model development.

+   References

[1] Yuvanesh Anand, Zach Nussbaum, Adam Treat, Aaron Miller, Richard Guo, Ben Schmidt, GPT4All Community, Brandon Duderstadt, and Andriy Mulyar. 2023. GPT4All: An Ecosystem of Open Source Compressed Language Models. arXiv:2311.04931 [cs.CL]

[2] Anthropic. 2024. Claude. https://claude.ai/

[3] Google. 2024. Gemini – chat to supercharge your ideas. https://gemini.google. com/

[4] Juho Hamari, Jonna Koivisto, and Harri Sarsa. 2014. Does gamification work?– a literature review of empirical studies on gamification. In 2014 47th Hawaii international conference on system sciences. Ieee, 3025–3034.

[5] Noriko Hara. 2008. Communities of practice: Fostering peer-to-peer learning and informal knowledge sharing in the work place. Vol. 13. Springer Science & Business Media.

[6] Mina Lee, Megha Srivastava, Amelia Hardy, John Thickstun, Esin Durmus, Ashwin Paranjape, Ines Gerard-Ursin, Xiang Lisa Li, Faisal Ladhak, Frieda Rong, Rose E. Wang, Minae Kwon, Joon Sung Park, Hancheng Cao, Tony Lee, Rishi Bommasani, Michael Bernstein, and Percy Liang. 2024. Evaluating Human-Language Model Interaction. arXiv:2212.09746 [cs.CL]

[7] oobabooga. 2024. oobabooga/text-generation-webui. https://github.com/ oobabooga/text-generation-webui original-date: 2022-12-21T04:17:37Z.

[8] OpenAI. 2024. ChatGPT. https://chat.openai.com/

[9] Nathan Schneider. 2019. Decentralization: an incomplete ambition. Journal of cultural economy 12, 4 (2019), 265–285.

[10] SillyTavern. 2024. SillyTavern/SillyTavern. https://github.com/SillyTavern/ SillyTavern original-date: 2023-02-09T10:19:24Z.

[11] Zirui Cheng Jiwoo Kim Meng-Hsin Wu Tongshuang Wu Kenneth Holstein Haiyi Zhu Tzu-Sheng Kuo, Aaron Halfaker. 2024. Wikibench: Community-Driven Data Curation for AI Evaluation on Wikipedia. arXiv preprint arXiv:2402.14147 (2024).

[12] Luis Von Ahn and Laura Dabbish. 2008. Designing games with a purpose. Commun. ACM 51, 8 (2008), 58–67.

[13] Open WebUI. 2024. open-webui/open-webui. https://openwebui.com/

[14] Lixiang Yan, Lele Sha, Linxuan Zhao, Yuheng Li, Roberto Martinez-Maldonado, Guanliang Chen, Xinyu Li, Yueqiao Jin, and Dragan Gašević. 2024. Practical and ethical challenges of large language models in education: A systematic scoping review. British Journal of Educational Technology 55, 1 (2024), 90–112.

[15] Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric Xing, et al. 2024. Judging llm-as-a-judge with mt-bench and chatbot arena. Advances in Neural Information Processing Systems 36 (2024).

[16] Chunting Zhou, Pengfei Liu, Puxin Xu, Srini Iyer, Jiao Sun, Yuning Mao, Xuezhe Ma, Avia Efrat, Ping Yu, Lili Yu, Susan Zhang, Gargi Ghosh, Mike Lewis, Luke Zettlemoyer, and Omer Levy. 2023. LIMA: Less Is More for Alignment. arXiv:2305.11206 [cs.CL]

[17] Kun Zhou, Yutao Zhu, Zhipeng Chen, Wentong Chen, Wayne Xin Zhao, Xu Chen, Yankai Lin, Ji-Rong Wen, and Jiawei Han. 2023. Don't Make Your LLM an Evaluation Benchmark Cheater. arXiv:2311.01964 [cs.CL]

For more on address generation, data insertion, and more query details.

You can visit the official website address directly to get more information:

https://github.com/lionsoul2014/ip2region

If you have any questions, please scan the QR code to join the technical discussion group. Let's explore more AIGC capabilities

![How to get the location corresponding to an IP address with IP2Region in C#](https://www.shxcj.com/wp-content/uploads/2025/01/e8ae4ed4-a96e-4d10-891a-2ae3e3cf0621.png)

A massive AI knowledge library; let's all fly together. Technical discussion group

AIGC Training Camp official account

![How to get the location corresponding to an IP address with IP2Region in C#](https://www.shxcj.com/wp-content/uploads/2025/01/475923fa-49af-49d5-ab13-87384166d161.png)
