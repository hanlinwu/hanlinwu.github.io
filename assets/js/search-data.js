// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-funding",
          title: "Funding",
          description: "Research grants and funding.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/funding/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Courses and teaching materials.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "post-流匹配-从噪声到数据的八个交互实验",
        
          title: "流匹配：从噪声到数据的八个交互实验",
        
        description: "通过向量场、概率路径与双月牙模型训练，交互式理解流匹配如何把噪声变成数据。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/flow-matching-interactive/";
          
        },
      },{id: "post-deltavlm-基于指令引导的遥感影像交互式变化分析",
        
          title: "DeltaVLM: 基于指令引导的遥感影像交互式变化分析",
        
        description: "我们提出了 DeltaVLM，一个支持自然语言交互的遥感影像变化分析框架，能够根据用户指令灵活地理解和描述双时相遥感影像中的变化。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/deltavlm/";
          
        },
      },{id: "news-paper-accepted-changechat-an-interactive-model-for-remote-sensing-change-analysis-via-multimodal-instruction-tuning-at-icassp-2025",
          title: '🎉 Paper accepted: “ChangeChat: An Interactive Model for Remote Sensing Change Analysis via...',
          description: "",
          section: "News",},{id: "news-paper-published-deltavlm-interactive-remote-sensing-image-change-analysis-via-instruction-guided-difference-perception-in-remote-sensing-2026",
          title: 'Paper published: “DeltaVLM: Interactive Remote Sensing Image Change Analysis via Instruction-Guided Difference Perception”...',
          description: "",
          section: "News",},{id: "news-paper-accepted-mapsr-prompt-driven-land-cover-map-super-resolution-via-vision-foundation-models-by-grsl",
          title: '🎉 Paper accepted: “MapSR: Prompt-Driven Land Cover Map Super-Resolution via Vision Foundation Models”...',
          description: "",
          section: "News",},{id: "news-paper-accepted-linearized-coupling-flow-with-shortcut-constraints-for-one-step-face-restoration-at-ieee-smc-2026",
          title: '🎉 Paper accepted: “Linearized Coupling Flow with Shortcut Constraints for One-Step Face Restoration”...',
          description: "",
          section: "News",},{id: "news-paper-accepted-flow-based-gaussian-splatting-for-continuous-scale-remote-sensing-image-super-resolution-by-grsl",
          title: '🎉 Paper accepted: “Flow-based Gaussian Splatting for Continuous-Scale Remote Sensing Image Super-Resolution” by...',
          description: "",
          section: "News",},{id: "news-paper-accepted-trajectory-drift-guides-dynamic-inference-for-image-restoration-at-aaai-2027",
          title: '🎉 Paper accepted: “Trajectory Drift Guides Dynamic Inference for Image Restoration” at AAAI...',
          description: "",
          section: "News",},{id: "teachings-深度学习",
          title: '深度学习',
          description: "研究生课程。",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/deep-learning-2026fall/";
            },},{id: "teachings-深度学习与生成模型导论",
          title: '深度学习与生成模型导论',
          description: "本科生课程。",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/deep-learning-and-generative-models-2026fall/";
            },},{id: "teachings-深度学习概论",
          title: '深度学习概论',
          description: "本科生课程。",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-deep-learning-2026fall/";
            },},{id: "teachings-神经网络与深度学习-辅修",
          title: '神经网络与深度学习（辅修）',
          description: "面向非计算机专业的神经网络与深度学习导论课程，涵盖机器学习基本概念、深度学习基本原理及生成式人工智能的基本原理。",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/neural-networks-deep-learning-2026spring/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%68%6C%77%75@%62%66%73%75.%65%64%75.%63%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/hanlinwu", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=o4bZgbIAAAAJ", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-3505-0521", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
