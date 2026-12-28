---
layout: home-v2
permalink: /
title: "Jialin (Jaylen) Tang"
redirect_from:
  - /v2/
  - /about/
  - /about.html
---

{% include v2-header.html %}

<main class="v2-main v2-home">
  <section id="about" class="v2-section v2-about" aria-labelledby="v2-name">
    <div class="v2-about__heading">
      <h1 id="v2-name">Jialin <em>(Jaylen)</em> Tang</h1>
      <p class="v2-subtitle">Ph.D. Student at UC Irvine</p>
    </div>
    <figure class="v2-about__media">
      <img class="v2-profile-photo" src="/images/profile-photo-2026.jpg?v={{ site.asset_version }}" width="460" height="460" alt="Jialin Tang">
    </figure>
    <div class="v2-about__copy">
      <p>My research in <strong>computer vision</strong> and <strong>multimodal AI</strong> spans hyperspectral image classification, video understanding, and virtual staining. I am particularly interested in <strong>vision-language models</strong> and <strong>diffusion models</strong>.</p>
      <p>I am pursuing a Ph.D. in Computational Science at the University of California, Irvine, advised by <a href="https://ecsicl.github.io/team/">Prof. Yu Bai</a> and co-advised by <a href="https://aicps.eng.uci.edu/people-2/">Prof. Mohammad Abdullah Al Faruque</a> and <a href="https://smile.sdsu.edu/biography.html">Prof. Junfei Xie</a>. I received my M.S. in Computer Science from California State University, Fullerton in 2026.</p>
      <nav class="v2-profile-links" aria-label="Profile links">
        <span class="v2-email">
          <button type="button" data-v2-email aria-label="Reveal email address" title="Reveal email address"><i class="fas fa-envelope" aria-hidden="true"></i>Email</button>
          <span id="v2-email" aria-live="polite"></span>
        </span>
        <a href="https://scholar.google.com/citations?user=tOytfmwAAAAJ&amp;hl=en"><i class="ai ai-google-scholar" aria-hidden="true"></i><span>Google Scholar</span></a>
        <a href="{{ site.author.orcid | escape }}"><i class="ai ai-orcid" aria-hidden="true"></i><span>ORCID</span></a>
        <span class="v2-profile-resources">
          <a href="https://github.com/jaylentang"><i class="fab fa-github" aria-hidden="true"></i><span>GitHub</span></a>
          <a href="https://www.linkedin.com/in/jtang0516/"><i class="fab fa-linkedin" aria-hidden="true"></i><span>LinkedIn</span></a>
          <a href="/cv/"><i class="fas fa-file-alt" aria-hidden="true"></i><span>CV</span></a>
        </span>
      </nav>
    </div>
    <button class="v2-motion" type="button" hidden aria-label="Pause animation" title="Pause animation">
      <i class="fas fa-pause" aria-hidden="true"></i>
    </button>
  </section>

  <section id="research" class="v2-section v2-publications" aria-labelledby="v2-publications-title">
    <div class="v2-section-heading">
      <h2 id="v2-publications-title">Selected Publications</h2>
      <a href="/publications/" aria-label="View all publications">View all <i class="fas fa-arrow-right" aria-hidden="true"></i></a>
    </div>

    <div>
      {% assign selected_publications = site.publications | where: "selected", true | sort: "sort_order" %}
      {% for publication in selected_publications %}
        {% include selected-publication.html publication=publication %}
      {% endfor %}
    </div>
  </section>

  <section id="preprints" class="v2-section v2-publications" aria-labelledby="v2-preprints-title">
    <div class="v2-section-heading">
      <h2 id="v2-preprints-title">Preprints</h2>
    </div>
    <div>
      {% for preprint in site.data.preprints %}
        {% include v2-publication-row.html publication=preprint heading_level="h3" %}
      {% endfor %}
    </div>
  </section>

  <section class="v2-section v2-news" id="news" aria-labelledby="v2-news-title">
    <div class="v2-section-heading">
      <h2 id="v2-news-title">News</h2>
    </div>
    <div>
      {% include v2-news-list.html news=site.data.news %}
    </div>
  </section>

  <section class="v2-section v2-services" id="v2-services" aria-labelledby="v2-services-title">
    <div class="v2-section-heading">
      <h2 id="v2-services-title">Services</h2>
    </div>
    <ul>
      <li>Reviewer for the <a href="https://neurips.cc/Conferences/2026/ProgramCommittee#main-reviewer:~:text=Jialin%20Tang">Conference on Neural Information Processing Systems (NeurIPS) 2026</a>.</li>
      <li>Reviewer for <a href="https://www.grss-ieee.org/publications/transactions-on-geoscience-remote-sensing/"><em>IEEE Transactions on Geoscience and Remote Sensing</em> (TGRS)</a>.</li>
      <li>Reviewer for <a href="https://www.comsoc.org/publications/magazines/ieee-internet-things-magazine"><em>IEEE Internet of Things Magazine</em> (IoTM)</a>.</li>
      <li>Reviewer for <a href="https://www.tandfonline.com/journals/tjde20"><em>International Journal of Digital Earth</em> (IJDE)</a>.</li>
      <li>Reviewer for <a href="https://www.techscience.com/cmes/"><em>Computer Modeling in Engineering &amp; Sciences</em> (CMES)</a>.</li>
      <li>Reviewer for the <a href="https://www.ihpc.se.ritsumei.ac.jp/iiki/iiki2024/">International Conference on Identification, Information, and Knowledge in the Internet of Things (IIKI 2024)</a>.</li>
    </ul>
  </section>

  {% include v2-social.html %}
</main>

{% include v2-footer.html %}
{% include v2-publication-modal.html %}
