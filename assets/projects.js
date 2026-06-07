// Render projects from projects.json
// To add a project: append an object to projects.json. No code changes needed.

(async function () {
  const escape = (s) => String(s).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));

  const tagsHtml = (tags) =>
    (tags || []).map(t => `<span class="tag">${escape(t)}</span>`).join("");

  const featuredHtml = (p) => `
    <article class="featured">
      <div class="featured-meta">
        <div class="label">Featured project · ${escape(p.year)}</div>
        <h3>${escape(p.title)}</h3>
        <p class="tagline">${escape(p.tagline)}</p>
        ${p.headline_stat ? `
          <div class="stat-row">
            <div class="stat">
              <span class="value">${escape(p.headline_stat.value)}</span>
              <span class="label">${escape(p.headline_stat.label)}</span>
            </div>
          </div>
        ` : ""}
        <p class="summary">${escape(p.summary)}</p>
        <div class="tags">${tagsHtml(p.tags)}</div>
      </div>
      <div class="featured-actions">
        ${p.live_url ? `<a class="btn primary" href="${escape(p.live_url)}" target="_blank" rel="noopener">Open live map <span class="arrow">→</span></a>` : ""}
        ${p.repo_url ? `<a class="btn" href="${escape(p.repo_url)}" target="_blank" rel="noopener">View source <span class="arrow">→</span></a>` : ""}
      </div>
      ${p.embed_url ? `
        <div class="embed-wrap">
          <iframe src="${escape(p.embed_url)}" loading="lazy" title="${escape(p.title)} — live embed"></iframe>
          <div class="embed-caption">Live interactive map · hover or click tracts for details · pan / zoom enabled</div>
        </div>
      ` : ""}
    </article>
  `;

  const cardHtml = (p) => `
    <a class="project-card" href="${escape(p.live_url || p.repo_url || '#')}" target="_blank" rel="noopener">
      <div class="thumb" style="background-image:url('${escape(p.thumb || '')}')"></div>
      <div class="body">
        <div class="year">${escape(p.year)}</div>
        <h3>${escape(p.title)}</h3>
        <p>${escape(p.tagline)}</p>
        <div class="tags">${tagsHtml((p.tags || []).slice(0, 4))}</div>
      </div>
    </a>
  `;

  const emptySlotHtml = () => `
    <div class="empty-slot">
      <span class="icon">+</span>
      More projects coming soon
    </div>
  `;

  try {
    const res = await fetch("assets/projects.json", { cache: "no-cache" });
    const projects = await res.json();

    const featured = projects.find(p => p.featured) || projects[0];
    const others = projects.filter(p => p !== featured);

    document.getElementById("featured-mount").innerHTML = featuredHtml(featured);

    let gridHtml = others.map(cardHtml).join("");
    // Pad with at least 2 empty slots so the grid never looks bare
    const pad = Math.max(0, 2 - others.length);
    gridHtml += Array(pad).fill(0).map(emptySlotHtml).join("");

    document.getElementById("project-grid").innerHTML = gridHtml;
    document.getElementById("project-count").textContent =
      `${projects.length} ${projects.length === 1 ? "project" : "projects"}`;
  } catch (err) {
    console.error("Failed to load projects:", err);
    document.getElementById("featured-mount").innerHTML =
      '<p style="color:var(--ink-faint);font-family:var(--mono);font-size:13px;">Could not load projects.</p>';
  }
})();
