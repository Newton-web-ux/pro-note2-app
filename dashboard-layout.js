/* Pro Document — Dashboard layout (Office-style header, tab row, toolbar).
   Load AFTER dashboard-pro-addon.js. It only MOVES existing elements, so every
   id, handler and Firebase call in dashboard.html keeps working unchanged. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var bar = document.querySelector('.title-bar'), ribbon = document.querySelector('.ribbon'), side = document.querySelector('.sidebar');
  if (!bar || !ribbon || !side || document.body.classList.contains('dp-office')) return;
  document.body.classList.add('dp-office');

  function el(tag, cls, html) { var n = document.createElement(tag); n.className = cls; if (html) n.innerHTML = html; return n; }

  var planTag = $('planTag'), badge = $('userBadge'), install = $('installBtn');
  var searchBar = ribbon.querySelector('.search-bar');
  var status = $('sessionLabel') && $('sessionLabel').parentNode;
  if (searchBar) searchBar.querySelector('input').placeholder = 'Search';

  /* Row 1 — brand | search | user */
  var brand = el('div', 'tb-brand', '<span class="tb-logo">📋</span><span class="app-name">Pro Document</span>');
  brand.appendChild(planTag);
  var right = el('div', 'tb-right'); right.appendChild(badge);
  bar.innerHTML = '';
  bar.appendChild(brand);
  if (searchBar) { searchBar.classList.add('tb-search'); bar.appendChild(searchBar); }
  bar.appendChild(right);

  /* Row 2 — tabs */
  var tabbar = el('nav', 'tabbar',
    '<div class="tabs">' +
    '<button class="tab active" data-f="all" onclick="setFilter(\'all\')">Home</button>' +
    '<button class="tab" data-f="recent" onclick="setFilter(\'recent\')">Recent</button>' +
    '<button class="tab" data-f="starred" onclick="setFilter(\'starred\')">Starred</button>' +
    '<button class="tab" data-f="shared" onclick="setFilter(\'shared\')">Shared</button>' +
    '<button class="tab" data-f="trash" onclick="setFilter(\'trash\')">Trash</button></div>' +
    '<div class="tabs-right"></div>');
  var tabsRight = tabbar.querySelector('.tabs-right');
  if (install) { install.className = 'tab-action'; install.innerHTML = '⬇ Install App'; tabsRight.appendChild(install); }
  var up = el('button', 'tab-action gold', '💎 Upgrade'); up.onclick = function () { openUpgradeModal(); };
  tabsRight.appendChild(up);
  bar.parentNode.insertBefore(tabbar, ribbon);

  /* Row 3 — dark toolbar */
  ribbon.innerHTML = '';
  var left = el('div', 'ribbon-left',
    '<button class="ribbon-btn primary" onclick="openCreateDocModal()"><span class="icon">＋</span> New Document</button>' +
    '<button class="ribbon-btn" onclick="openCreateFolderModal()"><span class="icon">📁</span> New Folder</button>' +
    '<div class="ribbon-sep"></div>' +
    '<div class="ribbon-crumb">Pro Document <span>›</span> Dashboard</div>');
  ribbon.appendChild(left);
  var rr = el('div', 'ribbon-right'); if (status) rr.appendChild(status);
  ribbon.appendChild(rr);

  /* Sidebar — New Folder button on top */
  side.insertBefore(el('div', 'side-top', '<button class="side-new" onclick="openCreateFolderModal()">＋ New Folder</button>'), side.firstChild);

  /* Modal titles */
  function retitle(id, text) {
    var h = document.querySelector('#' + id + ' .modal-header');
    if (h && h.firstChild && h.firstChild.nodeType === 3) h.firstChild.nodeValue = text + ' ';
  }
  retitle('createFolderModal', 'Create New Folder');
  retitle('createDocModal', 'Create New Document');

  /* Keep the active tab in sync with the existing filter logic */
  var tabs = [].slice.call(tabbar.querySelectorAll('.tab'));
  function sync(f) { tabs.forEach(function (t) { t.classList.toggle('active', t.dataset.f === f); }); }
  function wrap(name, after) {
    var orig = window[name];
    if (typeof orig !== 'function') return;
    window[name] = function () { var r = orig.apply(this, arguments); after.apply(null, arguments); return r; };
  }
  wrap('setFilter', function (f) { sync(f); });
  wrap('openFolder', function () { sync(''); });
  wrap('launchDashboard', function () { sync('all'); });
})();
