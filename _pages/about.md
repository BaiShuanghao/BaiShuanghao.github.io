---
permalink: /
title: ""
excerpt: "Shuanghao Bai — robot learning, vision-language-action models, and humanoid intelligence."
author_profile: true
homepage: true
redirect_from:
  - /about/
  - /about.html
---

<style>
  .homepage { background-color: #fbfcfb; background-image: radial-gradient(ellipse 1000px 750px at 0% 12%, rgba(104,142,146,.075), transparent 75%), radial-gradient(ellipse 900px 800px at 100% 85%, rgba(145,159,146,.065), transparent 75%); background-attachment: fixed; color: #282d30; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif; }
  .homepage .masthead { background: rgba(251,252,251,.98); border-bottom: 1px solid #e5e7e5; }
  .homepage .masthead__inner-wrap { max-width: 1400px; padding: 16px 32px; }
  .homepage .greedy-nav { background: transparent; font-size: 16px; }
  .homepage .greedy-nav a { color: #515b5e; }
  .homepage .research-flow { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none; opacity: .72; }
  .homepage #main { position: relative; z-index: 1; }
  .homepage #main { max-width: 1400px; padding: 56px 40px 96px; margin: 0 auto; display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 64px; align-items: start; }
  .homepage #main::before, .homepage #main::after { display: none; }
  .homepage .page { width: 100%; float: none; padding: 0; margin: 0; min-width: 0; }
  .homepage .sidebar { width: 100%; float: none; padding: 0; margin: 0; position: sticky; top: 106px; font-family: inherit; }
  .homepage .profile_box { display: block; padding: 0 28px 0 0; border-right: 1px solid #e0e4e1; }
  .homepage .author__avatar { display: block; width: auto; }
  .homepage .author__avatar img { width: 172px; height: 194px; max-width: 100%; min-width: 0; padding: 0; border: 0; border-radius: 2px; object-fit: cover; }
  .homepage .author__content { display: block; padding: 0; width: 100%; min-width: 0; }
  .homepage .sidebar .author__name { font-family: Georgia, "Times New Roman", serif; font-size: 27px; font-weight: 400; line-height: 1.25; margin: 24px 0 12px; color: #252c2c; letter-spacing: -.03em; }
  .homepage .author__urls-wrapper { display: block; margin: 0; cursor: default; }
  /* Override the legacy mobile script's inline display:none. */
  .homepage .author__urls { display: block !important; position: static; margin: 0; padding: 20px 0 0; list-style: none; border: 0; border-top: 1px solid #e0e4e1; background: transparent; box-shadow: none; z-index: auto; }
  .homepage .author__urls::before, .homepage .author__urls::after, .homepage .author__urls_sm { display: none; }
  .homepage .author__urls li { font-family: inherit; font-size: 16px; line-height: 1.6; white-space: normal; margin: 0 0 8px; }
  .homepage .author__urls a { display: flex; align-items: center; gap: 8px; min-height: 36px; padding: 4px 0; margin: 0; color: #566367; text-decoration: none; }
  .homepage .author__urls a:hover { color: #254f56; text-decoration: underline; text-underline-offset: 5px; }
  .homepage .author__urls .author__xiaohongshu { color: #954955; font-size: 15px; }
  .homepage .xiaohongshu-icon { display: inline-flex; flex: 0 0 26px; justify-content: center; align-items: center; width: 26px; height: 24px; border: 1px solid #bb8e96; border-radius: 2px; color: #954955; font-size: 7px; font-weight: 700; white-space: nowrap; }
  .home-page { --home-ink: #282d30; --home-muted: #596569; --home-blue: #365f68; --home-line: #dce2df; --home-serif: Georgia, "Times New Roman", "Noto Serif SC", "Songti SC", SimSun, serif; --home-mono: "SFMono-Regular", Consolas, "Liberation Mono", monospace; font-size: 19px; line-height: 1.85; overflow-wrap: anywhere; }
  .home-page *, .home-page *::before, .home-page *::after { box-sizing: border-box; }
  .home-page a { color: var(--home-blue); text-decoration: underline; text-decoration-color: #adbfc0; text-underline-offset: 4px; text-decoration-thickness: 1px; transition: color 180ms ease, background-color 180ms ease, border-color 180ms ease, text-decoration-color 180ms ease; }
  .home-page a:hover { color: #183f47; text-decoration-color: currentColor; }
  .homepage a:focus-visible, .home-page summary:focus-visible { outline: 2px solid #456f77; outline-offset: 5px; }
  .home-page p, .home-page li { font-size: 1em; }
  .home-page p { margin: 0 0 1em; }
  .home-page h1, .home-page h2, .home-page h3 { color: var(--home-ink); line-height: 1.3; }
  .home-page h2 { margin: 64px 0 28px; padding: 0 0 17px; border-bottom: 1px solid var(--home-line); font-family: var(--home-serif); font-size: 34px; font-weight: 400; letter-spacing: -.025em; }
  .home-page .section-heading { display: grid; grid-template-columns: 38px minmax(0, 1fr); align-items: baseline; gap: 16px; }
  .home-page .section-heading::before { display: none; }
  .home-page .section-number { color: #617d80; font-family: var(--home-mono); font-size: 13px; font-weight: 400; letter-spacing: .08em; font-variant-numeric: tabular-nums; }
  .home-page h3 { margin: 1.5em 0 .8em; font-size: 23px; }
  .home-page [id] { scroll-margin-top: 110px; }
  .page__content .home-page #about-me { margin-top: 0; }
  .page__content .home-page #about-me::before { display: none; }
  .home-page .home-intro { padding: 8px 0 38px; border-bottom: 1px solid var(--home-line); }
  .home-page .intro-eyebrow { color: #536e72; font-family: var(--home-mono); font-size: 14px; font-weight: 400; letter-spacing: .12em; text-transform: uppercase; margin-bottom: 30px; }
  .home-page h1 { width: fit-content; max-width: 100%; padding: 0 18px 0 0; border: 0; margin: 0 0 18px; font-family: var(--home-serif); font-weight: 400; color: #202829; font-size: clamp(44px, 4.6vw, 66px); letter-spacing: -.055em; line-height: 1.12; }
  .home-page h1::before { display: none; }
  .home-page h1 span { display: inline-block; font-family: "Noto Serif SC", "Songti SC", SimSun, serif; color: #697775; font-size: .43em; font-weight: 400; letter-spacing: .12em; margin-left: .5em; white-space: nowrap; vertical-align: middle; }
  .home-page .intro-role { color: #5b696b; font-size: 17px; margin-bottom: 10px; }
  .home-page .intro-role span { margin: 0 10px; color: #acb9b6; }
  .home-page .intro-location { color: #536a6d; font-size: 18px; margin-bottom: 30px; }
  .home-page .intro-lead { max-width: 34em; font-family: var(--home-serif); font-size: 27px; line-height: 1.6; color: #3d494c; margin-bottom: 30px; letter-spacing: -.012em; }
  .home-page .intro-lead strong { color: #263c40; font-weight: 400; }
  .home-page .intro-actions { display: flex; flex-wrap: wrap; gap: 28px; align-items: center; font-size: 16px; }
  .home-page .hero-button { color: #fdfdfc; background: #304d51; padding: 9px 19px; border: 1px solid #304d51; border-radius: 2px; text-decoration: none; font-weight: 500; }
  .home-page .hero-button:hover { color: #fff; background: #243e42; }
  .home-page .hero-text-link { padding: 9px 0; }
  .home-page .intro-biography { margin: 32px 0 38px; }
  .home-page .research-topics { display: flex; flex-wrap: wrap; gap: 8px 0; list-style: none; margin: 26px 0 0; padding: 0; }
  .home-page .research-topics li { margin: 0; color: #587175; font-family: var(--home-mono); font-size: 14px; line-height: 1.7; }
  .home-page .research-topics li:not(:last-child)::after { content: "/"; color: #9eaeac; margin: 0 14px; }
  .home-page .recruiting { padding: 26px 30px; border-left: 2px solid #54767a; background: #f2f5f3; }
  .home-page .recruiting-heading { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 16px; }
  .home-page .recruiting-label { margin: 0; color: #526e70; font-family: var(--home-mono); font-size: 14px; font-weight: 400; letter-spacing: .07em; text-transform: uppercase; }
  .home-page .recruiting-status { display: inline-flex; align-items: center; gap: 9px; color: #596b6c; font-family: var(--home-mono); font-size: 14px; }
  .home-page .recruiting-status::before { content: ""; width: 6px; height: 6px; flex: 0 0 6px; border-radius: 50%; background: #6c8b7d; }
  .home-page .recruiting h2 { margin: 0 0 18px; padding: 0; border: 0; font-family: var(--home-serif); font-weight: 400; font-size: 30px; color: #2c4447; }
  .home-page .recruiting p { font-size: 18px; line-height: 1.85; }
  .home-page .recruiting-chinese { color: #596769; }
  .home-page .recruiting-button { display: inline-block; margin: 6px 20px 6px 0; padding: 8px 16px; border: 1px solid #6b8384; border-radius: 2px; color: #304f54; font-size: 16px; font-weight: 500; text-decoration: none; }
  .home-page .recruiting-button:hover { background: #e4ece8; }
  .home-page .recruiting-email { display: inline-block; font-size: 16px; }
  .home-page .recruiting-paths { display: flex; flex-wrap: wrap; gap: 12px 20px; margin: 20px 0 12px; }
  .home-page .recruiting-paths .recruiting-button { margin: 0; }
  .home-page .news-list { list-style: none; padding: 0; margin: 0; }
  .home-page .news-list li { display: grid; grid-template-columns: 7.1em minmax(0, 1fr); gap: 24px; margin-bottom: 20px; font-size: 18px; line-height: 1.75; }
  .home-page .news-list time { color: #536b6e; font-family: var(--home-mono); font-size: 18px; line-height: inherit; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .home-page .news-hint { margin: -12px 0 18px; color: #596b6c; font-size: 15px; }
  .home-page .news-rail { height: min(480px, 65vh); min-height: 240px; overflow-y: auto; padding: 8px 24px 8px 0; scrollbar-width: thin; scrollbar-color: #819b9c #e8eeeb; scrollbar-gutter: stable; border-bottom: 1px solid var(--home-line); }
  .home-page .news-rail::-webkit-scrollbar { width: 7px; }
  .home-page .news-rail::-webkit-scrollbar-track { background: #e8eeeb; }
  .home-page .news-rail::-webkit-scrollbar-thumb { background: #819b9c; border-radius: 4px; }
  .home-page .news-rail:focus-visible { outline: 2px solid #456f77; outline-offset: 6px; }
  .home-page details { margin: 24px 0; }
  .home-page summary { width: fit-content; padding: 8px 0; color: var(--home-blue); cursor: pointer; font-size: 17px; font-weight: 400; }
  .home-page details[open] > summary { margin-bottom: 16px; }
  .home-page .section-note { color: var(--home-muted); font-size: 17px; }
  .home-page .research-paper { display: grid; grid-template-columns: 210px minmax(0, 1fr); gap: 30px; padding: 30px 0; margin: 0; border-bottom: 1px solid var(--home-line); }
  .home-page .research-paper__image { position: relative; display: grid; place-items: center; align-self: start; aspect-ratio: 4 / 3; padding: 12px; margin-top: 6px; min-width: 0; overflow: hidden; border: 1px solid #dce4df; background: #f7f9f7; }
  .home-page .research-paper__image::before, .home-page .research-paper__image::after { content: ""; position: absolute; width: 9px; height: 9px; pointer-events: none; border-color: #829d9d; border-style: solid; }
  .home-page .research-paper__image::before { top: 4px; left: 4px; border-width: 1px 0 0 1px; }
  .home-page .research-paper__image::after { bottom: 4px; right: 4px; border-width: 0 1px 1px 0; }
  .home-page .research-paper__image img { display: block; width: 100%; height: 100%; min-height: 0; object-fit: contain; }
  .home-page .research-paper__body { min-width: 0; }
  .home-page .research-paper h3 { margin: 10px 0 14px; font-family: var(--home-serif); font-weight: 400; font-size: 25px; letter-spacing: -.02em; }
  .home-page .research-paper p { margin-bottom: 12px; }
  .home-page .paper-venue { color: #526f74; font-family: var(--home-mono); font-size: 14px; font-weight: 400; letter-spacing: .04em; }
  .home-page .paper-authors { color: var(--home-muted); font-size: 17px; line-height: 1.75; }
  .home-page .paper-authors strong { color: #304c50; font-weight: 600; }
  .home-page u { text-decoration: none; }
  .home-page .paper-links { display: flex; flex-wrap: wrap; gap: 6px 22px; align-items: center; }
  .home-page .paper-links a { display: inline-flex; align-items: center; min-height: 32px; padding: 3px 0; font-family: var(--home-mono); font-size: 13px; font-weight: 400; letter-spacing: .02em; }
  .home-page .publication-list { font-size: 18px; }
  .home-page .publication-list > p { padding: 24px 0; margin: 0; border-bottom: 1px solid var(--home-line); }
  .home-page .publication-venue { display: block; margin-bottom: 10px; color: #526f74; font-family: var(--home-mono); font-size: 14px; font-weight: 400; }
  .home-page .experience-list > ul { list-style: none; margin: 0; padding: 0; }
  .home-page .experience-list > ul > li { padding: 0 0 30px 22px; border-left: 1px solid #bfceca; }
  .home-page .experience-list ul ul { margin: 12px 0 0; padding-left: 20px; color: var(--home-muted); font-size: 18px; }
  .home-page .awards-list { list-style: none; margin: 0; padding: 0; }
  .home-page .awards-list li { display: grid; grid-template-columns: 7.1em minmax(0, 1fr); gap: 24px; margin: 0; padding: 19px 0; border-bottom: 1px solid var(--home-line); font-size: 18px; line-height: 1.75; }
  .home-page .awards-list time { color: #536b6e; font-family: var(--home-mono); font-size: 16px; font-variant-numeric: tabular-nums; }
  @media (max-width: 1199px) {
    .homepage #main { grid-template-columns: 200px minmax(0, 1fr); gap: 40px; padding: 42px 28px 72px; }
    .homepage .profile_box { padding-right: 24px; }
    .home-page .research-paper { grid-template-columns: 170px minmax(0, 1fr); gap: 24px; }
  }
  @media (max-width: 900px) {
    .homepage #main { grid-template-columns: 1fr; gap: 36px; }
    .homepage .sidebar { position: static; }
    .homepage .profile_box { display: grid; grid-template-columns: 90px minmax(0, 1fr); gap: 18px 24px; padding: 0 0 26px; border-right: 0; border-bottom: 1px solid #e0e4e1; align-items: center; }
    .homepage .author__avatar img { width: 90px; height: 104px; }
    .homepage .sidebar .author__name { margin: 0 0 8px; }
    .homepage .author__urls-wrapper { grid-column: 1 / -1; }
    .homepage .author__urls { display: flex !important; flex-wrap: wrap; gap: 6px 20px; padding: 0; border: 0; }
    .homepage .author__urls li { margin: 0; }
  }
  @media (max-width: 600px) {
    .homepage #main { padding: 26px 22px 56px; gap: 26px; }
    .homepage .masthead__inner-wrap { padding: 12px 18px; }
    .home-page { font-size: 18px; }
    .home-page .home-intro { padding: 0 0 30px; }
    .home-page .intro-eyebrow { font-size: 14px; line-height: 1.8; margin-bottom: 28px; }
    .home-page h1 { font-size: 46px; }
    .home-page h1 span { display: block; margin: 14px 0 0; font-size: 23px; }
    .home-page .intro-role { font-size: 16px; line-height: 1.8; margin-bottom: 10px; }
    .home-page .intro-role span { margin: 0 5px; }
    .home-page .intro-lead { font-size: 25px; }
    .home-page .intro-actions { gap: 20px; }
    .home-page h2 { font-size: 31px; margin-top: 48px; }
    .home-page .section-heading { grid-template-columns: 28px minmax(0, 1fr); gap: 12px; }
    .home-page .recruiting { padding: 24px 20px; }
    .home-page .recruiting h2 { font-size: 28px; }
    .home-page .research-paper { grid-template-columns: 1fr; gap: 18px; }
    .home-page .research-paper__image { width: min(100%, 380px); }
    .home-page .awards-list li { grid-template-columns: 3.4em minmax(0, 1fr); gap: 16px; font-size: 17px; }
    .home-page .news-list li { grid-template-columns: 1fr; gap: 5px; }
    .home-page .research-topics li { font-size: 14px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .homepage #main, .homepage .masthead { animation: none; }
    .home-page a { transition: none; }
  }
</style>


<div class="home-page" markdown="1">

<header id="about-me" class="home-intro">
  <p class="intro-eyebrow">Embodied AI &amp; Robot Learning</p>
  <h1>Shuanghao Bai <span lang="zh-CN">白双豪</span></h1>
  <p class="intro-role">PhD @ XJTU <span aria-hidden="true">/</span> Co-founder @ Symbiosis Robotics</p>
  <!-- <p class="intro-location">Currently based in Xi’an, preparing to take up a faculty position.</p> -->
  <p class="intro-lead">I study how robots can learn to generalize, with a focus on <strong>vision-language-action models</strong> and <strong>humanoid intelligence</strong>.</p>
  <div class="intro-actions">
    <a class="hero-button" href="#open-positions" target="_self">Work with me</a>
    <a class="hero-text-link" href="#-publications" target="_self">Explore my research</a>
  </div>
</header>

<div class="intro-biography">
  <p>I am a co-founder of <a href="https://symbiosis-robotics.com/research/dpc/en/">Symbiosis Robotics <span lang="zh-CN">(共生知行)</span></a>, where we develop intelligent “brains” for bipedal humanoid robots. Our long-term vision is to bring humanoid robots into everyday homes and daily life.</p>
  <p>I received my Ph.D. in Artificial Intelligence from <a href="http://www.aiar.xjtu.edu.cn/">Xi’an Jiaotong University</a> in 2026, advised by Prof. <a href="https://gr.xjtu.edu.cn/web/chenbd">Badong Chen</a>. Before that, I received my bachelor’s degree in Automation from <a href="https://www.cqu.edu.cn/">Chongqing University</a> in 2022, under the supervision of Prof. <a href="https://accu.cqu.edu.cn/info/1375/9156.htm">Min Zhao</a>.</p>
  <ul class="research-topics" aria-label="Research interests">
    <li>Robot Learning</li>
    <li>Vision-Language-Action Models</li>
    <li>Generalization in Computer Vision</li>
    <li>Vision-Language Models</li>
  </ul>
</div>

<aside class="recruiting" aria-labelledby="open-positions">
  <div class="recruiting-heading">
    <p class="recruiting-label">Let’s build what’s next</p>
    <span class="recruiting-status">Open positions</span>
  </div>
  <h2 id="open-positions">Join me in advancing robot intelligence.</h2>
  <p>I will be staying at <strong>Xi’an Jiaotong University as a postdoctoral researcher</strong>, while also working <strong>part-time with Symbiosis Robotics</strong>.</p>
  <p>I welcome applications for <strong>university research opportunities and industry internships</strong>, including research assistant (RA) and research intern roles in robot learning, vision-language-action models, and humanoid robotics. I will provide hands-on, step-by-step research guidance to students. If you are excited about research, please send your CV, research interests, and any relevant work, and let me know which opportunity interests you.</p>
  <p lang="zh-CN" class="recruiting-chinese">我将留在西安交通大学从事博士后研究，同时兼职参与共生知行。高校科研与企业实习两边都欢迎投递简历，招募 RA、科研实习生，也欢迎所有想做科研的同学联系交流。我会手把手指导学生开展科研。请发来您的简历、研究兴趣及已有项目或代表作（如有），并注明意向方向。</p>
  <div class="recruiting-paths">
    <a class="recruiting-button" href="mailto:{{ site.author.email }}?subject=XJTU%20Research%20-%20RA%20%2F%20Internship">University research · 高校科研</a>
    <a class="recruiting-button" href="mailto:{{ site.author.email }}?subject=Symbiosis%20Robotics%20-%20Industry%20Internship">Industry internship · 企业实习</a>
  </div>
  <a class="recruiting-email" href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
</aside>

<h2 id="-news" class="section-heading"><span class="section-number" aria-hidden="true">01</span><span>Recent Highlights</span></h2>
<p class="news-hint">Scroll for earlier updates · 向下滚动查看往期动态</p>
<div class="news-rail" role="region" aria-labelledby="-news" tabindex="0">
  <ul class="news-list">
    <li><time datetime="2026-09-05">2026.09.05</time><div><a href="https://arxiv.org/abs/2608.16837">HAF</a> is accepted by CoRL 2026.</div></li>
    <li><time datetime="2026-08-27">2026.08.27</time><div><a href="https://ieeexplore.ieee.org/abstract/document/11674245">GIRVFM</a> is accepted by IEEE TGRS 2026.</div></li>
    <li><time datetime="2026-08-24">2026.08.24</time><div><a href="https://arxiv.org/abs/2512.22983">Embodied Robot Manipulation in the Era of Foundation Models: Planning and Learning Perspectives</a> is accepted by IEEE T-RO 2026.</div></li>
    <li><time datetime="2026-08-21">2026.08.21</time><div><a href="https://aclanthology.org/2026.emnlp-main.557/">ECO-SCE</a> is accepted by EMNLP 2026.</div></li>
    <li><time datetime="2026-08">2026.08</time><div>Symbiosis Robotics unveiled its first PR demo: <a href="https://symbiosis-robotics.com/research/dpc/en/">a Unitree G1 driving a go-kart</a>.</div></li>
    <li><time datetime="2026-06-19">2026.06.19</time><div><a href="https://arxiv.org/abs/2512.23649">RoboMirror</a> is accepted by ECCV 2026.</div></li>
    <li><time datetime="2026-06-17">2026.06.17</time><div>Two papers, <a href="https://arxiv.org/abs/2510.05827">VCoT-Grasp</a> and <a href="https://arxiv.org/abs/2605.01368">NIABench</a>, are accepted by IROS 2026.</div></li>
    <li><time datetime="2026-05-01">2026.05.01</time><div><a href="https://arxiv.org/abs/2602.01166">LaRA-VLA</a> is accepted by ICML 2026.</div></li>
    <li><time datetime="2026-03-17">2026.03.17</time><div><a href="https://arxiv.org/abs/2505.18770">DPSPG</a> is accepted by ICME 2026.</div></li>
    <li><time datetime="2025-10-13">2025.10.13</time><div>We have released the most comprehensive and content-rich survey on robot manipulation to date, titled <a href="https://arxiv.org/abs/2510.10903">Towards a Unified Understanding of Robot Manipulation: A Comprehensive Survey</a>.</div></li>
    <li><time datetime="2025-08-02">2025.08.02</time><div><a href="https://arxiv.org/abs/2508.19958">Long-VLA</a> - the first VLA model to enable skill chaining in long-horizon tasks, accompanied by the introduction of a new benchmark, L-CALVIN; accepted to CoRL 2025! See <a href="https://long-vla.github.io/">Project page</a>.</div></li>
    <li><time datetime="2025-05-06">2025.05.06</time><div>We released <a href="https://arxiv.org/abs/2505.03912">OpenHelix</a>, which provides a short survey and empirical analysis of dual-system VLA, and introduces a novel open-source dual-system VLA model.</div></li>
    <li><time datetime="2025-05-01">2025.05.01</time><div><a href="https://arxiv.org/abs/2502.02853">BC-IB</a>, the first to introduce information bottleneck theory into robotic manipulation through visual imitation learning under the lens of information theory, got accepted for ICML 2025! See <a href="https://baishuanghao.github.io/BC-IB.github.io/">Project page</a>.</div></li>
    <li><time datetime="2025-03-24">2025.03.24</time><div>One <a href="https://www.sciencedirect.com/science/article/pii/S0893608025002965">paper</a> on causal discovery that integrates Minimum Error Entropy to enable dynamic adaptation to varying levels of complexity and noise got accepted for Neural Networks 2025!</div></li>
    <li><time datetime="2025-01-23">2025.01.23</time><div><a href="https://arxiv.org/abs/2502.13508">VLAS</a>, the first vision-language-action model that incorporates speech instructions for robotic manipulation, got accepted for ICLR 2025!</div></li>
    <li><time datetime="2024-12-21">2024.12.21</time><div><a href="https://arxiv.org/abs/2409.14163">PromptTA</a>, a novel VLM-based source-free domain generalization method integrating a text adapter and diverse prompt inputs, got accepted by ICASSP 2025!</div></li>
    <li><time datetime="2024-12-14">2024.12.14</time><div>One <a href="https://arxiv.org/abs/2312.09589">paper</a> on cross-domain few-shot classification got accepted by ICASSP 2024.</div></li>
    <li><time datetime="2024-10-23">2024.10.23</time><div>The GitHub repository <a href="https://github.com/BaiShuanghao/Awesome-Robotics-Manipulation">Awesome-Robotics-Manipulation</a> is now public! Let’s work together to build a comprehensive and valuable resource for the robotics and AI community!</div></li>
    <li><time datetime="2024-07-04">2024.07.04</time><div><a href="https://arxiv.org/abs/2404.19286">SPG</a>, a novel VLM-based domain generalization method that introduces generative concepts into prompt learning, got accepted by ECCV 2024.</div></li>
    <li><time datetime="2024-05-02">2024.05.02</time><div><a href="https://arxiv.org/abs/2405.08779">JRNGC</a>, a unified causal discovery method that leverages the Jacobian matrix to address high-dimensional multivariate causal discovery, got accepted by ICML 2024!</div></li>
    <li><time datetime="2023-12-09">2023.12.09</time><div><a href="https://arxiv.org/abs/2312.09553">PDA</a>, a novel VLM-based prompt learning approach for unsupervised domain adaptation that integrates and thoroughly evaluates diverse prompt learning methods, got accepted by AAAI 2024!</div></li>
  </ul>
</div>

<h2 id="-publications" class="section-heading"><span class="section-number" aria-hidden="true">02</span><span>Selected Research</span></h2>
<p class="section-note">Selected papers and preprints. Full publication records are available on <a href="{{ site.author.googlescholar }}">Google Scholar</a>. * denotes equal contribution.</p>

<article class="research-paper">
  <div class="research-paper__image"><img loading="lazy" decoding="async" src="{{ "/images/paper/arxiv-2026-hex.gif" | relative_url }}" alt="HEX: Humanoid-Aligned Experts for Cross-Embodiment Whole-Body Manipulation — overview"></div>
  <div class="research-paper__body">
    <p class="paper-venue">arXiv 2026</p>
    <h3>HEX: Humanoid-Aligned Experts for Cross-Embodiment Whole-Body Manipulation</h3>
    <p class="paper-authors"><strong><u>Shuanghao Bai*</u></strong>, Meng Li*, Xinyuan Lv, Jiawei Wang, Xinhua Wang, Fei Liao, Chengkai Hou, Langzhe Gu, Wanqi Zhou, Kun Wu, Ziluo Ding, Zhiyuan Xu, Lei Sun, Shanghang Zhang, Zhengping Che, Jian Tang, Badong Chen</p>
    <div class="paper-links"><a href="https://arxiv.org/abs/2604.07993">arXiv</a>
      <a href="https://hex-humanoid.github.io/">Project</a>
      <a href="https://github.com/Open-X-Humanoid/HEX">Code</a></div>
  </div>
</article>

<article class="research-paper">
  <div class="research-paper__image"><img loading="lazy" decoding="async" src="{{ "/images/paper/arXiv-2025-survey.png" | relative_url }}" alt="Towards a Unified Understanding of Robot Manipulation: A Comprehensive Survey — overview"></div>
  <div class="research-paper__body">
    <p class="paper-venue">arXiv 2025</p>
    <h3>Towards a Unified Understanding of Robot Manipulation: A Comprehensive Survey</h3>
    <p class="paper-authors"><strong><u>Shuanghao Bai</u></strong>, Wenxuan Song, Jiayi Chen, Yuheng Ji, Zhide Zhong, Jin Yang, Han Zhao, Wanqi Zhou, Wei Zhao, Zhe Li, Pengxiang Ding, Cheng Chi, Haoang Li, Chang Xu, Xiaolong Zheng, Donglin Wang, Shanghang Zhang, Badong Chen</p>
    <div class="paper-links"><a href="https://arxiv.org/abs/2510.10903">arXiv</a>
      <a href="https://github.com/BaiShuanghao/Awesome-Robotics-Manipulation">GitHub</a></div>
  </div>
</article>

<article class="research-paper">
  <div class="research-paper__image"><img loading="lazy" decoding="async" src="{{ "/images/paper/arxiv-2025-bcib.gif" | relative_url }}" alt="Rethinking Latent Redundancy in Behavior Cloning: An Information Bottleneck Approach for Robot Manipulation — overview"></div>
  <div class="research-paper__body">
    <p class="paper-venue">ICML 2025</p>
    <h3>Rethinking Latent Redundancy in Behavior Cloning: An Information Bottleneck Approach for Robot Manipulation</h3>
    <p class="paper-authors"><strong><u>Shuanghao Bai</u></strong>, Wanqi Zhou, Pengxiang Ding, Wei Zhao, Donglin Wang, Badong Chen</p>
    <div class="paper-links"><a href="https://proceedings.mlr.press/v267/bai25e.html">Paper</a>
      <a href="https://arxiv.org/abs/2502.02853">arXiv</a>
      <a href="https://baishuanghao.github.io/BC-IB.github.io/">Project</a>
      <a href="https://github.com/BaiShuanghao/BC-IB">Code</a></div>
  </div>
</article>

<article class="research-paper">
  <div class="research-paper__image"><img loading="lazy" decoding="async" src="{{ "/images/paper/eccv-2024-spg.jpg" | relative_url }}" alt="Soft Prompt Generation for Domain Generalization — overview"></div>
  <div class="research-paper__body">
    <p class="paper-venue">ECCV 2024</p>
    <h3>Soft Prompt Generation for Domain Generalization</h3>
    <p class="paper-authors"><strong><u>Shuanghao Bai*</u></strong>, Yuedi Zhang*, Wanqi Zhou, Yicong He, Zhirong Luan, Badong Chen</p>
    <div class="paper-links"><a href="https://link.springer.com/chapter/10.1007/978-3-031-72646-0_25">Paper</a>
      <a href="https://arxiv.org/abs/2404.19286">arXiv</a>
      <a href="https://github.com/renytek13/Soft-Prompt-Generation">Code</a>
      <a href="https://zhuanlan.zhihu.com/p/719329220">Chinese Intro</a></div>
  </div>
</article>

<article class="research-paper">
  <div class="research-paper__image"><img loading="lazy" decoding="async" src="{{ "/images/paper/aaai-2024-pda.jpg" | relative_url }}" alt="Prompt-based Distribution Alignment for Unsupervised Domain Adaptation — overview"></div>
  <div class="research-paper__body">
    <p class="paper-venue">AAAI 2024</p>
    <h3>Prompt-based Distribution Alignment for Unsupervised Domain Adaptation</h3>
    <p class="paper-authors"><strong><u>Shuanghao Bai</u></strong>, Min Zhang, Wanqi Zhou, Siteng Huang, Zhirong Luan, Donglin Wang, Badong Chen</p>
    <div class="paper-links"><a href="https://ojs.aaai.org/index.php/AAAI/article/view/27830">Paper</a>
      <a href="https://arxiv.org/abs/2312.09553">arXiv</a>
      <a href="https://github.com/BaiShuanghao/Prompt-based-Distribution-Alignment">Code</a></div>
  </div>
</article>


<details class="all-publications">
  <summary>More publications &amp; preprints</summary>

<div class="publication-list" markdown="1">

### Published

<span class="publication-venue">TGRS 2026</span>
Yazhou Ma, Lei Xing, <strong><u>Shuanghao Bai</u></strong>, Jun Zhou, Badong Chen.  &quot;**GIRVFM: Taming Vision Foundation Models for Improved Generalization in Infrared Small Target Detection**&quot;.  [[Paper](https://ieeexplore.ieee.org/abstract/document/11674245/)]

<span class="publication-venue">T-RO 2026</span>
<strong><u>Shuanghao Bai</u></strong>, Wenxuan Song, Jiayi Chen, Yuheng Ji, Zhide Zhong, Jin Yang, Han Zhao, Wanqi Zhou, Zhe Li, Pengxiang Ding, Cheng Chi, Chang Xu, Xiaolong Zheng, Donglin Wang, Haoang Li, Shanghang Zhang, Badong Chen.  &quot;**Embodied Robot Manipulation in the Era of Foundation Models: Planning and Learning Perspectives**&quot;.  [[arXiv](https://arxiv.org/abs/2512.22983)] [[GitHub](https://github.com/BaiShuanghao/Awesome-Robotics-Manipulation)]

<span class="publication-venue">ECCV 2026</span>
Zhe Li, Cheng Chi, Boan Zhu, Yangyang Wei, <strong><u>Shuanghao Bai<sup>*</sup></u></strong>, Yuheng Ji, Yibo Peng, Tao Huang, Pengwei Wang, Zhongyuan Wang, S.-H. Gary Chan, Chang Xu, Shanghang Zhang.  &quot;**RoboMirror: Understand Before You Imitate for Video to Humanoid Locomotion**&quot;.  [[arXiv](https://arxiv.org/abs/2512.23649)] [[Project](https://gentlefress.github.io/RoboMirror-proj/)]

<span class="publication-venue">IROS 2026</span>
Yuedi Zhang<sup>*</sup>, <strong><u>Shuanghao Bai<sup>*</sup></u></strong>, Wanqi Zhou, Haoran Zhang, Qi Zhang, Zhirong Luan, Badong Chen.  &quot;**Assistance Without Interruption: A Benchmark and LLM-based Framework for Non-Intrusive Human-Robot Assistance**&quot;.  [[arXiv](https://arxiv.org/abs/2605.01368)] [[GitHub](https://github.com/Cognition2Action-Lab/NIABench)] [[Project](https://renytek13.github.io/assistance-without-interruption/)]

<span class="publication-venue">IROS 2026</span>
Haoran Zhang<sup>*</sup>, <strong><u>Shuanghao Bai<sup>*</sup></u></strong>, Wanqi Zhou, Yuedi Zhang, Qi Zhang, Pengxiang Ding, Cheng Chi, Donglin Wang, Badong Chen.  &quot;**VCoT-Grasp: Grasp Foundation Models with Visual Chain-of-Thought Reasoning for Language-driven Grasp Generation**&quot;.  [[arXiv](https://arxiv.org/abs/2510.05827)] [[GitHub](https://github.com/zhanghr2001/VCoT-Grasp)] [[Project](https://zhanghr2001.github.io/VCoT-Grasp.github.io/)]

<span class="publication-venue">ICML 2026</span>
<strong><u>Shuanghao Bai<sup>*</sup></u></strong>, Jing Lyu<sup>*</sup>, Wanqi Zhou, Zhe Li, Dakai Wang, Lei Xing, Xiaoguang Zhao, Pengwei Wang, Zhongyuan Wang, Cheng Chi, Badong Chen, Shanghang Zhang.  &quot;**Latent Reasoning VLA: Latent Thinking and Prediction for Vision-Language-Action Models**&quot;.  [[arXiv](https://arxiv.org/abs/2602.01166)] [[GitHub](https://github.com/LoveJu1y/LaRA-VLA)] [[Project](https://loveju1y.github.io/Latent-Reasoning-VLA/)]

<span class="publication-venue">ICME 2026</span>
Yuedi Zhang, <strong><u>Shuanghao Bai</u></strong>, Wanqi Zhou, Zhirong Luan, Badong Chen.  &quot;**Dual-Path Stable Soft Prompt Generation for Domain Generalization**&quot;.  [[arXiv](https://arxiv.org/abs/2505.18770)] [[GitHub](https://github.com/renytek13/Dual-Path-Stable-Soft-Prompt-Generation)]

<span class="publication-venue">CoRL 2025</span>
Yiguo Fan<sup>*</sup>, Pengxiang Ding<sup>*</sup>, <strong><u>Shuanghao Bai<sup>*</sup></u></strong>, Xinyang Tong<sup>*</sup>, Yuyang Zhu, Hongchao Lu, Fengqi Dai, Wei Zhao, Yang Liu, Siteng Huang, Zhaoxin Fan, Badong Chen, Donglin Wang.  &quot;**Long-VLA: Unleashing Long-Horizon Capability of Vision Language Action Model for Robot Manipulation**&quot;.  [[Paper](https://proceedings.mlr.press/v305/fan25a.html)] [[arXiv](https://arxiv.org/abs/2508.19958)] [[Project](https://long-vla.github.io/)]

<span class="publication-venue">NN 2025</span>
Wanqi Zhou, <strong><u>Shuanghao Bai</u></strong>, Qibin Zhao, Badong Chen.  &quot;**An Information-Theoretic Approach for Heterogeneous Differentiable Causal Discovery**&quot;.  [[Paper](https://www.sciencedirect.com/science/article/pii/S0893608025002965)] [[GitHub](https://github.com/ElleZWQ/MHCD)]

<span class="publication-venue">ICLR 2025</span>
Wei Zhao, Pengxiang Ding, Zhang Min, Zhefei Gong, <strong><u>Shuanghao Bai</u></strong>, Han Zhao, Donglin Wang.  &quot;**VLAS: Vision-Language-Action Model with Speech Instructions for Customized Robot Manipulation**&quot;.  [[arXiv](https://arxiv.org/abs/2502.13508)] [[GitHub](https://github.com/whichwhichgone/VLAS)]

<span class="publication-venue">ICASSP 2025</span>
Haoran Zhang<sup>*</sup>, <strong><u>Shuanghao Bai<sup>*</sup></u></strong>, Wanqi Zhou, Jingwen Fu, Badong Chen.  &quot;**PromptTA: Prompt-driven Text Adapter for Source-free Domain Generalization**&quot;.  [[Paper](https://ieeexplore.ieee.org/abstract/document/10888057)] [[arXiv](https://arxiv.org/abs/2409.14163)] [[GitHub](https://github.com/zhanghr2001/PromptTA)]

<span class="publication-venue">ICML 2024</span>
Wanqi Zhou, <strong><u>Shuanghao Bai</u></strong>, Shujian Yu, Qibin Zhao, Badong Chen.  &quot;**Jacobian Regularizer-based Neural Granger Causality**&quot;.  [[Paper](https://proceedings.mlr.press/v235/zhou24a.html)] [[arXiv](https://arxiv.org/abs/2405.08779)] [[GitHub](https://github.com/ElleZWQ/JRNGC)]

<span class="publication-venue">ICASSP 2024</span>
<strong><u>Shuanghao Bai</u></strong>, Wanqi Zhou, Zhirong Luan, Donglin Wang, Badong Chen.  &quot;**Improving Cross-domain Few-shot Classification with Multilayer Perceptron**&quot;.  [[Paper](https://ieeexplore.ieee.org/abstract/document/10447065/)] [[arXiv](https://arxiv.org/abs/2312.09589)] [[GitHub](https://github.com/BaiShuanghao/CDFSC-MLP)]


### Preprints & Under Submission

<span class="publication-venue">arXiv 2605.13382</span>
Ruiheng Wang<sup>*</sup>, <strong><u>Shuanghao Bai<sup>*</sup></u></strong>, Haoran Zhang, Badong Chen, Xiangyu Xu.  &quot;**BlockVLA: Accelerating Autoregressive VLA via Block Diffusion Finetuning**&quot;.  [[arXiv](https://arxiv.org/abs/2605.13382)] [[Project](https://ruiheng123.github.io/blockvla.github.io/)]

<span class="publication-venue">arXiv 2602.04228</span>
<strong><u>Shuanghao Bai<sup>*</sup></u></strong>, Dakai Wang<sup>*</sup>, Cheng Chi<sup>*</sup>, Wanqi Zhou, Jing Lyu, Xiaoguang Zhao, Pengwei Wang, Zhongyuan Wang, Lei Xing, Shanghang Zhang, Badong Chen.  &quot;**Reshaping Action Error Distributions for Reliable Vision-Language-Action Models**&quot;.  [[arXiv](https://arxiv.org/abs/2602.04228)] [[GitHub](https://github.com/Cognition2ActionLab/VLA-TMEE)] [[Project](https://cognition2actionlab.github.io/VLA-TMEE.github.io/)]

<span class="publication-venue">arXiv 2505.03912</span>
Can Cui, Pengxiang Ding, Wenxuan Song, <strong><u>Shuanghao Bai</u></strong>, Xinyang Tong, Zirui Ge, Runze Suo, Wanqi Zhou, Yang Liu, Bofang Jia, Han Zhao, Siteng Huang, Donglin Wang.  &quot;**Openhelix: A Short Survey, Empirical Analysis, and Open-source Dual-system VLA Model for Robotic Manipulation**&quot;.  [[arXiv](https://arxiv.org/abs/2505.03912)] [[GitHub](https://github.com/OpenHelix-robot/OpenHelix)] [[Project](https://openhelix-robot.github.io/)]

<span class="publication-venue">arXiv 2404.19287</span>
Wanqi Zhou<sup>*</sup>, <strong><u>Shuanghao Bai<sup>*</sup></u></strong>, Danilo Mandic, Qibin Zhao, Badong Chen.  &quot;**Revisiting the Adversarial Robustness of Vision Language Models: a Multimodal Perspective**&quot;.  [[arXiv](https://arxiv.org/abs/2404.19287)] [[GitHub](https://github.com/ElleZWQ/MMCoA)]

</div>
</details>

<div class="experience-list" markdown="1">

<h2 id="-research-experience" class="section-heading"><span class="section-number" aria-hidden="true">03</span><span>Research Experience</span></h2>

* [Beijing Innovation Center of Humanoid Robotics](https://www.x-humanoid.com/): Dec. 2025 – Present
  * Research Intern
  * Research Direction: VLA models for humanoid robots.
  * Advisor: [Meng Li](https://scholar.google.com/citations?user=xnAb3p4AAAAJ&hl=zh-CN&oi=sra) and [Zhengping Che](https://chezhengping.xyz/)

* [Beijing Academy of Artificial Intelligence (BAAI)](https://www.baai.ac.cn/): Aug. 2025 - Dec. 2025
  * Research Intern
  * Research Direction: VLA models for single-arm and dual-arm robots.
  * Advisor: [Cheng Chi](https://chicheng123.github.io/), [Pengwei Wang](https://scholar.google.com/citations?user=2xR6P5AAAAAJ&hl=zh-CN&oi=ao) and [Shanghang Zhang](https://pku-hmi-lab.github.io/HMI-Web/leader.html)

* Westlake University - [MiLab](https://milab.westlake.edu.cn/index.html): Sept. 2024 – Mar. 2025
  * Visiting Student
  * Research Direction: Robotic Manipulation.
  * Advisor: [Donglin Wang](https://scholar.google.com/citations?user=-fo6wdwAAAAJ&hl=zh-CN)



</div>

<h2 id="-honors-and-awards" class="section-heading"><span class="section-number" aria-hidden="true">04</span><span>Honors &amp; Awards</span></h2>

<ul class="awards-list">
  <li><time datetime="2025">2025</time><span>Outstanding Graduate Student of Xi’an Jiaotong University</span></li>
  <li><time datetime="2024">2024</time><span>National Scholarship</span></li>
  <li><time datetime="2022">2022</time><span>Outstanding Undergraduate Thesis of College of Automation, Chongqing University</span></li>
  <li><time datetime="2019">2019</time><span>National Scholarship</span></li>
  <li><time datetime="2019">2019</time><span>Outstanding Student of Chongqing University</span></li>
</ul>

</div>
