---
layout: post
title: "流匹配：从噪声到数据的八个交互实验"
date: 2026-12-10 10:00:00 +0800
description: 通过向量场、概率路径与双月牙模型训练，交互式理解流匹配如何把噪声变成数据。
tags: [flow-matching, generative-models, interactive]
categories: [notes]
permalink: /blog/2026/flow-matching-interactive/
flow_matching: true
toc:
  beginning: true
related_posts: false
---

<div class="flow-matching-blog" markdown="0">
<p>交互实现改编自 Mario Gemoll 的 <a href="https://mariogemoll.com/flow-matching" target="_blank" rel="noopener">Flow Matching</a>。</p>
<p>流匹配将生成过程描述为一个随时间变化的向量场。这篇笔记将相关概念串成八个交互实验，从粒子的运动、概率分布的变化，一直推进到模型训练与采样。</p>
<p>依次尝试移动目标点、拖动时间轴、切换噪声调度。后面的训练和生成实验相互关联：训练暂停或结束后，生成实验会使用当前模型。</p>
<section class="experiment" id="vector">
<h2 id="时变向量场">时变向量场</h2>
<p>向量场为每个位置和时刻指定一个速度。粒子沿着当前速度运动，就形成一条随时间展开的轨迹。</p>
<div class="equation"><math display="block"><mover><mi>x</mi><mo>˙</mo></mover><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>u</mi><mi>t</mi></msub><mo>(</mo><mi>x</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>)</mo></math></div>
<p class="operation"><strong>操作：</strong>在画布上点击或拖动，改变粒子的出发点；用下方时间轴观察运动过程。可切换是否显示真实轨迹。</p>
<div class="visualization-container" id="vector-field-visualization"></div>
</section>
<section class="experiment" id="euler">
<h2 id="欧拉方法">欧拉方法</h2>
<p>把连续运动切成许多小步，每一步都使用当前位置的速度近似推进。步数越多，通常越接近真实轨迹。</p>
<div class="equation">x<sub>t+Δt</sub> = x<sub>t</sub> + Δt · u<sub>t</sub>(x<sub>t</sub>)</div>
<p class="operation"><strong>操作：</strong>拖动出发点；调整“步数”，比较“真实轨迹”和“欧拉近似”。试试用很少的步数，观察误差如何产生。</p>
<div class="visualization-container" id="euler-method-visualization"></div>
</section>
<section class="experiment" id="conditional">
<h2 id="条件概率路径">条件概率路径</h2>
<p>固定一个目标数据点 z。在 t = 0 时从标准高斯分布采样，随后让均值移向 z，同时收缩方差；到 t = 1 时，样本集中到目标点。</p>
<div class="equation">x<sub>t</sub> = α(t) · z + β(t) · ε，　ε ∼ N(0, I)<br><small>p<sub>t</sub>(x | z) = N(α(t)z, β(t)²I)</small></div>
<p class="operation"><strong>操作：</strong>拖动画布中的目标点，切换调度公式，或拖动时间轴。勾选“概率密度”查看分布背景，点击“重新采样”刷新随机样本。</p>
<p class="explain">这里展示的是各时刻的采样快照。概率路径本身只规定每个时刻的分布，并没有规定单个粒子如何连续运动。</p>
<div class="visualization-container" id="conditional-probability-path-visualization"></div>
</section>
<section class="experiment" id="conditional-ode">
<h2 id="条件路径与-ode">条件路径与 ODE</h2>
<p>左边显示条件概率路径的采样快照，右边显示固定初始粒子沿对应 ODE 运动。两者在相同时刻具有相同的目标分布，但单个样本的表现方式不同。</p>
<div class="equation">u<sub>t</sub>(x | z) = [α̇(t) − β̇(t)α(t)/β(t)]z + [β̇(t)/β(t)]x</div>
<p class="operation"><strong>操作：</strong>拖动目标点，观察两幅图同步变化；在右侧打开“向量场”或“轨迹”。切换调度后，再看同一组粒子如何运动。</p>
<div class="visualization-container" id="conditional-probability-path-ode-visualization"></div>
<div class="legend"><span>绿色散点：样本</span><span>细线与箭头：运动轨迹、局部速度</span></div>
</section>
<section class="experiment" id="marginal">
<h2 id="边缘概率路径与-ode">边缘概率路径与 ODE</h2>
<p>目标不再是单个点，而是一个高斯混合分布。对不同目标点的条件分布进行汇总，就得到边缘分布；相应的边缘向量场把初始噪声整体搬运到目标分布。</p>
<div class="equation"><math display="block"><msub><mi>p</mi><mi>t</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mo>∫</mo><msub><mi>p</mi><mi>t</mi></msub><mo>(</mo><mi>x</mi><mo>|</mo><mi>z</mi><mo>)</mo><msub><mi>p</mi><mtext>data</mtext></msub><mo>(</mo><mi>z</mi><mo>)</mo><mi>d</mi><mi>z</mi></math></div>
<p class="operation"><strong>操作：</strong>点击“编辑目标分布”，画面会停在 t = 1。拖动中心点可以移动分量，拖动轴端点可调整形状与方向，右侧滑杆调节权重，“＋”可新增分量。点“完成”后播放，查看新的分布变换。</p>
<p class="explain">本示例选用能解析计算的高斯混合分布，因此可以直接展示边缘向量场。下一组实验会用神经网络学习更一般的数据分布。</p>
<div class="visualization-container" id="marginal-probability-path-ode-visualization"></div>
</section>
<section class="experiment" id="moons">
<h2 id="双月牙数据集">双月牙数据集</h2>
<p>两条弯曲的月牙组成一个简单但非高斯的二维数据分布。接下来的模型会学习把标准高斯噪声变成这种形状。</p>
<p class="operation"><strong>操作：</strong>点击“重新采样”，查看从同一数据分布中重新抽取的样本。</p>
<div class="visualization-container" id="moons-dataset-visualization"></div>
</section>
<section class="experiment" id="training">
<h2 id="训练流匹配模型">训练流匹配模型</h2>
<p>网络输入位置 (x, y) 和时间 t，输出二维速度。每个训练步骤随机选择数据点 z、时间 t 和噪声 ε，构造插值点，并让预测速度接近 z − ε。</p>
<div class="equation">x<sub>t</sub> = tz + (1 − t)ε<br>L(θ) = E[‖u<sub>θ</sub>(x<sub>t</sub>, t) − (z − ε)‖²]</div>
<p class="operation"><strong>操作：</strong>点击“开始训练”，观察损失曲线；可以暂停、继续或重新训练。也可以先到下一个实验点击播放，直接使用预训练模型。</p>
<p class="explain">训练在当前浏览器中进行。暂停后可到生成实验观察当前模型的效果；“重新训练”会从随机参数开始。</p>
<div class="visualization-container" id="flow-matching-training-visualization"></div>
</section>
<section class="experiment" id="generation">
<h2 id="从噪声生成样本">从噪声生成样本</h2>
<p>从标准高斯噪声出发，反复查询模型预测的速度，用欧拉方法推进到 t = 1。经过训练，终点样本会逐渐呈现双月牙形状。</p>
<div class="equation">x<sub>0</sub> ∼ N(0, I)，　x<sub>t+Δt</sub> = x<sub>t</sub> + Δt · u<sub>θ</sub>(x<sub>t</sub>, t)</div>
<p class="operation"><strong>操作：</strong>首次点击播放，将加载预训练模型并计算轨迹。拖动时间轴观察从噪声到数据的过程；“重新采样”会生成一组新的初始噪声，勾选“向量场”查看模型预测的速度。</p>
<div class="visualization-container" id="flow-matching-inference-visualization"></div>
</section>
<footer class="footer">
<details><summary>代码许可与第三方依赖</summary><p>原交互代码：Copyright (C) 2026 Mario Gemoll，0BSD；React / React DOM：MIT；TensorFlow.js：Apache-2.0；JSZip：MIT；FileSaver.js：MIT。依赖已打包到本文件，相关版权声明保留在内嵌代码中。</p><pre>Copyright (C) 2026 Mario Gemoll

Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.</pre></details>
</footer>

</div>
