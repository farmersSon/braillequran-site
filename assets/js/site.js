(function () {
  "use strict";

  function onReady(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  function initDarkToggle() {
    var btn = document.getElementById('dark-toggle');
    if (!btn) return;
    function update() {
      var isDark = document.documentElement.classList.contains('dark');
      btn.textContent = isDark ? '☀️' : '🌙';
      var label = isDark ? btn.dataset.labelOn : btn.dataset.labelOff;
      if (label) {
        btn.setAttribute('aria-label', label);
        btn.setAttribute('title', label);
      }
    }
    update();
    btn.addEventListener('click', function () {
      document.documentElement.classList.toggle('dark');
      try { localStorage.setItem('dark', document.documentElement.classList.contains('dark')); } catch (e) {}
      update();
    });
  }

  function initMainMenu() {
    var btn = document.getElementById('main-menu-toggle');
    var menu = document.getElementById('main-menu');
    if (!btn || !menu) return;
    var desktop = window.matchMedia('(min-width: 60em)');

    function setExpanded(expanded) {
      btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      menu.classList.toggle('is-open', expanded);
      var label = expanded ? btn.dataset.labelClose : btn.dataset.labelOpen;
      if (label) {
        btn.setAttribute('aria-label', label);
        btn.setAttribute('title', label);
      }
    }

    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') !== 'true';
      setExpanded(expanded);
      if (expanded) {
        var first = menu.querySelector('a');
        if (first) first.focus();
      }
    });

    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setExpanded(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        setExpanded(false);
        btn.focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (desktop.matches) return;
      if (!btn.contains(e.target) && !menu.contains(e.target)) setExpanded(false);
    });

    function sync() {
      if (desktop.matches) menu.classList.remove('is-open');
      setExpanded(false);
    }

    if (desktop.addEventListener) desktop.addEventListener('change', sync);
    else if (desktop.addListener) desktop.addListener(sync);
  }

  function initLangMenu() {
    document.querySelectorAll('[data-lang-menu]').forEach(function (wrap) {
      var btn = wrap.querySelector('button');
      var menu = wrap.querySelector('[role="menu"]');
      if (!btn || !menu) return;
      var items = menu.querySelectorAll('[role="menuitem"]');

      menu.addEventListener('click', function (e) {
        var link = e.target.closest('[data-lang]');
        if (link) {
          try { localStorage.setItem('preferred-lang', link.getAttribute('data-lang')); } catch (err) {}
        }
      });

      function open() {
        btn.setAttribute('aria-expanded', 'true');
        menu.style.display = 'block';
        if (items[0]) items[0].focus();
      }
      function close() {
        btn.setAttribute('aria-expanded', 'false');
        menu.style.display = 'none';
        btn.focus();
      }

      btn.addEventListener('click', function () {
        btn.getAttribute('aria-expanded') === 'true' ? close() : open();
      });

      menu.addEventListener('keydown', function (e) {
        var idx = Array.prototype.indexOf.call(items, document.activeElement);
        if (e.key === 'ArrowDown') { e.preventDefault(); items[(idx + 1) % items.length].focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); items[(idx - 1 + items.length) % items.length].focus(); }
        else if (e.key === 'Escape') { close(); }
      });

      document.addEventListener('click', function (e) {
        if (!wrap.contains(e.target)) { menu.style.display = 'none'; btn.setAttribute('aria-expanded', 'false'); }
      });
    });
  }

  function initResumeLesson() {
    var link = document.getElementById('resume-lesson');
    if (!link) return;
    var saved;
    try { saved = JSON.parse(localStorage.getItem('last-lesson')); } catch (e) { return; }
    if (!saved || !saved.href || saved.lang !== link.dataset.lang) return;
    link.href = saved.href;
    if (saved.title) link.textContent = link.textContent + ': ' + saved.title;
    link.hidden = false;
  }

  function initLessonBookmark() {
    var marker = document.getElementById('lesson-bookmark');
    if (!marker) return;
    try {
      localStorage.setItem('last-lesson', JSON.stringify({
        lang: marker.dataset.lang,
        href: marker.dataset.href,
        title: marker.dataset.title
      }));
    } catch (e) {}
  }

  function initColumnToggle() {
    // The whole table is replaced by a freshly built one (with or without the
    // column) so screen readers never see a table whose size changed in place.
    document.querySelectorAll('.toggle-col-btn').forEach(function (btn) {
      var wrap = btn.closest('.datatable-wrap');
      var table = wrap && wrap.querySelector('table');
      if (!wrap || !table) return;
      var idx = parseInt(wrap.dataset.hideCol, 10) - 1;
      var pristine = table.cloneNode(true);
      var shown = false;
      function build() {
        var t = pristine.cloneNode(true);
        if (!shown) {
          Array.prototype.forEach.call(t.rows, function (tr) {
            if (tr.cells[idx]) tr.removeChild(tr.cells[idx]);
          });
        }
        return t;
      }
      function render() {
        var old = wrap.querySelector('table');
        var t = build();
        t.style.display = old.style.display; // stay hidden while the list is shown
        old.parentNode.replaceChild(t, old);
        var label = shown ? btn.dataset.labelHide : btn.dataset.labelShow;
        btn.textContent = label;
        btn.setAttribute('aria-label', label);
      }
      render();
      btn.addEventListener('click', function () {
        shown = !shown;
        render();
      });
    });
  }

  function initListToggle() {
    document.querySelectorAll('.toggle-list-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var wrap = btn.closest('.datatable-wrap');
        if (!wrap) return;
        var table = wrap.querySelector('table');
        var list = wrap.querySelector('ul.table-as-list');
        var colBtn = wrap.querySelector('.toggle-col-btn');
        if (list) {
          list.remove();
          if (colBtn) colBtn.hidden = false;
          table.style.display = '';
          btn.textContent = btn.dataset.labelList;
          btn.setAttribute('aria-label', btn.dataset.labelList);
        } else {
          var ul = document.createElement('ul');
          ul.className = 'table-as-list';
          table.querySelectorAll('tbody tr').forEach(function (tr) {
            var cells = tr.querySelectorAll('td');
            var lc = parseInt(wrap.dataset.listCol, 10);
            var last = lc ? cells[lc - 1] : cells[cells.length - 1];
            if (last && last.textContent.trim()) {
              var li = document.createElement('li');
              var audioLink = last.querySelector('a.audio-link');
              if (audioLink) li.appendChild(audioLink.cloneNode(true));
              else li.textContent = last.textContent;
              if (tr.classList.contains('row-marked')) li.className = 'row-marked';
              ul.appendChild(li);
            }
          });
          table.style.display = 'none';
          if (colBtn) colBtn.hidden = true;
          wrap.appendChild(ul);
          btn.textContent = btn.dataset.labelTable;
          btn.setAttribute('aria-label', btn.dataset.labelTable);
        }
      });
    });
  }

  function initAudioLinks() {
    // Delegated, because the column toggle rebuilds the table from a clone.
    var current = null;
    document.addEventListener('click', function (e) {
      var link = e.target.closest && e.target.closest('a.audio-link');
      if (!link || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      if (current) { current.pause(); current.currentTime = 0; }
      current = new Audio(link.href);
      current.play().catch(function () {});
    });
  }

  onReady(function () {
    initAudioLinks();
    initDarkToggle();
    initMainMenu();
    initLangMenu();
    initResumeLesson();
    initLessonBookmark();
    initColumnToggle();
    initListToggle();
  });
})();
