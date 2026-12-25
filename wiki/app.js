/* Standalone Interactive Video Production Wiki — App Logic
   Uses classic globals (no ES modules, no local fetch) for file:/// compatibility. */

(function () {
  var state = {
    theme: localStorage.getItem("wiki_theme") || "dark",
    preset: "short_9x16",
    activeSection: "overview",
    agentFilter: "all",
    agentSearch: "",
    leoGapFilter: "all",
    modalZoom: 1,
    modalDiagramId: null,
    mermaidReady: false
  };

  function toast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove("show"); }, 1800);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        toast("Copied " + (label || "to clipboard"));
      }).catch(function () { fallbackCopy(text, label); });
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); toast("Copied " + (label || "to clipboard")); }
    catch (e) { toast("Copy failed — select manually"); }
    document.body.removeChild(ta);
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("wiki_theme", theme);
    var btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
    renderAllDiagrams();
  }

  function initMermaid() {
    if (typeof window.mermaid === "undefined") {
      state.mermaidReady = false;
      renderAllDiagrams();
      return;
    }
    state.mermaidReady = true;
    var isDark = state.theme === "dark";
    window.mermaid.initialize({
      startOnLoad: false,
      securityLevel: "loose",
      theme: isDark ? "dark" : "default",
      flowchart: { htmlLabels: false, curve: "basis", useMaxWidth: true },
      sequence: { useMaxWidth: true, showSequenceNumbers: true },
      themeVariables: isDark
        ? {
            background: "#152038",
            primaryColor: "#1e3a5f",
            primaryBorderColor: "#38bdf8",
            primaryTextColor: "#e6edf7",
            lineColor: "#7dd3fc",
            secondaryColor: "#2e2452",
            tertiaryColor: "#122923",
            fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
          }
        : {
            background: "#ffffff",
            primaryColor: "#e0f2fe",
            primaryBorderColor: "#0284c7",
            primaryTextColor: "#0f172a",
            lineColor: "#0284c7",
            secondaryColor: "#ede9fe",
            tertiaryColor: "#d1fae5",
            fontFamily: "Inter, Segoe UI, system-ui, sans-serif"
          }
    });
  }

  function getThemedDiagramCode(diagramId) {
    var def = window.WORKFLOW_DIAGRAMS[diagramId];
    if (!def) return "";
    var isDark = state.theme === "dark";
    if (diagramId === "umlArchitecture") {
      var archStyles = isDark
        ? [
            "style EXCLUDED fill:#3b1219,stroke:#ef4444,stroke-width:2px,color:#fecaca",
            "style LOCAL_VID fill:#7f1d1d,stroke:#f87171,stroke-width:2px,color:#ffffff",
            "style T1 fill:#0f172a,stroke:#38bdf8,stroke-width:1.5px,color:#e2e8f0",
            "style T2 fill:#111827,stroke:#a78bfa,stroke-width:1.5px,color:#e2e8f0",
            "style T3 fill:#0f1f18,stroke:#34d399,stroke-width:1.5px,color:#e2e8f0"
          ]
        : [
            "style EXCLUDED fill:#fee2e2,stroke:#dc2626,stroke-width:2px,color:#7f1d1d",
            "style LOCAL_VID fill:#dc2626,stroke:#991b1b,stroke-width:2px,color:#ffffff",
            "style T1 fill:#e0f2fe,stroke:#0284c7,stroke-width:1.5px,color:#0f172a",
            "style T2 fill:#ede9fe,stroke:#7c3aed,stroke-width:1.5px,color:#0f172a",
            "style T3 fill:#d1fae5,stroke:#059669,stroke-width:1.5px,color:#0f172a"
          ];
      return def.code + "\n\n    " + archStyles.join("\n    ");
    }
    if (diagramId === "umlLeoWorldMap") {
      var leoStyles = isDark
        ? [
            "style NORTH fill:#102a27,stroke:#34d399,stroke-width:1.5px,color:#d1fae5",
            "style ROAD fill:#1f2937,stroke:#fbbf24,stroke-width:1.5px,color:#fef3c7",
            "style SIDEWALK fill:#172554,stroke:#38bdf8,stroke-width:1.5px,color:#e0f2fe",
            "style CAMERA fill:#2e1065,stroke:#a78bfa,stroke-width:1.5px,color:#ede9fe"
          ]
        : [
            "style NORTH fill:#d1fae5,stroke:#059669,stroke-width:1.5px,color:#064e3b",
            "style ROAD fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f",
            "style SIDEWALK fill:#e0f2fe,stroke:#0284c7,stroke-width:1.5px,color:#0c4a6e",
            "style CAMERA fill:#ede9fe,stroke:#7c3aed,stroke-width:1.5px,color:#4c1d95"
          ];
      return def.code + "\n\n    " + leoStyles.join("\n    ");
    }
    return def.code;
  }

  function renderDiagramInto(container, diagramId, uniqueSuffix) {
    var def = window.WORKFLOW_DIAGRAMS[diagramId];
    if (!def || !container) return Promise.resolve();
    var themedCode = getThemedDiagramCode(diagramId);
    if (!state.mermaidReady || typeof window.mermaid === "undefined") {
      container.innerHTML =
        '<div class="mermaid-fallback">' +
        "<strong>Mermaid CDN unavailable (offline mode).</strong> Raw diagram source shown below:" +
        "<pre style='margin-top:8px;'>" + escapeHtml(themedCode) + "</pre></div>";
      return Promise.resolve();
    }
    var renderId = "m_" + diagramId + "_" + uniqueSuffix + "_" + Date.now();
    return window.mermaid.render(renderId, themedCode).then(function (res) {
      container.innerHTML = res.svg;
    }).catch(function (err) {
      container.innerHTML =
        '<div class="mermaid-fallback"><strong>Mermaid render error:</strong> ' +
        escapeHtml(String(err && err.message ? err.message : err)) +
        "<pre style='margin-top:8px;'>" + escapeHtml(themedCode) + "</pre></div>";
    });
  }

  function renderAllDiagrams() {
    initMermaid();
    var ids = Object.keys(window.WORKFLOW_DIAGRAMS);
    var chain = Promise.resolve();
    ids.forEach(function (id) {
      chain = chain.then(function () {
        var el = document.getElementById("stage-" + id);
        return renderDiagramInto(el, id, "inline");
      });
    });
    if (state.modalDiagramId && document.getElementById("diagramModal").classList.contains("open")) {
      chain = chain.then(function () {
        return renderDiagramInto(document.getElementById("modalCanvas"), state.modalDiagramId, "modal");
      });
    }
    return chain;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function switchSection(sectionId) {
    state.activeSection = sectionId;
    document.querySelectorAll(".section").forEach(function (s) {
      s.classList.toggle("active", s.id === "sec-" + sectionId);
    });
    document.querySelectorAll(".nav-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-section") === sectionId);
    });
    var activeBtn = document.querySelector('.nav-btn[data-section="' + sectionId + '"]');
    var topTitle = document.getElementById("topbarTitle");
    if (activeBtn && topTitle) topTitle.textContent = activeBtn.textContent.trim();
    document.getElementById("sidebar").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function applyPreset(presetKey) {
    state.preset = presetKey;
    var p = window.FORMAT_PRESETS[presetKey];
    if (!p) return;
    document.querySelectorAll(".seg-btn[data-preset]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-preset") === presetKey);
    });
    setText("statAspect", p.aspect);
    setText("statResolution", p.resolution);
    setText("statDuration", p.duration);
    setText("statCaptions", p.captions);
    setText("presetBadge", p.label);
    setText("ffmpegPresetCode", p.ffmpegCmd);
    setText("configPresetCode", p.configSnippet);
    setText("presetSafeNote", p.safeMargin + " • Batching: " + p.batching);
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function renderAgents() {
    var grid = document.getElementById("agentGrid");
    if (!grid) return;
    var q = state.agentSearch.trim().toLowerCase();
    var filtered = window.WORKFLOW_AGENTS.filter(function (a) {
      var tierOk = state.agentFilter === "all" || a.tier === state.agentFilter;
      var text = (a.id + " " + a.name + " " + a.inputs + " " + a.outputs + " " + a.tools.join(" ") + " " + a.rules.join(" ")).toLowerCase();
      var qOk = !q || text.indexOf(q) !== -1;
      return tierOk && qOk;
    });
    if (!filtered.length) {
      grid.innerHTML = '<div class="card"><p style="margin:0;color:var(--text-muted);">No agents match the current filter.</p></div>';
      return;
    }
    grid.innerHTML = filtered.map(function (a) {
      var badgeCls = a.tier === "internal" ? "badge-internal" : (a.tier === "gemini" ? "badge-gemini" : "badge-ffmpeg");
      return (
        '<article class="agent-card">' +
          '<div class="agent-top">' +
            '<div>' +
              '<div class="agent-id">AGENT ' + escapeHtml(a.id) + '</div>' +
              '<h3 class="agent-name">' + escapeHtml(a.name) + '</h3>' +
            '</div>' +
            '<span class="badge ' + badgeCls + '">' + escapeHtml(a.tierLabel) + '</span>' +
          '</div>' +
          '<div class="agent-meta"><strong>Trigger:</strong> ' + escapeHtml(a.trigger) + '</div>' +
          '<div class="agent-meta"><strong>Inputs:</strong> ' + escapeHtml(a.inputs) + '</div>' +
          '<div class="agent-meta"><strong>Outputs:</strong> ' + escapeHtml(a.outputs) + '</div>' +
          '<div class="agent-tools">' +
            a.tools.map(function (t) { return '<span class="tool-pill">' + escapeHtml(t) + '</span>'; }).join("") +
          '</div>' +
          '<ul class="agent-rules">' +
            a.rules.map(function (r) { return "<li>" + escapeHtml(r) + "</li>"; }).join("") +
          '</ul>' +
          '<div class="agent-footer">' +
            '<span class="mono">' + escapeHtml(a.file) + '</span>' +
            '<span>' + escapeHtml(a.failureMode) + '</span>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function renderLeoGaps() {
    var grid = document.getElementById("leoGapGrid");
    if (!grid || !window.LEO_SERIES_DATA) return;
    var list = window.LEO_SERIES_DATA.gaps.filter(function (g) {
      if (state.leoGapFilter === "all") return true;
      if (state.leoGapFilter === "open") return g.status === "blocking" || g.status === "pending_audio";
      return g.status === state.leoGapFilter;
    });
    grid.innerHTML = list.map(function (g) {
      var badgeCls = g.status === "blocking" ? "badge-danger" : (g.status === "pending_audio" ? "badge-warn" : "badge-ffmpeg");
      return (
        '<article class="gap-card status-' + escapeHtml(g.status) + '">' +
          '<div class="gap-head">' +
            '<span class="gap-id">' + escapeHtml(g.id) + " • " + escapeHtml(g.category) + "</span>" +
            '<span class="badge ' + badgeCls + '">' + escapeHtml(g.statusLabel) + "</span>" +
          "</div>" +
          '<h3 class="gap-title">' + escapeHtml(g.title) + "</h3>" +
          '<p class="gap-detail">' + escapeHtml(g.detail) + "</p>" +
          '<p class="gap-res"><strong>Resolution:</strong> ' + escapeHtml(g.resolution) + "</p>" +
        "</article>"
      );
    }).join("");
  }

  function renderLeoHub() {
    if (!window.LEO_SERIES_DATA) return;
    var d = window.LEO_SERIES_DATA;
    renderLeoGaps();

    var lb = document.getElementById("leoLightingBanner");
    if (lb) {
      lb.innerHTML =
        "<strong>Lighting Preset — <code>" + escapeHtml(d.lighting.id) + "</code>:</strong> " +
        escapeHtml(d.lighting.time) + " • Key light: " + escapeHtml(d.lighting.keyLight) +
        " • " + escapeHtml(d.lighting.shadow) + " • " + escapeHtml(d.lighting.temp) +
        " • Sky: " + escapeHtml(d.lighting.sky);
    }

    var scaleChart = document.getElementById("leoScaleChart");
    if (scaleChart) {
      scaleChart.innerHTML = d.assets.map(function (a) {
        var pct = Math.max(3, Math.round((a.scaleNum / 6.0) * 100));
        return (
          '<div class="scale-row">' +
            '<span class="mono" style="font-weight:600;">' + escapeHtml(a.id) + "</span>" +
            '<div class="scale-track"><div class="scale-fill" style="width:' + pct + '%;"></div></div>' +
            '<span class="mono" style="color:var(--text-muted); text-align:right;">' + escapeHtml(a.scale) + "</span>" +
          "</div>"
        );
      }).join("");
    }

    var assetGrid = document.getElementById("leoAssetGrid");
    if (assetGrid) {
      assetGrid.innerHTML = d.assets.map(function (a) {
        var thumbSrc = a.thumb || ("assets/leo/" + a.id + "_turnaround.png");
        return (
          '<article class="agent-card">' +
            '<div class="agent-top">' +
              '<div>' +
                '<div class="agent-id">' + escapeHtml(a.id) + " • " + escapeHtml(a.type) + "</div>" +
                '<h3 class="agent-name">' + escapeHtml(a.name) + "</h3>" +
              "</div>" +
              '<span class="badge badge-internal">' + escapeHtml(a.scale) + "</span>" +
            "</div>" +
            '<div class="turnaround-thumb-wrap" data-zoom-img="' + escapeHtml(thumbSrc) + '" data-zoom-title="' + escapeHtml(a.id + " — " + a.name + " Turnaround Sheet") + '">' +
              '<img src="' + escapeHtml(thumbSrc) + '" alt="' + escapeHtml(a.name) + ' 4-view turnaround sheet" loading="lazy" />' +
              '<span class="turnaround-zoom-tag">Click to Zoom</span>' +
            "</div>" +
            '<div class="swatch-row">' +
              a.colors.map(function (c) {
                return '<span class="swatch-pill"><span class="swatch-dot" style="background:' + escapeHtml(c.hex) + ';"></span>' + escapeHtml(c.name) + ' <span class="mono">' + escapeHtml(c.hex) + "</span></span>";
              }).join("") +
            "</div>" +
            '<div class="agent-meta"><strong>Affirmative Prompt:</strong> ' + escapeHtml(a.prompt) + "</div>" +
            '<div class="agent-footer">' +
              '<span class="mono">' + escapeHtml(a.turnaround) + "</span>" +
              '<div style="display:flex; width:100%; justify-content:space-between; align-items:center; margin-top:4px;">' +
                '<span>Count: ' + escapeHtml(a.headcount) + "</span>" +
                '<button class="icon-btn" data-copy-leo-asset="' + escapeHtml(a.id) + '">Copy Prompt</button>' +
              "</div>" +
            "</div>" +
          "</article>"
        );
      }).join("");
    }

    var strip = document.getElementById("leoTimelineStrip");
    var body = document.getElementById("leoTimelineBody");
    var total = 35.2;
    if (strip) {
      strip.innerHTML = d.shots.map(function (s) {
        var widthPct = (s.dur / total) * 100;
        return (
          '<div class="tl-seg tl-' + escapeHtml(s.status) + '" style="width:' + widthPct.toFixed(2) + '%;" title="' + escapeHtml(s.id + " (" + s.dur + "s): " + s.line) + '">' +
            "<span>" + escapeHtml(s.id) + "</span>" +
            '<span class="tl-sub">' + escapeHtml(s.dur.toFixed(1)) + "s</span>" +
          "</div>"
        );
      }).join("");
    }
    if (body) {
      body.innerHTML = d.shots.map(function (s) {
        var badgeCls = s.status === "pending" ? "badge-warn" : (s.status === "locked_srt" ? "badge-ffmpeg" : "badge-internal");
        return (
          "<tr>" +
            '<td class="mono" style="font-weight:700;">' + escapeHtml(s.id) + "</td>" +
            '<td class="mono" style="font-size:12px;">' + escapeHtml(s.timecode) + "</td>" +
            '<td class="mono">' + escapeHtml(s.dur.toFixed(1)) + "s</td>" +
            '<td><span class="badge ' + badgeCls + '">' + escapeHtml(s.statusLabel) + "</span></td>" +
            "<td>" + escapeHtml(s.line) + "</td>" +
            '<td style="font-size:12.5px;">' + escapeHtml(s.vector) + "</td>" +
            '<td style="font-size:12.5px; color:var(--text-muted);">' + escapeHtml(s.sfx) + "</td>" +
          "</tr>"
        );
      }).join("");
    }

    var kfGrid = document.getElementById("leoKeyframeGrid");
    if (kfGrid) {
      kfGrid.innerHTML = d.shots.map(function (s) {
        return (
          '<article class="kf-card">' +
            '<div class="agent-top">' +
              '<div>' +
                '<div class="agent-id">' + escapeHtml(s.id) + " • " + escapeHtml(s.timecode) + " (" + escapeHtml(s.dur.toFixed(2)) + 's)</div>' +
                '<h3 class="agent-name" style="font-size:14px;font-weight:600;">' + escapeHtml(s.line) + "</h3>" +
              "</div>" +
              '<span class="badge badge-ffmpeg">GATE A PASS</span>' +
            "</div>" +
            '<div class="kf-pair">' +
              '<div class="kf-frame" data-zoom-img="' + escapeHtml(s.startThumb) + '" data-zoom-title="' + escapeHtml(s.id + " — Start Frame (0.0s)") + '">' +
                '<img src="' + escapeHtml(s.startThumb) + '" alt="' + escapeHtml(s.id) + ' start frame" loading="lazy" />' +
                '<span class="kf-label">START (0.0s)</span>' +
              "</div>" +
              '<div class="kf-frame" data-zoom-img="' + escapeHtml(s.endThumb) + '" data-zoom-title="' + escapeHtml(s.id + " — End Frame") + '">' +
                '<img src="' + escapeHtml(s.endThumb) + '" alt="' + escapeHtml(s.id) + ' end frame" loading="lazy" />' +
                '<span class="kf-label">END</span>' +
              "</div>" +
            "</div>" +
            '<div class="agent-meta"><strong>Motion-Only I2V:</strong> ' + escapeHtml(s.motion) + "</div>" +
            '<div class="agent-footer">' +
              '<div style="display:flex; width:100%; justify-content:space-between; align-items:center; gap:8px;">' +
                '<span style="font-size:11.5px; color:var(--text-muted);">' + escapeHtml(s.vector) + "</span>" +
                '<button class="icon-btn" data-copy-leo-motion="' + escapeHtml(s.id) + '">Copy Motion Prompt</button>' +
              "</div>" +
            "</div>" +
          "</article>"
        );
      }).join("");
    }
  }

  function renderFileTree() {
    var body = document.getElementById("fileTreeBody");
    if (!body) return;
    body.innerHTML = window.WORKFLOW_FILES.map(function (f) {
      return (
        "<tr>" +
          '<td><span class="tree-tag">' + escapeHtml(f.tag) + '</span></td>' +
          '<td class="mono" style="font-size:12.5px;">' + escapeHtml(f.path) + '</td>' +
          '<td>' + escapeHtml(f.role) + '</td>' +
        "</tr>"
      );
    }).join("");
  }

  function openModal(diagramId) {
    var def = window.WORKFLOW_DIAGRAMS[diagramId];
    if (!def) return;
    state.modalDiagramId = diagramId;
    state.modalZoom = 1;
    setText("modalTitle", def.title);
    setText("zoomLevel", "100%");
    var canvas = document.getElementById("modalCanvas");
    canvas.style.transform = "scale(1)";
    document.getElementById("diagramModal").classList.add("open");
    renderDiagramInto(canvas, diagramId, "modal");
  }

  function closeModal() {
    document.getElementById("diagramModal").classList.remove("open");
    state.modalDiagramId = null;
  }

  function setZoom(next) {
    state.modalZoom = Math.max(0.4, Math.min(2.6, Math.round(next * 100) / 100));
    document.getElementById("modalCanvas").style.transform = "scale(" + state.modalZoom + ")";
    setText("zoomLevel", Math.round(state.modalZoom * 100) + "%");
  }

  function populateDiagramSources() {
    Object.keys(window.WORKFLOW_DIAGRAMS).forEach(function (id) {
      var pre = document.getElementById("src-code-" + id);
      if (pre) pre.textContent = window.WORKFLOW_DIAGRAMS[id].code;
    });
  }

  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchSection(btn.getAttribute("data-section"));
      });
    });

    document.querySelectorAll(".seg-btn[data-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyPreset(btn.getAttribute("data-preset"));
      });
    });

    document.getElementById("themeToggle").addEventListener("click", function () {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    document.getElementById("mobileMenuBtn").addEventListener("click", function () {
      document.getElementById("sidebar").classList.toggle("open");
    });

    document.querySelectorAll(".chip[data-filter]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.agentFilter = chip.getAttribute("data-filter");
        document.querySelectorAll(".chip[data-filter]").forEach(function (c) {
          c.classList.toggle("active", c === chip);
        });
        renderAgents();
      });
    });

    document.querySelectorAll(".chip[data-leo-gap-filter]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.leoGapFilter = chip.getAttribute("data-leo-gap-filter");
        document.querySelectorAll(".chip[data-leo-gap-filter]").forEach(function (c) {
          c.classList.toggle("active", c === chip);
        });
        renderLeoGaps();
      });
    });

    document.addEventListener("click", function (e) {
      var zoomImg = e.target.closest("[data-zoom-img]");
      if (zoomImg) {
        state.modalDiagramId = null;
        state.modalZoom = 1;
        setText("modalTitle", zoomImg.getAttribute("data-zoom-title") || "Turnaround Sheet");
        setText("zoomLevel", "100%");
        var canvas = document.getElementById("modalCanvas");
        canvas.style.transform = "scale(1)";
        canvas.innerHTML = '<img src="' + escapeHtml(zoomImg.getAttribute("data-zoom-img")) + '" style="width:100%;max-width:1280px;height:auto;border-radius:10px;border:1px solid var(--border);" />';
        document.getElementById("diagramModal").classList.add("open");
        return;
      }
      var motionBtn = e.target.closest("[data-copy-leo-motion]");
      if (motionBtn && window.LEO_SERIES_DATA) {
        var mid = motionBtn.getAttribute("data-copy-leo-motion");
        var ms = window.LEO_SERIES_DATA.shots.filter(function (s) { return s.id === mid; })[0];
        if (ms) copyText(ms.motion, mid + " motion prompt");
        return;
      }
      var btn = e.target.closest("[data-copy-leo-asset]");
      if (!btn || !window.LEO_SERIES_DATA) return;
      var id = btn.getAttribute("data-copy-leo-asset");
      var found = window.LEO_SERIES_DATA.assets.filter(function (a) { return a.id === id; })[0];
      if (found) copyText(found.prompt, id + " prompt");
    });

    document.getElementById("agentSearch").addEventListener("input", function (e) {
      state.agentSearch = e.target.value;
      renderAgents();
    });

    document.querySelectorAll("[data-zoom-diagram]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openModal(btn.getAttribute("data-zoom-diagram"));
      });
    });

    document.querySelectorAll("[data-toggle-src]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-toggle-src");
        var panel = document.getElementById("src-" + id);
        if (panel) {
          var isOpen = panel.classList.toggle("open");
          btn.textContent = isOpen ? "Hide Mermaid Source" : "View Mermaid Source";
        }
      });
    });

    document.querySelectorAll("[data-copy-diagram]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-copy-diagram");
        copyText(window.WORKFLOW_DIAGRAMS[id].code, "Mermaid source");
      });
    });

    document.querySelectorAll("[data-copy-el]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var el = document.getElementById(btn.getAttribute("data-copy-el"));
        if (el) copyText(el.textContent, "snippet");
      });
    });

    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("zoomIn").addEventListener("click", function () { setZoom(state.modalZoom + 0.2); });
    document.getElementById("zoomOut").addEventListener("click", function () { setZoom(state.modalZoom - 0.2); });
    document.getElementById("zoomReset").addEventListener("click", function () { setZoom(1); });
    document.getElementById("diagramModal").addEventListener("click", function (e) {
      if (e.target.id === "diagramModal") closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.getElementById("diagramModal").classList.contains("open")) {
        closeModal();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    populateDiagramSources();
    renderAgents();
    renderLeoHub();
    renderFileTree();
    applyPreset(state.preset);
    bindEvents();
    applyTheme(state.theme);

    var vid = document.getElementById("leoFinalVideo");
    var src = vid ? vid.querySelector("source") : null;
    if (src) {
      var showLocalOnly = function () {
        vid.style.display = "none";
        var note = document.getElementById("leoLocalVideoNote");
        var dl = document.getElementById("leoDownloadWrap");
        if (note) note.style.display = "block";
        if (dl) dl.style.display = "none";
      };
      src.addEventListener("error", showLocalOnly);
      vid.addEventListener("error", showLocalOnly);
    }
  });
})();
