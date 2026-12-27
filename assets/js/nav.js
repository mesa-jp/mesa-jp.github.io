(function () {
  "use strict";

  function closeAllDropdowns(exceptTrigger) {
    var triggers = document.querySelectorAll(".nav-trigger[aria-expanded]");
    triggers.forEach(function (tr) {
      if (tr === exceptTrigger) return;
      tr.setAttribute("aria-expanded", "false");
      var parentItem = tr.closest(".nav-item.has-dropdown");
      if (parentItem) {
        delete parentItem.dataset.clickPinned;
        delete parentItem.dataset.hoverOpen;
      }
      var panelId = tr.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;
      if (panel) panel.classList.remove("is-open");
    });
  }

  function initDropdowns() {
    var items = document.querySelectorAll(".nav-item.has-dropdown");
    items.forEach(function (item) {
      var trigger = item.querySelector(".nav-trigger");
      var panelId = trigger ? trigger.getAttribute("aria-controls") : null;
      var panel = panelId ? document.getElementById(panelId) : null;
      if (!trigger || !panel) return;

      var open = function (byClick) {
        closeAllDropdowns(trigger);
        trigger.setAttribute("aria-expanded", "true");
        panel.classList.add("is-open");
        if (byClick) {
          item.dataset.clickPinned = "true";
          delete item.dataset.hoverOpen;
        } else if (item.dataset.clickPinned !== "true") {
          item.dataset.hoverOpen = "true";
        }
      };
      var close = function () {
        trigger.setAttribute("aria-expanded", "false");
        panel.classList.remove("is-open");
        delete item.dataset.clickPinned;
        delete item.dataset.hoverOpen;
      };

      trigger.addEventListener("click", function (e) {
        e.preventDefault();
        var isOpen = trigger.getAttribute("aria-expanded") === "true";
        var wasHoverOnly = item.dataset.hoverOpen === "true" && item.dataset.clickPinned !== "true";
        if (isOpen && !wasHoverOnly) {
          close();
        } else {
          // Clicking while open only from hover pins the menu open instead of closing it
          open(true);
        }
      });

      var closeTimer = null;
      item.addEventListener("mouseenter", function () {
        if (window.innerWidth <= 900) return;
        if (closeTimer) clearTimeout(closeTimer);
        if (trigger.getAttribute("aria-expanded") !== "true") {
          open(false);
        }
      });
      item.addEventListener("mouseleave", function () {
        if (window.innerWidth <= 900) return;
        if (item.dataset.clickPinned === "true") return;
        closeTimer = setTimeout(function () {
          if (item.dataset.clickPinned !== "true") close();
        }, 160);
      });

      item.addEventListener("focusout", function (e) {
        if (e.relatedTarget && !item.contains(e.relatedTarget)) {
          close();
        }
      });

      item.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          close();
          trigger.focus();
        }
      });
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".nav-item.has-dropdown")) {
        closeAllDropdowns();
      }
    });
  }

  function setSubToggleState(btn, target, expanded) {
    btn.setAttribute("aria-expanded", String(expanded));
    target.classList.toggle("is-open", expanded);
    var indicator = btn.querySelector("span");
    if (indicator) {
      indicator.textContent = expanded ? "－" : "＋";
    }
  }

  function initMobileNav() {
    var toggle = document.getElementById("mobile-nav-toggle");
    var drawer = document.getElementById("mobile-nav-drawer");
    if (toggle && drawer) {
      toggle.addEventListener("click", function () {
        var expanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!expanded));
        drawer.classList.toggle("is-open", !expanded);
      });

      drawer.querySelectorAll("a[href]").forEach(function (link) {
        link.addEventListener("click", function () {
          toggle.setAttribute("aria-expanded", "false");
          drawer.classList.remove("is-open");
        });
      });
    }

    var subToggles = document.querySelectorAll(".mobile-sub-toggle[aria-controls]");
    subToggles.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = document.getElementById(btn.getAttribute("aria-controls"));
        if (!target) return;
        var expanded = btn.getAttribute("aria-expanded") === "true";
        setSubToggleState(btn, target, !expanded);
      });
    });

    var sideToggle = document.getElementById("sidebar-mobile-toggle");
    var sideBody = document.getElementById("sidebar-body");
    if (sideToggle && sideBody) {
      sideToggle.addEventListener("click", function () {
        var expanded = sideToggle.getAttribute("aria-expanded") === "true";
        sideToggle.setAttribute("aria-expanded", String(!expanded));
        sideBody.classList.toggle("is-open", !expanded);
      });

      sideBody.querySelectorAll("a[href]").forEach(function (link) {
        link.addEventListener("click", function () {
          if (window.innerWidth <= 900) {
            sideToggle.setAttribute("aria-expanded", "false");
            sideBody.classList.remove("is-open");
          }
        });
      });
    }
  }

  function markCurrentParents() {
    document.querySelectorAll(".nav-item.has-dropdown").forEach(function (item) {
      var trigger = item.querySelector(".nav-trigger");
      if (trigger && item.querySelector('[aria-current="page"]')) {
        trigger.classList.add("is-current");
      }
    });
    document.querySelectorAll(".mobile-nav-list > li").forEach(function (li) {
      var toggle = li.querySelector(".mobile-sub-toggle");
      var subList = li.querySelector(".mobile-sub-list");
      if (toggle && subList && subList.querySelector('[aria-current="page"]')) {
        toggle.classList.add("is-current");
        setSubToggleState(toggle, subList, true);
      }
    });
  }

  function extractCaption(link) {
    var explicit = link.getAttribute("data-lightbox-caption");
    if (explicit) return explicit;
    var figure = link.closest("figure");
    if (figure) {
      var figcaption = figure.querySelector("figcaption");
      if (figcaption) {
        var clone = figcaption.cloneNode(true);
        clone.querySelectorAll(".zoom-note").forEach(function (el) {
          el.remove();
        });
        var text = clone.textContent.replace(/\s+/g, " ").trim();
        if (text) return text;
      }
    }
    var innerImg = link.querySelector("img");
    if (innerImg && innerImg.alt) return innerImg.alt;
    return "画像拡大表示";
  }

  function initImageLightbox() {
    var zoomLinks = document.querySelectorAll("a.figure-zoom[href]");
    if (!zoomLinks.length) return;

    var overlay = document.createElement("div");
    overlay.id = "image-lightbox";
    overlay.className = "image-lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "image-lightbox-caption");
    overlay.hidden = true;

    overlay.innerHTML =
      '<div class="image-lightbox-backdrop" data-lightbox-close="true"></div>' +
      '<div class="image-lightbox-dialog">' +
        '<div class="image-lightbox-header">' +
          '<span class="image-lightbox-label">拡大表示（Esc または背景クリックで閉じる）</span>' +
          '<button type="button" class="image-lightbox-close" aria-label="拡大表示を閉じる">× 閉じる</button>' +
        '</div>' +
        '<div class="image-lightbox-body">' +
          '<img class="image-lightbox-img" src="" alt="">' +
        '</div>' +
        '<div class="image-lightbox-footer">' +
          '<p id="image-lightbox-caption" class="image-lightbox-caption"></p>' +
          '<a class="image-lightbox-ext" href="#" target="_blank" rel="noopener noreferrer">別タブで原寸表示 ↗</a>' +
        '</div>' +
      '</div>';

    document.body.appendChild(overlay);

    var closeBtn = overlay.querySelector(".image-lightbox-close");
    var modalImg = overlay.querySelector(".image-lightbox-img");
    var captionEl = overlay.querySelector(".image-lightbox-caption");
    var extLink = overlay.querySelector(".image-lightbox-ext");
    var lastTrigger = null;

    function openModal(link) {
      var href = link.getAttribute("href");
      if (!href) return;
      var innerImg = link.querySelector("img");
      var isSvg = /\.svg(?:[?#]|$)/i.test(href);
      modalImg.src = href;
      modalImg.alt = innerImg && innerImg.alt ? innerImg.alt : "";
      modalImg.classList.toggle("is-svg", isSvg);
      captionEl.textContent = extractCaption(link);
      extLink.href = href;
      lastTrigger = link;
      overlay.hidden = false;
      document.body.classList.add("lightbox-open");
      closeBtn.focus();
    }

    function closeModal() {
      if (overlay.hidden) return;
      overlay.hidden = true;
      document.body.classList.remove("lightbox-open");
      modalImg.src = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    document.addEventListener("click", function (e) {
      var link = e.target.closest("a.figure-zoom[href]");
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      openModal(link);
    });

    closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", function (e) {
      if (e.target && e.target.getAttribute("data-lightbox-close") === "true") {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (overlay.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === "Tab") {
        var focusables = [closeBtn, extLink];
        var currentIndex = focusables.indexOf(document.activeElement);
        if (currentIndex === -1) {
          e.preventDefault();
          closeBtn.focus();
        } else if (e.shiftKey && currentIndex === 0) {
          e.preventDefault();
          extLink.focus();
        } else if (!e.shiftKey && currentIndex === focusables.length - 1) {
          e.preventDefault();
          closeBtn.focus();
        }
      }
    });
  }

  var ROADMAP_ROUTES = [
    {
      id: "amivoice-bedrock",
      label: "本番推奨：AmiVoice＋Bedrock",
      steps: [
        { id: "amivoice", num: "1", title: "AmiVoiceでキー取得", href: "./amivoice-guide.html" },
        { id: "aws-account", num: "2", title: "AWSアカウント作成", href: "./aws-account-guide.html" },
        { id: "bedrock", num: "3", title: "Bedrock設定・キー取得", href: "./bedrock-guide.html" },
        { id: "mesa-settings", num: "4", title: "MeSAで設定", href: "./connection-settings.html?route=amivoice-bedrock#amivoice-bedrock-steps" }
      ],
      extra: {
        id: "aws-security",
        title: "🛡 推奨安全設定（予算・MFA）",
        href: "./aws-security-guide.html"
      }
    },
    {
      id: "aistudio",
      label: "テスト用：AI Studio",
      steps: [
        { id: "aistudio-key", num: "1", title: "AI Studioでキー取得", href: "./api-key.html" },
        { id: "mesa-settings", num: "2", title: "MeSAで設定", href: "./connection-settings.html?route=aistudio#aistudio-steps" }
      ],
      extra: null
    },
    {
      id: "vertex",
      label: "データ非保存契約：Vertex AI",
      steps: [
        { id: "vertex-gcp", num: "1", title: "GCP準備・API有効化", href: "./adc-guide.html" },
        { id: "vertex-cli", num: "2", title: "CLI導入・ADC認証", href: "./adc-cli-guide.html" },
        { id: "mesa-settings", num: "3", title: "MeSAで設定", href: "./connection-settings.html?route=vertex#vertex-steps" }
      ],
      extra: null
    }
  ];

  function redirectLegacyAdcAnchors() {
    var path = (window.location.pathname || "").toLowerCase();
    if (!/\/adc-guide\.html$/.test(path) && path !== "adc-guide.html") return;
    var hash = window.location.hash || "";
    var moved = {
      "#gcloud-install": true,
      "#mesa-adc": true,
      "#expiry-revoke": true,
      "#security-notes": true
    };
    if (moved[hash]) {
      window.location.replace("./adc-cli-guide.html" + hash);
    }
  }

  function initSetupRoadmap() {
    var host = document.querySelector(".setup-roadmap[data-roadmap-page]");
    if (!host) return;

    document.documentElement.classList.add("has-setup-roadmap");

    var currentPage = host.getAttribute("data-roadmap-page") || "";
    var defaultRoute = host.getAttribute("data-roadmap-route") || "amivoice-bedrock";
    var mobileExpanded = false;

    function syncStickyOffset() {
      var header = document.querySelector(".site-header");
      var hHeader = header ? header.offsetHeight : 68;
      host.style.top = hHeader + "px";
      var hBar = host.offsetHeight || 84;
      document.documentElement.style.setProperty("--roadmap-sticky-offset", (hHeader + hBar + 16) + "px");
    }

    function findRoute(routeId) {
      for (var i = 0; i < ROADMAP_ROUTES.length; i++) {
        if (ROADMAP_ROUTES[i].id === routeId) return ROADMAP_ROUTES[i];
      }
      return ROADMAP_ROUTES[0];
    }

    var activeRouteId = defaultRoute;
    if (currentPage === "mesa-settings") {
      try {
        var params = new URLSearchParams(window.location.search || "");
        var qRoute = params.get("route");
        if (qRoute && findRoute(qRoute).id === qRoute) {
          activeRouteId = qRoute;
        } else {
          var saved = window.sessionStorage.getItem("mesa_setup_route");
          if (saved && findRoute(saved).id === saved) {
            activeRouteId = saved;
          }
        }
      } catch (e) {
        // ignore storage/URL errors
      }
    }

    try {
      window.sessionStorage.setItem("mesa_setup_route", activeRouteId);
    } catch (e) {
      // ignore storage errors
    }

    function render(routeId) {
      var route = findRoute(routeId);
      var currentIdx = -1;
      var summaryBadge = "ロードマップ";
      var summaryTitle = route.label;

      for (var i = 0; i < route.steps.length; i++) {
        if (route.steps[i].id === currentPage) {
          currentIdx = i;
          summaryBadge = "Step " + route.steps[i].num + "/" + route.steps.length;
          summaryTitle = route.steps[i].title;
          break;
        }
      }
      if (route.extra && route.extra.id === currentPage) {
        summaryBadge = "推奨設定";
        summaryTitle = "AWS 安全設定（予算・MFA）";
      }

      var tabsHtml = ROADMAP_ROUTES.map(function (r) {
        var isActive = r.id === route.id;
        return (
          '<button type="button" class="roadmap-tab' + (isActive ? " is-active" : "") + '"' +
          ' data-route="' + r.id + '"' +
          ' aria-pressed="' + (isActive ? "true" : "false") + '">' +
          r.label +
          "</button>"
        );
      }).join("");

      var stepsHtml = route.steps.map(function (st, idx) {
        var isCurrent = st.id === currentPage;
        var isDone = currentIdx > -1 && idx < currentIdx;
        var cls = "roadmap-step-link" + (isCurrent ? " is-current" : isDone ? " is-done" : "");
        var aria = isCurrent ? ' aria-current="step"' : "";
        var arrow = idx > 0 ? '<span class="roadmap-arrow" aria-hidden="true">→</span>' : "";
        return (
          '<li class="roadmap-step-item">' +
          arrow +
          '<a class="' + cls + '" href="' + st.href + '"' + aria + ">" +
          '<span class="roadmap-step-num" aria-hidden="true">' + st.num + "</span>" +
          "<span>" + st.title + "</span>" +
          "</a>" +
          "</li>"
        );
      }).join("");

      var extraHtml = "";
      if (route.extra) {
        var isExtraCurrent = route.extra.id === currentPage;
        extraHtml =
          '<div class="roadmap-extra">' +
          '<a class="roadmap-extra-link' + (isExtraCurrent ? " is-current" : "") + '"' +
          ' href="' + route.extra.href + '"' + (isExtraCurrent ? ' aria-current="page"' : "") + ">" +
          route.extra.title +
          "</a>" +
          "</div>";
      }

      host.innerHTML =
        '<div class="container">' +
        '<div class="roadmap-mobile-bar">' +
        '<span class="roadmap-mobile-summary">' +
        '<span class="roadmap-mobile-badge">' + summaryBadge + "</span>" +
        "<span>" + summaryTitle + "</span>" +
        "</span>" +
        '<button type="button" class="roadmap-mobile-toggle" aria-expanded="' + (mobileExpanded ? "true" : "false") + '" aria-controls="roadmap-panel">' +
        (mobileExpanded ? "閉じる ▲" : "手順一覧 ▼") +
        "</button>" +
        "</div>" +
        '<div id="roadmap-panel" class="setup-roadmap-panel' + (mobileExpanded ? " is-open" : "") + '">' +
        '<div class="roadmap-routes" role="group" aria-label="接続経路の切替">' +
        '<span class="roadmap-label">接続設定ロードマップ：</span>' +
        tabsHtml +
        "</div>" +
        '<div class="roadmap-steps-row">' +
        '<ol class="roadmap-steps" aria-label="' + route.label + ' の手順">' +
        stepsHtml +
        "</ol>" +
        extraHtml +
        "</div>" +
        "</div>" +
        "</div>";

      var mobToggle = host.querySelector(".roadmap-mobile-toggle");
      if (mobToggle) {
        mobToggle.addEventListener("click", function () {
          mobileExpanded = !mobileExpanded;
          render(route.id);
        });
      }

      host.querySelectorAll(".roadmap-tab").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var nextId = btn.getAttribute("data-route");
          if (!nextId) return;
          try {
            window.sessionStorage.setItem("mesa_setup_route", nextId);
          } catch (e) {}
          render(nextId);
        });
      });

      syncStickyOffset();
    }

    render(activeRouteId);
    window.addEventListener("resize", syncStickyOffset);
  }

  function initRouteDetailsSync() {
    var panels = document.querySelectorAll("details[data-route-panel]");
    if (!panels.length) return;

    function applyRoute() {
      var route = "";
      try {
        var params = new URLSearchParams(window.location.search || "");
        route = params.get("route") || "";
      } catch (e) {}
      var hash = window.location.hash || "";
      if (!route) {
        if (hash === "#amivoice-bedrock-steps") route = "amivoice-bedrock";
        else if (hash === "#register-steps") route = "aistudio-vertex";
      }
      if (route === "aistudio" || route === "vertex") route = "aistudio-vertex";
      if (!route) return;
      panels.forEach(function (el) {
        var shouldOpen = el.getAttribute("data-route-panel") === route;
        el.open = shouldOpen;
        if (shouldOpen) {
          el.setAttribute("open", "");
        } else {
          el.removeAttribute("open");
        }
      });
    }

    applyRoute();
    window.addEventListener("hashchange", applyRoute);
  }

  function initDetailsHashOpen() {
    function openTargetDetails(shouldScroll) {
      var rawHash = window.location.hash || "";
      if (!rawHash || rawHash.length < 2) return;
      var targetId = "";
      try {
        targetId = decodeURIComponent(rawHash.slice(1));
      } catch (e) {
        targetId = rawHash.slice(1);
      }
      if (!targetId) return;
      var target = document.getElementById(targetId);
      if (!target) return;

      var openedAny = false;
      var el = target;
      while (el && el !== document.body) {
        if (el.tagName && el.tagName.toLowerCase() === "details" && !el.open) {
          el.open = true;
          openedAny = true;
        }
        el = el.parentElement;
      }

      if (openedAny && shouldScroll && typeof target.scrollIntoView === "function") {
        window.requestAnimationFrame(function () {
          target.scrollIntoView({ behavior: "auto", block: "start" });
        });
      }
    }

    openTargetDetails(true);
    window.addEventListener("hashchange", function () {
      openTargetDetails(true);
    });
    document.addEventListener("click", function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var href = link.getAttribute("href") || "";
      if (href.length < 2) return;
      if (window.location.hash === href) {
        openTargetDetails(true);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    redirectLegacyAdcAnchors();
    document.documentElement.setAttribute("data-nav-mode", "c");
    markCurrentParents();
    initDropdowns();
    initMobileNav();
    initSetupRoadmap();
    initRouteDetailsSync();
    initDetailsHashOpen();
    initImageLightbox();
  });
})();
