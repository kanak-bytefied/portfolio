/* WisperBot Chat Widget loader */
(function () {
  'use strict';
  if (window.__WB_CHAT_LOADED__) return;
  window.__WB_CHAT_LOADED__ = true;

  window.__WB_CHAT__ = { key: "oGQzyz2NmYlQSfwpnOViKgsTPx9QPbVg", config: {"key":"oGQzyz2NmYlQSfwpnOViKgsTPx9QPbVg","title":"Chat with us","subtitle":"We typically reply in a few minutes","welcome_message":"Hi there 👋 How can we help you today?","agent_name":"Support","avatar_url":"https://wisperbot.com/wisperbot-icon-white.svg","primary_color":"#ff762e","position":"bottom_right","launcher_text":null,"footer_company_name":"WisperBot","launcher_logo_url":"https://wisperbot.com/wisperbot-icon-white.svg","team_members":[{"name":"Netro Official","avatar_url":"https://wisperbot.com/wisperbot-icon-white.svg"},{"name":"Alim Hossain","avatar_url":null},{"name":"Raihanul Islam","avatar_url":"https://wisperbot.com/storage/avatars/eNWIHR7rlxlkjZeUFrEk2ozfsR1ePAgPdckr839L.jpg"},{"name":"Ronobi","avatar_url":"https://wisperbot.com/storage/avatars/mfcLLo3my0RLOvZ6OSN0QLbdW8UgE37QPLWBnrNt.jpg"},{"name":"Al Amin","avatar_url":"https://wisperbot.com/storage/avatars/bzRgIOl5brLwjsWBA6rll7s1mcnQlDQyrNka98wZ.jpg"}],"team_member_count":5,"ai_enabled":false,"starter_questions":[],"require_prechat":true,"prechat_fields":["name","email"],"offline_message":null,"realtime":{"key":"5363073573875789236c","cluster":"ap2","auth_endpoint":"https://wisperbot.com/widget/v1/broadcasting/auth","cdn_url":"https://js.pusher.com/8.5.0/pusher.min.js"},"api_base":"https://wisperbot.com"} };

  var _rules = {"mode":"all","pages":[]};
  // A page entry is a path ("/pricing"), a path with * ("/blog/*") or a full
  // URL; the query string, the fragment and a trailing slash are ignored.
  function _matches(entry) {
    var p = String(entry || '').trim().toLowerCase();
    if (!p) return false;
    var host = '';
    var m = p.match(/^https?:\/\/([^\/?#]+)(.*)$/);
    if (m) { host = m[1].replace(/^www\./, ''); p = m[2] || '/'; }
    p = p.split('#')[0].split('?')[0];
    if (p.charAt(0) !== '/') p = '/' + p;
    if (host && host !== (window.location.hostname || '').toLowerCase().replace(/^www\./, '')) return false;
    var trim = function (s) { return s.length > 1 ? s.replace(/\/+$/, '') : s; };
    // "*" matches anything; the parts between stars must appear in order.
    var parts = trim(p).split('*');
    var path = trim((window.location.pathname || '/').toLowerCase());
    if (parts.length === 1) return parts[0] === path;
    // "/blog/*" also covers "/blog" itself.
    if (parts.length === 2 && parts[1] === '' && trim(parts[0]) === path) return true;
    if (path.indexOf(parts[0]) !== 0) return false;
    var pos = parts[0].length;
    for (var i = 1; i < parts.length - 1; i++) {
      var at = path.indexOf(parts[i], pos);
      if (at < 0) return false;
      pos = at + parts[i].length;
    }
    var last = parts[parts.length - 1];
    return path.length - last.length >= pos && path.slice(path.length - last.length) === last;
  }
  window.__WB_CHAT_PAGE_OK__ = function () {
    if (_rules.mode === 'all' || !_rules.pages.length) return true;
    var hit = false;
    for (var i = 0; i < _rules.pages.length; i++) { if (_matches(_rules.pages[i])) { hit = true; break; } }
    return _rules.mode === 'only' ? hit : !hit;
  };

  function _load() {
    if (window.__WB_CHAT_BUNDLE_ADDED__) return;
    window.__WB_CHAT_BUNDLE_ADDED__ = true;
    var s = document.createElement('script');
    s.src = "https:\/\/wisperbot.com\/widget\/wisperbot-chat-widget.js?v=0639c72ebe96";
    s.async = true;
    s.defer = true;
    (document.head || document.documentElement).appendChild(s);
  }

  if (_rules.mode !== 'all') {
    // Single-page sites change the URL without reloading: tell the widget.
    var _notify = function () { try { window.dispatchEvent(new Event('wb:locationchange')); } catch (e) {} };
    ['pushState', 'replaceState'].forEach(function (name) {
      var original = history[name];
      if (typeof original !== 'function') return;
      history[name] = function () { var result = original.apply(this, arguments); _notify(); return result; };
    });
    window.addEventListener('popstate', _notify);
    window.addEventListener('hashchange', _notify);
    window.addEventListener('wb:locationchange', function () { if (window.__WB_CHAT_PAGE_OK__()) _load(); });
  }
  if (window.__WB_CHAT_PAGE_OK__()) _load();
})();