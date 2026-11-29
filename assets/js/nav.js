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

  document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.setAttribute("data-nav-mode", "c");
    markCurrentParents();
    initDropdowns();
    initMobileNav();
    initImageLightbox();
  });
})();
