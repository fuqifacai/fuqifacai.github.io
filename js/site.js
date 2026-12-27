(function () {
  var root = document.documentElement;
  var searchData = null;
  var searchPromise = null;

  function $(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function $all(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function currentLang() {
    return root.getAttribute("data-lang") === "en" ? "en" : "zh";
  }

  function t(zh, en) {
    return currentLang() === "en" ? en : zh;
  }

  function activePostBody() {
    var lang = currentLang();
    return $("[data-post-body='" + lang + "']") || $(".article-main .prose") || $(".page-body");
  }

  function applyLang(lang, persist) {
    var next = lang === "en" ? "en" : "zh";
    root.setAttribute("data-lang", next);
    root.setAttribute("lang", next === "en" ? "en" : "zh-CN");
    if (persist) {
      try { localStorage.setItem("lang", next); } catch (e) {}
    }
    var title = document.querySelector("title");
    if (title) {
      var nextTitle = title.getAttribute(next === "en" ? "data-title-en" : "data-title-zh");
      if (nextTitle) title.textContent = nextTitle;
    }
    var desc = document.querySelector('meta[name="description"]');
    if (desc) {
      var nextDesc = desc.getAttribute(next === "en" ? "data-desc-en" : "data-desc-zh");
      if (nextDesc) desc.setAttribute("content", nextDesc);
    }
    $all("[data-aria-zh]").forEach(function (el) {
      el.setAttribute("aria-label", next === "en" ? el.getAttribute("data-aria-en") : el.getAttribute("data-aria-zh"));
    });
    $all("[data-placeholder-zh]").forEach(function (el) {
      el.setAttribute("placeholder", next === "en" ? el.getAttribute("data-placeholder-en") : el.getAttribute("data-placeholder-zh"));
    });
    var back = $("[data-back-to-top]");
    if (back) back.setAttribute("aria-label", t("回到顶部", "Back to top"));
    var select = $("[data-lang-select]");
    if (select) select.value = next;
    $all("[data-lang-set]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang-set") === next ? "true" : "false");
    });
    var zh = $(".zh.post-container");
    var en = $(".en.post-container");
    if (zh && en) {
      zh.classList.toggle("active", next === "zh");
      en.classList.toggle("active", next === "en");
    }
    initReadingMeta();
    initToc();
    $all(".copy-btn").forEach(function (btn) {
      if (btn.getAttribute("data-copied") === "1") btn.textContent = t("已复制", "Copied");
      else btn.textContent = t("复制", "Copy");
    });
    var searchInput = $("[data-search-input]");
    if (searchInput && $("[data-search]") && !$("[data-search]").hidden) renderSearch(searchInput.value);
    keepLangOnLinks(next);
  }

  function keepLangOnLinks(lang) {
    $all("a[href]").forEach(function (anchor) {
      var href = anchor.getAttribute("href");
      if (!href || href.charAt(0) === "#" || href.indexOf("mailto:") === 0 || href.indexOf("javascript:") === 0) return;
      var url;
      try { url = new URL(anchor.href, window.location.origin); } catch (e) { return; }
      if (url.origin !== window.location.origin) return;
      url.searchParams.set("lang", lang);
      anchor.setAttribute("href", url.pathname + url.search + url.hash);
    });
  }

  function setLang(next) {
    applyLang(next, true);
    var url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    history.replaceState(null, "", url.pathname + url.search);
  }

  function initLangSwitch() {
    $all("[data-lang-set]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-lang-set"));
      });
    });
    var toggle = $("[data-lang-toggle]");
    if (toggle) {
      toggle.addEventListener("click", function () {
        setLang(currentLang() === "en" ? "zh" : "en");
      });
    }
    applyLang(currentLang(), false);
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch (e) {}
  }

  function initTheme() {
    var toggle = $("[data-theme-toggle]");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  }

  function initNav() {
    var toggle = $("[data-nav-toggle]");
    var nav = $("[data-nav]");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function loadSearchData() {
    if (searchData) return Promise.resolve(searchData);
    if (searchPromise) return searchPromise;
    searchPromise = fetch("/search.json")
      .then(function (res) { return res.json(); })
      .then(function (data) {
        searchData = data;
        return data;
      });
    return searchPromise;
  }

  function normalize(text) {
    return String(text || "").toLowerCase();
  }

  function renderSearch(query) {
    var box = $("[data-search-results]");
    if (!box) return;
    var q = normalize(query).trim();
    if (!q) {
      box.innerHTML = "<p>" + t("输入关键词开始搜索。", "Type a keyword to search.") + "</p>";
      return;
    }
    loadSearchData().then(function (posts) {
      var hits = posts.filter(function (post) {
        return [
          post.title, post.title_en, post.subtitle, post.subtitle_en,
          post.tags, post.tags_en, post.content, post.content_en
        ].some(function (field) {
          return normalize(field).indexOf(q) !== -1;
        });
      }).slice(0, 30);
      if (!hits.length) {
        box.innerHTML = "<p>" + t("没有找到相关文章。", "No matching posts.") + "</p>";
        return;
      }
      box.innerHTML = hits.map(function (post) {
        var title = currentLang() === "en" ? (post.title_en || post.title) : post.title;
        var tags = currentLang() === "en" ? (post.tags_en || post.tags) : post.tags;
        return '<a class="search-hit" href="' + post.url + '"><strong>' +
          escapeHtml(title) + "</strong><span>" +
          escapeHtml(post.date || "") + (tags ? " · " + escapeHtml(tags) : "") +
          "</span></a>";
      }).join("");
    }).catch(function () {
      box.innerHTML = "<p>" + t("搜索索引加载失败，请稍后重试。", "The search index failed to load. Please try again.") + "</p>";
    });
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initSearch() {
    var overlay = $("[data-search]");
    var openBtn = $("[data-search-open]");
    var closeBtn = $("[data-search-close]");
    var input = $("[data-search-input]");
    if (!overlay || !openBtn || !input) return;

    function open() {
      overlay.hidden = false;
      input.focus();
      loadSearchData();
      renderSearch(input.value);
    }
    function close() {
      overlay.hidden = true;
    }

    openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) close();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") close();
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        open();
      }
    });
    input.addEventListener("input", function () {
      renderSearch(input.value);
    });
  }

  function initLazyImages() {
    $all("img").forEach(function (img, index) {
      if (!img.hasAttribute("loading") && index > 0) img.setAttribute("loading", "lazy");
      if (!img.hasAttribute("decoding")) img.setAttribute("decoding", "async");
    });
  }

  function readingStats(text) {
    var cleaned = String(text || "").replace(/\s+/g, " ").trim();
    var cjk = (cleaned.match(/[\u4e00-\u9fff]/g) || []).length;
    var words = cleaned.replace(/[\u4e00-\u9fff]/g, " ").split(/\s+/).filter(Boolean).length;
    var count = cjk + words;
    var minutes = Math.max(1, Math.round(cjk / 400 + words / 220));
    return { count: count, minutes: minutes };
  }

  function initReadingMeta() {
    var meta = $("[data-reading-meta]");
    var article = activePostBody();
    if (!meta || !article) return;
    var stats = readingStats(article.innerText);
    var countEl = $("[data-word-count]", meta);
    var timeEl = $("[data-read-time]", meta);
    if (countEl) countEl.textContent = currentLang() === "en" ? stats.count + " characters" : stats.count + " 字";
    if (timeEl) timeEl.textContent = currentLang() === "en" ? "About " + stats.minutes + " min read" : "约 " + stats.minutes + " 分钟";
  }

  function initCodeCopy() {
    $all(".prose pre").forEach(function (pre) {
      if (pre.querySelector(".copy-btn")) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-btn";
      btn.textContent = t("复制", "Copy");
      btn.addEventListener("click", function () {
        var code = pre.innerText.replace(/^(复制|Copy)\n?/, "");
        var done = function () {
          btn.setAttribute("data-copied", "1");
          btn.textContent = t("已复制", "Copied");
          setTimeout(function () {
            btn.removeAttribute("data-copied");
            btn.textContent = t("复制", "Copy");
          }, 1500);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(done).catch(function () {});
        } else {
          var area = document.createElement("textarea");
          area.value = code;
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          document.body.removeChild(area);
          done();
        }
      });
      pre.appendChild(btn);
    });
  }

  var tocScrollBound = false;

  function initToc() {
    var panel = $("[data-toc]");
    var body = $("[data-toc-body]");
    var article = activePostBody();
    var toggle = $("[data-toc-toggle]");
    if (!panel || !body || !article) return;
    var headings = $all("h2, h3, h4", article);
    if (!headings.length) {
      panel.hidden = true;
      body.innerHTML = "";
      return;
    }
    panel.hidden = false;
    var lang = currentLang();
    body.innerHTML = headings.map(function (heading, index) {
      heading.id = lang + "-section-" + (index + 1);
      return '<a class="toc-' + heading.tagName.toLowerCase() + '" href="#' + heading.id + '">' +
        escapeHtml(heading.textContent) + "</a>";
    }).join("");

    if (toggle && !toggle.getAttribute("data-toc-bound")) {
      toggle.setAttribute("data-toc-bound", "1");
      toggle.addEventListener("click", function () {
        var collapsed = panel.classList.toggle("is-collapsed");
        toggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
      });
    }

    function updateActive() {
      var liveArticle = activePostBody();
      var liveHeadings = liveArticle ? $all("h2, h3, h4", liveArticle) : [];
      var links = $all("a", body);
      if (!links.length) return;
      var current = links[0];
      liveHeadings.forEach(function (heading, index) {
        if (heading.getBoundingClientRect().top <= 120) current = links[index] || current;
      });
      links.forEach(function (link) { link.classList.toggle("active", link === current); });
    }
    if (!tocScrollBound) {
      tocScrollBound = true;
      document.addEventListener("scroll", updateActive, { passive: true });
    }
    updateActive();
  }

  function initBackToTop() {
    var btn = $(".back-to-top");
    if (!btn) return;
    function sync() {
      btn.hidden = window.scrollY < 400;
    }
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    window.addEventListener("scroll", sync, { passive: true });
    sync();
  }

  function initHomeFilters() {
    var pills = $("[data-home-filters]");
    var list = $("[data-home-posts]");
    if (!pills || !list) return;
    var buttons = $all("[data-tag]", pills);
    var items = $all(".post-card", list);
    var empty = $("[data-home-empty]", list);
    var archiveLink = $("[data-home-archive]");
    var limit = 10;

    function canonicalTag(tag) {
      if (!tag) return "";
      var match = buttons.filter(function (btn) {
        var zh = btn.getAttribute("data-tag") || "";
        var en = btn.getAttribute("data-tag-en") || "";
        return zh === tag || en === tag || zh.toLowerCase() === tag.toLowerCase() || en.toLowerCase() === tag.toLowerCase();
      })[0];
      return match ? (match.getAttribute("data-tag") || "") : tag;
    }

    function apply(tag) {
      tag = canonicalTag(tag);
      buttons.forEach(function (btn) {
        btn.classList.toggle("is-active", (btn.getAttribute("data-tag") || "") === tag);
      });
      var shown = 0;
      items.forEach(function (item) {
        var itemTags = (item.getAttribute("data-tags") || "").split(",").map(function (value) {
          return value.trim();
        });
        var itemTagsEn = (item.getAttribute("data-tags-en") || "").split(",").map(function (value) {
          return value.trim();
        });
        var match = !tag || itemTags.indexOf(tag) !== -1 || itemTagsEn.indexOf(tag) !== -1;
        var show = match && shown < limit;
        if (show) shown += 1;
        item.classList.toggle("is-hidden", !show);
      });
      if (empty) empty.hidden = shown !== 0;
      if (archiveLink) {
        var href = "/archive/";
        if (tag) href += "?tag=" + encodeURIComponent(tag);
        archiveLink.setAttribute("href", href);
        keepLangOnLinks(currentLang());
      }
    }

    pills.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-tag]");
      if (!btn) return;
      apply(btn.getAttribute("data-tag") || "");
    });

    apply("");
  }

  function initArchive() {
    var tags = $("[data-archive-tags]");
    var list = $("[data-archive-list]");
    if (!tags || !list) return;
    var buttons = $all("[data-tag]", tags);
    var items = $all(".archive-item", list);
    var years = $all(".archive-year", list);

    function canonicalTag(tag) {
      if (!tag) return "";
      var match = buttons.filter(function (btn) {
        var zh = btn.getAttribute("data-tag") || "";
        var en = btn.getAttribute("data-tag-en") || "";
        return zh === tag || en === tag || zh.toLowerCase() === tag.toLowerCase() || en.toLowerCase() === tag.toLowerCase();
      })[0];
      return match ? (match.getAttribute("data-tag") || "") : tag;
    }

    function apply(tag) {
      tag = canonicalTag(tag);
      buttons.forEach(function (btn) {
        btn.classList.toggle("is-active", (btn.getAttribute("data-tag") || "") === tag);
      });
      items.forEach(function (item) {
        var itemTags = (item.getAttribute("data-tags") || "").split(",").map(function (value) {
          return value.trim();
        });
        var itemTagsEn = (item.getAttribute("data-tags-en") || "").split(",").map(function (value) {
          return value.trim();
        });
        var show = !tag || itemTags.indexOf(tag) !== -1 || itemTagsEn.indexOf(tag) !== -1;
        item.classList.toggle("is-hidden", !show);
      });
      years.forEach(function (year) {
        var visible = $all(".archive-item", year).some(function (item) {
          return !item.classList.contains("is-hidden");
        });
        year.classList.toggle("is-hidden", !visible);
      });
      var url = new URL(window.location.href);
      if (tag) url.searchParams.set("tag", tag);
      else url.searchParams.delete("tag");
      url.searchParams.set("lang", currentLang());
      history.replaceState(null, "", url.pathname + url.search);
    }

    tags.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-tag]");
      if (!btn) return;
      apply(btn.getAttribute("data-tag") || "");
    });

    var initial = new URLSearchParams(window.location.search).get("tag") || "";
    apply(initial);
  }

  function initReadProgress() {
    var bar = $("[data-read-progress] span");
    var article = $(".article-main");
    if (!bar || !article) return;
    function update() {
      var rect = article.getBoundingClientRect();
      var start = window.scrollY + rect.top;
      var distance = Math.max(1, article.offsetHeight - window.innerHeight * 0.35);
      var progressed = (window.scrollY - start + window.innerHeight * 0.2) / distance;
      var ratio = Math.max(0, Math.min(1, progressed));
      bar.style.width = (ratio * 100).toFixed(2) + "%";
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  function initLightbox() {
    var images = $all(".article-main .prose img, .page-body img");
    if (!images.length) return;
    var overlay = document.createElement("div");
    overlay.className = "lightbox";
    overlay.hidden = true;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.innerHTML = '<button class="lightbox-close" type="button" aria-label="' + t("关闭大图", "Close image") + '" data-aria-zh="关闭大图" data-aria-en="Close image">×</button><img alt="">';
    document.body.appendChild(overlay);
    var full = overlay.querySelector("img");
    var closeBtn = overlay.querySelector(".lightbox-close");
    var lastFocus = null;

    function close() {
      overlay.hidden = true;
      document.body.classList.remove("lightbox-open");
      full.removeAttribute("src");
      if (lastFocus) lastFocus.focus();
    }

    function open(img) {
      lastFocus = img;
      full.src = img.currentSrc || img.src;
      full.alt = img.alt || "";
      overlay.hidden = false;
      document.body.classList.add("lightbox-open");
      closeBtn.focus();
    }

    images.forEach(function (img) {
      img.classList.add("zoomable");
      img.setAttribute("tabindex", "0");
      img.addEventListener("click", function () { open(img); });
      img.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open(img);
        }
      });
    });
    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) close();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !overlay.hidden) close();
    });
  }

  function initLang() {
    var select = $("[data-lang-select]");
    if (!select) return;
    select.addEventListener("change", function () {
      setLang(select.value);
    });
  }

  initTheme();
  initNav();
  initLangSwitch();
  initSearch();
  initLazyImages();
  initReadingMeta();
  initCodeCopy();
  initToc();
  initBackToTop();
  initHomeFilters();
  initArchive();
  initLang();
  initReadProgress();
  initLightbox();
})();
