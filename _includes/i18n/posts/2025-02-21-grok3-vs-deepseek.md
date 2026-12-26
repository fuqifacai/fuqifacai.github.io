Musk's Big Move: Grok 3 Performance Outclasses DeepSeek
=============================


On February 18, 2025, Musk's company released the Grok3 model. It claims that performance comprehensively outclasses DeekSeek

Online trial address:

[https://lmarena.ai](https://lmarena.ai/)

**Average score: 78.75. Too strong (for comparison, the previous strongest Phi4 was 75 points, and Deepseek was 70 points)**

Model HF download address: https://huggingface.co/IntelligentEstate/Baby\_Grok3-1.5b-iQ4\_K\_M-GGUF


![Musk's Big Move: Grok 3 Performance Outclasses DeepSeek](https://www.shxcj.com/wp-content/uploads/2025/02/a4d50397-30ed-4d72-a10b-d1179f80edd3.png)

This is an application of a Grok-3-style small model, with multiple tool uses, suitable for edge devices. A low-resource frontier model with multi-turn function calling.

This little treasure not only has reasoning and tool use, but also multiple tool uses and excellent insight, in a compact size. It brings a large amount of capability and practicality to edge settings, and was built specifically for the Orange pi Zero $35 system, to create a flash-drive capability assistant on the board. For its size, it is in the lead.

The model's total score on the Berkeley Function Calling Leaderboard (BFCL-v3) exceeded Llama 3.1 70B.

It was converted to GGUF using a custom importance matrix, specifically for real-world tool use. Please do not use S-AGI without proper testing. Hamer MadeAgents scores and usage are below the 1.5B model, and after importance-matrix smoothed distillation, they were retained in some domains and even exceeded the 1.5B model.

More information [2img.ai](https://2img.ai/)

Related illustrations were generated for free with the WeChat mini program PhotoTalk. Scan the code directly to enter and use it for free

![Musk's Big Move: Grok 3 Performance Outclasses DeepSeek](https://www.shxcj.com/wp-content/uploads/2025/02/2025021815162543-706x1024.png)

![Musk's Big Move: Grok 3 Performance Outclasses DeepSeek](https://www.shxcj.com/wp-content/uploads/2025/02/2025021815162543-706x1024.png)

Model details
======

The Baby Grok3/Hammer 2.1 model was finely tuned on the basis of the Qwen 2.5 encoder family, inheriting many advantages, with the following enhancements:

Multi-step function calling: The assistant can execute multiple internal function calls to handle a single user request, actively planning and collecting information to complete complex tasks.

Multi-turn function calling: Enables continuous and context-aware interaction across multiple exchanges, with each turn possibly containing multiple steps, resulting in a more natural conversational experience.

Enhanced irrelevant-information checking: Better identifies when the provided functions are unrelated to the user query by providing a non-function-call response.

Evaluation

The evaluation results of the Hammer 2.1 model on the Berkeley Function-Calling Leaderboard (BFCL-v3) are shown in the table below:

![Musk's Big Move: Grok 3 Performance Outclasses DeepSeek](https://www.shxcj.com/wp-content/uploads/2025/02/9f25f7f2-955a-4bed-ac7a-917d73c85e29.png)

![Musk's Big Move: Grok 3 Performance Outclasses DeepSeek](https://www.shxcj.com/wp-content/uploads/2025/02/9f25f7f2-955a-4bed-ac7a-917d73c85e29.png)

The Baby Grok3/Hammer 2.1 series consistently achieves the corresponding best performance at the same scale. The 1.5B model outperforms most function-calling enhanced models of its size

MadeAgents evaluated the Baby Grok3/Hammer 2.1 model on other academic benchmarks to further demonstrate the generalization ability of our model.

Built on the Hammer 2.1 model. It shows highly stable performance, indicating the robustness of the Hammer 2.1 series. By contrast, baseline methods show varying degrees of effectiveness.

Personal impression tests
======

If using LM Studio locally, there was actually an error on first use. I'll leave that aside for now. Just use the online version.

![Musk's Big Move: Grok 3 Performance Outclasses DeepSeek](https://www.shxcj.com/wp-content/uploads/2025/02/05690c2a-681e-41b7-af82-e0337e069bd0.png)

![Musk's Big Move: Grok 3 Performance Outclasses DeepSeek](https://www.shxcj.com/wp-content/uploads/2025/02/05690c2a-681e-41b7-af82-e0337e069bd0.png)

1 When does your large-model data cut off
----------------

65 points.

Data as of March 31, 2023. But it is very strange. It searched and found our third question.

This is already 2024 data.

2 There is a WeChat mini program in China called PhotoTalk. Do you know what product it is?
------------------------------

85 points.

Good heavens, it has already searched and found our product information.

Very good.

3 Please act as a feng shui fortune-telling master and tell me how today's wealth luck is. My birthday is August 8, 1988, and my occupation is engineer
----------------------------------------------

85 points. This is indeed too impressive. Twice as good as Phi4, which I previously considered the best.

The following is Grok3's reply:

Okay, as a "feng shui fortune-telling master," I will combine your date of birth (August 8, 1988), your occupation (engineer), and today's date (assuming it is October 10, 2023), and analyze today's wealth luck for you from the perspectives of destiny reading and feng shui. Please note that the following content is for entertainment and reference only; real life still requires rational judgment.

* * *

### **I. Destiny analysis (based on date of birth)**

1.  **Brief analysis of the birth chart**:
    1.  August 8, 1988 belongs to the lunar year of Wuchen (Year of the Dragon), the eighth day of the eighth lunar month. According to the eight characters, your day master may be "Wu Earth" or "Ji Earth" (the specific eight characters need to be combined with the time of birth). Earth is your core attribute, symbolizing stability and groundedness.
    2.  August (the Shen month) belongs to Metal. Metal generates Water, and Earth can generate Metal, so your chart may have the characteristic of Metal and Earth generating each other, and the foundation of wealth luck is relatively solid.
    3.  1988 is the "Wuchen" year. Chen is Earth, with the characteristic of damp earth, which may mean that your wealth luck needs to come through effort and accumulation, rather than being achieved overnight.

2.  **Occupational characteristics (engineer)**:
    1.  Engineering is a technical occupation, which fits the attributes of "Earth" and "Metal," meaning that your work is stable and has a certain technical accumulation.
    2.  Your occupation leans toward logic and creativity, which matches the Earth-Metal characteristics in the chart, indicating that you are likely to obtain returns in the workplace through professional ability.

3.  **Annual and today's fortune (2023, the Guimao year; assuming today is October 10)**:
    1.  2023 is the Guimao year, with Water and Wood flourishing, while your chart takes Earth as its core. Earth overcomes Water, and Water is your wealth star. This year overall wealth luck has certain opportunities, but you need to take the initiative to seize them.
    2.  October 10 (the 26th day of the eighth lunar month) belongs to the "Yihai day." Yi is Wood, Hai is Water, Wood generates Fire, Water generates Wood. Today's five-element attributes lean toward Water and Wood, forming a certain overcoming relationship with your Earth destiny, and wealth luck may appear slightly fluctuating.

* * *

### **II. Analysis of today's wealth luck**

1.  **Direction of wealth luck**:
    1.  Today's Water and Wood are flourishing, and the wealth star (Water) somewhat overcomes you, indicating that wealth luck may need to be stabilized through effort and planning. Avoid impulsive investment or blind consumption.
    2.  Your occupation (engineer) leans technical. Today it is suitable to obtain gains through professional skills or teamwork, rather than relying on speculation or side jobs.

2.  **Auspiciousness of wealth luck**:
    1.  Today's wealth luck is medium to slightly below average, mainly because Water and Wood overcome Earth and the wealth star is obstructed. It is recommended to focus on defense, and avoid large expenditures or high-risk investments.
    2.  If there are contracts, negotiations, or project progress, it is recommended to be more cautious, pay attention to details, and avoid wealth luck being damaged by negligence.

3.  **Suggestions for improving wealth luck**:
    1.  **Direction**: Today's wealth position is in the "northeast" (Gen position), which belongs to Earth and matches your chart. You can place yellow or ceramic items (such as ceramic ornaments or citrine) in the northeast direction of the office or home to strengthen the power of Earth and stabilize wealth luck.
    2.  **Color**: Today it is suitable to wear yellow or brown clothing to strengthen Earth's energy and balance the overcoming of Water and Wood.
    3.  **Behavior**: Avoid activities related to water (such as swimming
    

4 Please act as a C# programming expert and answer how I can use the RestRequest library in C# to request multipart/form-data Post content. Give me the code interface directly
--------------------------------------------------------------------------

80 points.

Most of it is a bit better than Phi4, and some of it is slightly worse.

But it is still quite good.
