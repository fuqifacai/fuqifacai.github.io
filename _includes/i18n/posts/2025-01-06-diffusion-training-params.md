[Visit the 2img.ai site for more AI/AIGC information](https://2img.ai)
[Visit the personal tech blog: fuqifacai.github.io](https://fuqifacai.github.io)

Most illustrations in this article were generated for free with the WeChat mini program PhotoTalk.
![](/img/小程序码.png)

AIGC technical discussion group
![](/img/RA群永久二维码.png)

1. Introduction
This article will introduce, as accessibly as possible, the principles and effects of advanced training parameters in diffusion model training. This is a notes-style article, intended to learn together with readers and help them gain a basic understanding of these awkwardly named parameters. This article will not involve any complex mathematical derivations. Readers interested in the mathematical principles can look up the relevant materials themselves.
2. Prerequisites
This section will introduce the basic concepts of diffusion models to help readers gain a basic scientific understanding of diffusion models. This article assumes that readers already understand some more basic computer knowledge, such as how computers store images.


2.1. Diffusion models
2.1.1. What is a diffusion model?
Diffusion
Diffusion models are currently the most common underlying architecture for image generation models; models such as Stable Diffusion and NovelAI Diffusion V3 all belong to this category. Scientists were inspired by the thermodynamic phenomenon of ink gradually spreading after being dropped into a beaker. Ink gradually diffusing from a droplet and mixing with water to become a solution is a process from order to disorder, which is similar to the process of painting from a draft to a finished work, except that the latter is the reverse process from disorder to order. An ink droplet can spontaneously dissolve into a solution, and you can also easily smear and destroy a work of art, yet it is difficult to separate ink and water, and it is also difficult to reconstruct a painting—destroying order is easy; restoring order is hard.
Information entropy in diffusion
Understanding information and noise in diffusion models is very important. From the perspective of information, order represents information, while disorder represents noise. In image processing, noise refers to the chaotic, disordered parts of a picture, such as a damaged photograph. An image filled with noise and completely noisy is called white noise, like the snow on an old television.
Noise and information in an image are two complementary concepts: the more noise there is, the noisier the image, and the less information the image contains; the less noise there is, the cleaner the image, and the more information the image contains. The ratio of information to noise is called the signal-to-noise ratio, abbreviated SNR. Ink in droplet form and a completed painting contain much information and little noise, and have the highest signal-to-noise ratio (= positive infinity); while ink in solution form and a freshly drafted sketch contain little information and much noise, and have the lowest signal-to-noise ratio (= 0).

Forward diffusion and reverse diffusion
As mentioned above, destroying order is easier than restoring it, and the characteristic of AI is learning from experience. Scientists have AI observe the process in which information is destroyed and noise is introduced, and use this as experience to learn how to eliminate noise and reconstruct information.
Among these, the process of destroying information, adding noise, and gradually lowering the signal-to-noise ratio is called forward diffusion, while the process of eliminating noise, reconstructing information, and gradually raising the signal-to-noise ratio is called backward diffusion. The model learns knowledge from forward diffusion (training) and applies the knowledge it has learned in reverse diffusion (inference).

Image generation with diffusion models
Training of a diffusion model begins with a clean image x0 with no noise at all. The initial time is recorded as t=0. After each unit of time, a certain proportion of noise is added to the image to destroy part of the information in the image. As time increases, the image becomes noisier and noisier, until a large amount of noise completely drowns out all information in the image and the image becomes white noise. The time at this point is recorded as t=T, and the white-noise image as xT.
In this way, in forward diffusion, every image corresponds to a white-noise image. After learning enough correspondences between white noise and images, and figuring out the patterns of how white noise is produced, the model can "guess" from any white-noise image roughly which image it corresponds to. Even if the model has not seen that white noise, it can still apply the patterns it has learned and mastered to achieve this.
Reverse diffusion reverses the process of forward diffusion. To reverse time, it sets the current time to the time t=T at which white noise was produced in forward diffusion, names the white noise x'T, and begins gradually, after each unit of time, to remove a certain proportion of noise from x'T. Finally, as a little noise is removed at a time, the white noise is "restored" to the original image, called x'0, that is, the finally generated image.
The time described here is not time in the real physical sense, but a metaphor for the physical thermodynamic diffusion process. Each time point of adding noise and removing noise is called a timestep.
Forward diffusion usually contains 1000 timesteps. Fully simulating denoising at every timestep in reverse diffusion is very time-consuming. And because the model has already mastered sufficiently rich knowledge and fully understands how much noise it should remove at each timestep when reconstructing an image, it is enough to sample a few of the complete timesteps (usually 20–40) for the model to remove enough noise. Which timesteps are sampled is decided by the sampler, such as Euler A, DPM 2M, DDIM, and so on.
Prompt-guided image generation
To guide a diffusion model to generate an image with specified content, the training image needs a caption that describes the content of the picture. The caption is passed into the diffusion model together with the image to associate the two.
2.1.2. Structure of a diffusion model
Modules of a diffusion model
A diffusion model is not a single simple model, but a complex model composed of multiple parts, each of which is called a module. The basic modules of a conventional diffusion model are:
- UNET: The most important structure of a diffusion model, and also the main object of training and fine-tuning. Given a noisy image xt and the current time t, it is used to predict x(t-1), that is, the image of the previous timestep. Network structures with this function can replace UNET, for example ViT and DiT, which have been shown to work better.
- Text Encoder: Associates text and images, and can be trained during fine-tuning.
- VAE: An image encoder that can extract the key and easily recognizable main features of an image, compress (encode) the image into latent space as a latent variable, or decompress (decode) the latent variable back into the original image. A VAE can greatly reduce image size and speed up model processing. A diffusion model that uses a VAE is called a latent diffusion model.
- Tokenizer: Used to translate text prompts into tokens, which are then processed into numeric input that the model can accept, also called a text embedding.

2.1.3. Forward diffusion
The forward diffusion process gradually adds noise to an image. In essence, after each timestep, a Gaussian-distributed noise of the same size as the image is randomly generated and mixed with the noisy image at that moment in a certain proportion. The longer time passes, the noisier the image becomes. In addition, the amount and shape of noise added at each moment are also different. As the timestep increases, the mean of the added Gaussian noise gradually decreases, while the variance gradually increases. Until the end, the image becomes completely noisy and turns into a field of white noise, following a standard Gaussian distribution with mean 0 and variance 1.
To measure the amount and shape of noise in the noisy image after noise has been added up to time t=t, we introduce the variables αt and σt to represent the mean and standard deviation of the noise injected at a specific moment. According to the paper authors' complex mathematical reasoning, the sum of the squares of αt and σt always equals 1. αt^2 becomes smaller and smaller as the timestep increases, while σt^2 = 1 - αt^2 becomes larger and larger. The ratio of their squares is the signal-to-noise ratio mentioned earlier, snr(t) = αt^2 / σt^2.

2.1.4. Reverse diffusion
Noise prediction
Reverse diffusion is model inference. Reverse diffusion starts from a randomly generated white-noise image, gradually eliminates a certain proportion of noise from the white noise, and finally gradually obtains a clear, complete image. This process can be simplified as follows: when receiving any noisy image, the model must be able to predict the original image after that noisy image is denoised, no matter how noisy the image is. And another additional input—the timestep t—also tells the model how noisy the image is, to assist denoising.
Because the model already has the ability, from forward diffusion, to destroy the original image to obtain its corresponding white noise, the task of having the model predict the original image after denoising is actually equivalent to having the model predict the white noise after the noisy image is fully noised. After mathematical reasoning, this conversion is equivalent to: the loss function for predicting the original image = snr * the loss function for predicting white noise. Here, the loss function is an important concept in machine learning; it measures the gap between the value predicted by the model and the true value.
Making this conversion happen during generation is mathematically much more difficult, and this article will not go into it in detail. Interested readers may refer to Diffusion Models - Principles - Zhihu (zhihu.com). After the conversion, although the ultimate goal is the same, the model's surface task becomes predicting white noise rather than the original image. Therefore, this prediction method is called noise prediction.

To complete this noise prediction task, reverse diffusion needs to learn knowledge about the distribution patterns of noise from forward diffusion. The specific learning method is that, in each training step, the following steps are performed:
1. Sample an image: sample an image x0 from the dataset;
2. Sample a timestep: randomly sample an integer t ∈ [0, 1000] between 0 and 1000 as the timestep to learn;
3. Add noise: add Gaussian-distributed noise ε with mean αt and standard deviation σt to x0, obtaining xt;
4. Predict: input xt and t into the model, and have the model generate the white noise it believes corresponds to xt, recorded as ε';
5. Compute the error: compute the size of the error between the true noise ε and the predicted noise ε', recorded as L;
6. Update weights: through machine learning methods, have the model learn in the direction of reducing L, that is, update its own weight values.

7. Main text
3.1. V-Prediction
V-Prediction is another model prediction method besides noise prediction. The "V" in the name "V-Prediction" refers to Velocity. So, the velocity of what is being predicted? To figure this out, we need to go back to the earlier text. From 2.1.3. Forward diffusion, we learned that the amount of noise added at the model's t-th timestep relative to the original image follows a normal distribution with mean αt and variance σt, and satisfies αt^2 + σt^2 = 1, which looks very much like sin(φ)^2 + cos(φ)^2 = 1 in trigonometry. Therefore, if we treat αt and σt as sin(φ) and cos(φ) respectively, then the change of the noise added in forward diffusion from (α0=1, σ0=0) to (αt=0, σt=1) is equivalent to the change of the vector z=(αt, σt) on the unit circle turning from the vertical axis toward the horizontal axis, with the tangent being the velocity v, as shown in the figure below:
Therefore, the velocity in V-Prediction actually refers to the velocity of change of the added noise. After mathematical derivation, predicting this velocity is also equivalent to predicting the original image. The only difference is the extra coefficient multiplied in front of the V-Prediction loss function, that is: the V-Prediction loss function = (snr + 1) * the original-image prediction loss function.
Combining this with the conversion formula between original-image prediction and noise prediction above, we obtain the relationship between original-image prediction and V-Prediction: the V-Prediction loss function = (snr + 1)/snr * the noise prediction loss function.
Comparing the conversion relationships of V-Prediction and noise prediction with original-image prediction, it is not hard to find that when the timestep t=T, the signal-to-noise ratio snr(T) = 0. At this point the loss of noise prediction is constantly 0, and the model cannot learn from it. But V-Prediction, by adding 1 to the coefficient snr and turning it into (snr + 1), avoids snr equaling 0 at any timestep. This seemingly simple and intuitive modification improves training.
For more mathematical derivations about V-Prediction, see: v-prediction in diffusion models - Zhihu (zhihu.com)
Original paper: [2202.00512] Progressive Distillation for Fast Sampling of Diffusion Models (arxiv.org)

3.2. Zero Terminal SNR




3.3. Min SNR Gamma
Min SNR gamma was proposed to solve a training defect that is not easy to notice. To understand this defect, we need to review the role of the loss function. In machine learning, the loss function measures the gap between the predicted value and the true value. The model updates its own weights according to the gap computed by the loss function. The larger the gap, the farther the model believes it is from the true value, and therefore the more it tends to move in the direction of the true value.
In ordinary diffusion model training, the weights of the loss function at different timesteps are the same, and the error between the model's prediction and the truth is not affected by the timestep t. However, training at different timesteps actually interferes with each other. For example, knowledge learned at the 100th timestep will interfere with knowledge at the 500th timestep. For a more intuitive understanding, we might as well subdivide the entire task into 1000 independent learning tasks. In the t/1000-th task, the model is required specifically to denoise the noisy image at the t-th timestep to generate the original image. But during training, the model has only one set of weights, and they are updated once after every training step. However, during training, we train a specific timestep sampled from 0–1000. This mutual interference of knowledge between different timesteps hinders the model's learning, and the model needs a very, very long time to gradually learn to coexist peacefully with these 1000 subtasks.
However, solving such a problem of optimizing all subtasks at the same time is mathematically very difficult and requires a large amount of compute, which in the end may actually slow down training. Therefore, the authors chose an alternative, namely the min SNR strategy. This strategy turns the original loss function into: the min SNR loss function = min(snr, γ) * the original-image prediction loss function. Here, γ is a manually set constant value, defaulting to 5.
Compared with the noise prediction loss function, the coefficient multiplied in the min SNR loss function is min(snr, γ) rather than the snr in noise prediction. Because the signal-to-noise ratio snr(t) gradually decreases from positive infinity to 0 as the timestep t increases, the coefficient of the min SNR loss function constrains the weight of the loss function at low timesteps, essentially limiting the model from focusing on learning overly small noise details.
This raised the convergence speed of model training to 3.4 times the original, as shown in the figure below:

Original paper: [2303.09556] Efficient Diffusion Training via Min-SNR Weighting Strategy (arxiv.org)

3.4. Rectified Flow
Rectified Flow, abbreviated RF, is one of the effective methods applied in the Stable Diffusion 3 paper. This method improves the probability that mid-range timesteps are sampled by changing the sampling of timesteps during training from equal-probability random sampling.
Readers who have observed the image generation process should be able to notice that the sampling steps that play an important role in image structure are often the middle stretch, which corresponds to the mid-range timesteps. To take these important timesteps into account more during training, SD3 achieved satisfactory results by changing the sampling distribution of timesteps from a uniform distribution to a logistic-normal distribution. Here, a logistic-normal distribution can be simply understood as a more controllable and flexible normal distribution, represented by two parameters m and s. m represents the peak position, and s represents the variance. The effects of the two on the distribution result are shown in the figure below:
However, applying RF also changes the model's noise-adding method, so it cannot be used in fine-tuning.
Original address: [2403.03206] Scaling Rectified Flow Transformers for High-Resolution Image Synthesis (arxiv.org)
