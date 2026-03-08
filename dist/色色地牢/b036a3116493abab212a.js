(function() {
  var CSS = [ "*{box-sizing:border-box}", ":root{--ornate-dark:#3d2b1f;--ornate-gold:#c9a227;--ornate-gold-rgb:201,162,39;--ap-glow:#d2691e;--ap-orange:#e65100}", "html,body{margin:0;padding:0;height:100%;font-family:sans-serif;font-size:14px;color:#3d3529;background:#2a1f15}", ".game-frame.ornate-frame{position:relative;display:flex;flex-direction:column;min-height:100vh;margin:15px;background:linear-gradient(135deg,#4a3728 0%,#2d1f14 50%,#4a3728 100%);border:3px solid var(--ornate-dark);box-shadow:0 0 0 1px var(--ornate-gold),0 0 0 4px var(--ornate-dark),0 0 0 5px var(--ornate-gold),0 0 20px rgba(0,0,0,.7),inset 0 0 40px rgba(0,0,0,.4);padding:18px}", '.game-frame.ornate-frame::before{content:"";position:absolute;top:8px;left:8px;right:8px;bottom:8px;border:1px solid rgba(201,162,39,.25);pointer-events:none}', ".corner-ornament{position:absolute;width:50px;height:50px;pointer-events:none;z-index:10}.corner-ornament svg{width:100%;height:100%;fill:var(--ornate-gold);filter:drop-shadow(0 0 2px rgba(201,162,39,.4))}.corner-tl{top:-3px;left:-3px}.corner-tr{top:-3px;right:-3px;transform:scaleX(-1)}.corner-bl{bottom:-3px;left:-3px;transform:scaleY(-1)}.corner-br{bottom:-3px;right:-3px;transform:scale(-1,-1)}", ".edge-decoration{position:absolute;background:linear-gradient(90deg,transparent,var(--ornate-gold),transparent);height:1px;pointer-events:none}.edge-top{top:15px;left:55px;right:55px}.edge-bottom{bottom:15px;left:55px;right:55px}.edge-decoration.vertical{width:1px;height:auto;background:linear-gradient(180deg,transparent,var(--ornate-gold),transparent)}.edge-left{left:15px;top:55px;bottom:55px}.edge-right{right:15px;top:55px;bottom:55px}", '.game-inner{display:flex;flex:1;min-height:0;min-width:0;background:#e4d5b7;background-image:url("https://www.transparenttextures.com/patterns/paper-fibers.png")}', ".sidebar{position:relative;width:100px;min-width:100px;background:transparent;border:none;border-right:2px solid var(--ornate-dark);display:flex;flex-direction:column;justify-content:center;align-items:center;padding:12px 0}", ".sidebar-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px;align-items:center}", ".sidebar-btn{width:72px;height:72px;padding:0;border:2px solid #000;border-radius:12px;background:rgba(228,213,183,.9);color:#1a150e;font-size:13px;font-weight:bold;cursor:pointer;transition:transform .35s cubic-bezier(0.34,1.2,0.64,1),background .3s ease,box-shadow .35s cubic-bezier(0.34,1.2,0.64,1),border-color .25s ease,border-width .25s ease,color .25s ease;display:flex;flex-direction:column;align-items:center;justify-content:stretch;overflow:hidden;outline:none}", ".sidebar-btn-icon{flex:0 0 80%;width:100%;display:flex;align-items:center;justify-content:center;min-height:0}.sidebar-btn-icon svg{width:28px;height:28px;flex-shrink:0;stroke:currentColor}", ".sidebar-btn-label{flex:0 0 20%;display:flex;align-items:center;justify-content:center;font-size:11px;line-height:1.2;text-align:center;white-space:nowrap}", ".sidebar-btn:hover{border-color:#000;background:rgba(200,185,165,.95);box-shadow:0 2px 8px rgba(0,0,0,.25);transform:translateX(4px)}", ".sidebar-btn:active{transform:translateX(4px) scale(.96);box-shadow:0 1px 4px rgba(0,0,0,.3)}", ".sidebar-btn.active{border:4px solid var(--ornate-gold);background:#0a0806;color:#f0e6d0;box-shadow:0 0 12px rgba(var(--ornate-gold-rgb),.7),0 0 24px rgba(var(--ornate-gold-rgb),.4),inset 0 0 20px rgba(0,0,0,.6),inset 0 0 0 2px rgba(var(--ornate-gold-rgb),.25);transform:translateX(12px) scale(1.08)}", ".sidebar-btn.active:hover{border-color:var(--ornate-gold);background:#151210;box-shadow:0 0 16px rgba(var(--ornate-gold-rgb),.85),0 0 32px rgba(var(--ornate-gold-rgb),.5),inset 0 0 24px rgba(0,0,0,.65),inset 0 0 0 2px rgba(var(--ornate-gold-rgb),.35);transform:translateX(12px) scale(1.1)}", ".sidebar-btn.active:active{transform:translateX(12px) scale(1.04)}", ".battle-area{flex:1;display:flex;gap:24px;padding:24px;align-items:stretch;justify-content:center;min-width:0}", ".side{flex:1;max-width:50%;display:flex;flex-direction:column;background:#ddd5c8;border:3px solid #5c4a3a;border-radius:12px;padding:16px;box-shadow:inset 0 0 0 1px #8b7355}", ".side-label{font-weight:bold;font-size:16px;margin-bottom:12px;color:#3d3529;text-align:center}", ".side-ally .side-label{color:#2a5a2a}", ".side-enemy .side-label{color:#6b2a2a}", ".slots-grid{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr 1fr;gap:12px;flex:1;min-height:120px}", ".slot{border:2px solid #5c4a3a;border-radius:10px;background:#c4b8a8;display:flex;align-items:center;justify-content:center;font-size:13px;color:#3d3529;min-height:80px;cursor:default;transition:background .15s,border-color .15s}", ".slot-char:has(.slot-char-portrait){align-items:stretch;justify-content:flex-start;padding:10px 10px 10px 10px;text-align:left}", ".slot-char .slot-char-portrait{width:50%;flex:0 0 50%;min-width:0;aspect-ratio:1;overflow:hidden;border-radius:8px;border:2px solid #5c4a3a;background:#b8ab9a;display:flex;align-items:center;justify-content:center}", ".slot-char .slot-char-portrait img{width:100%;height:100%;object-fit:cover;display:block}", ".slot-char .slot-char-info{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:6px 0 0 8px;gap:6px;position:relative}", ".slot-char .slot-char-name{font-weight:bold;font-size:14px;color:#1a150e;line-height:1.2;text-align:center;width:100%;font-family:sans-serif}", ".slot-char .slot-char-level{font-size:11px;color:#5c4a3a;text-align:center;width:100%;line-height:1.2}", ".slot-char .slot-char-bar{position:relative;width:100%;height:18px;border-radius:999px;border:1.5px solid #3d2b1f;overflow:hidden;flex-shrink:0}", ".slot-char .slot-char-bar-fill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;transition:width .2s ease}", ".slot-char .slot-char-bar-text{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:bold;color:#fff;text-shadow:0 0 1px #000;pointer-events:none;z-index:1}", ".slot-char .slot-char-hp .slot-char-bar-fill{background:#c83c3c}.slot-char .slot-char-hp{background:rgba(0,0,0,.12)}", ".slot-char .slot-char-exp .slot-char-bar-fill{background:#2d8a4e}.slot-char .slot-char-exp{background:rgba(0,0,0,.08)}", ".slot-char .slot-char-exp .slot-char-bar-text{color:#1a150e;text-shadow:none}", ".slot-char .slot-char-ap{position:absolute;right:0;bottom:0;display:flex;align-items:center;gap:4px;font-size:10px;font-weight:bold;color:var(--ap-orange)}", ".slot-char .slot-char-ap-icon{display:flex;align-items:center;justify-content:center}.slot-char .slot-char-ap-icon svg{width:14px;height:14px;stroke:var(--ap-orange)}", ".slot-char .slot-char-ap-text{color:var(--ap-orange)}", ".slot-char,.slot-summon,.slot-enemy{background:#ddd5c8}", ".view-container{display:flex;flex:1;flex-direction:column;min-height:0;min-width:0;overflow:hidden;position:relative}", ".view-battle{display:flex;flex:1;min-height:0;flex-direction:column}", ".view-story{position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;min-height:0;align-items:stretch;justify-content:center;padding:24px}", ".view-story[hidden]{display:none}", '.story-box{flex:1;min-height:400px;min-width:0;border-radius:16px;background:#e4d5b7;background-image:url("https://www.transparenttextures.com/patterns/paper-fibers.png");border:2px solid #5c4d10;box-shadow:0 4px 20px rgba(0,0,0,.2);display:flex;flex-direction:column;overflow:hidden;animation:storySlideIn .15s ease-out}', "@keyframes storySlideIn{from{transform:translateX(-100%)}to{transform:translateX(0)}}", ".story-box.story-box-exit{animation:storySlideOut .15s ease-in forwards}", "@keyframes storySlideOut{from{transform:translateX(0)}to{transform:translateX(-100%)}}", ".story-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:8px 12px;border-bottom:1px solid rgba(92,77,16,.3);background:rgba(0,0,0,.04);flex-shrink:0}", ".story-toolbar-label{font-size:11px;font-weight:bold;color:#5c4d10;margin-right:4px}", ".story-side-btn{height:32px;padding:0 12px;border:2px solid #8b7320;border-radius:8px;background:#1a150e;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#e4d5b7;font-size:11px;font-weight:bold;transition:transform .2s,box-shadow .2s}", ".story-side-btn:hover{transform:scale(1.05);box-shadow:0 0 10px #d2691e}", ".story-side-btn.active{border-color:var(--ornate-gold);box-shadow:0 0 8px rgba(var(--ornate-gold-rgb),.5)}", ".story-content{padding:20px 25px;line-height:1.25;text-align:justify;overflow-y:auto;flex:1;min-height:0}", ".story-content::-webkit-scrollbar{width:8px}.story-content::-webkit-scrollbar-track{background:rgba(0,0,0,.05);border-radius:4px}.story-content::-webkit-scrollbar-thumb{background:#8b7320;border-radius:4px}", ".story-content.font-small{font-size:14px}.story-content.font-medium{font-size:16px}.story-content.font-large{font-size:19px}", '.story-content.font-kaiti{font-family:"Kaiti","STKaiti","楷体",serif}.story-content.font-songti{font-family:"Songti","STSong","宋体",serif}.story-content.font-heiti{font-family:"Heiti","STHeiti","黑体",sans-serif}.story-content.font-fangsong{font-family:"FangSong","STFangsong","仿宋",serif}.story-content.font-yahei{font-family:"Microsoft YaHei","微软雅黑",sans-serif}', ".view-settings{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;min-height:0;align-items:stretch;justify-content:center;padding:24px}", ".view-settings[hidden]{display:none}", '.settings-box{flex:1;min-height:400px;min-width:0;border-radius:16px;background:#e4d5b7;background-image:url("https://www.transparenttextures.com/patterns/paper-fibers.png");border:2px solid #5c4d10;box-shadow:0 4px 20px rgba(0,0,0,.2);display:flex;flex-direction:column;overflow:hidden;animation:storySlideIn .15s ease-out}', ".settings-box.settings-box-exit{animation:storySlideOut .15s ease-in forwards}", ".settings-inner{padding:24px;overflow-y:auto;flex:1;min-height:0}", ".settings-title{margin:0 0 20px;font-size:18px;color:#3d2b1f;text-align:center;border-bottom:1px solid rgba(92,77,16,.35);padding-bottom:12px}", ".settings-section{margin-bottom:18px}", ".settings-label{display:block;font-size:12px;font-weight:bold;color:#5c4d10;margin-bottom:8px}", ".settings-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}", ".settings-close{display:block;width:100%;margin-top:20px;padding:10px 16px;border:2px solid #8b7320;border-radius:8px;background:#1a150e;color:#e4d5b7;font-size:14px;font-weight:bold;cursor:pointer;transition:transform .2s,box-shadow .2s}", ".settings-close:hover{transform:scale(1.02);box-shadow:0 0 12px #d2691e}", ".character-panel{position:absolute;left:100%;top:50%;transform:translateY(-50%);margin-left:8px;z-index:20;animation:characterPanelIn .15s ease-out}", ".character-panel[hidden]{display:none}", "@keyframes characterPanelIn{from{opacity:0;transform:translateY(-50%) translateX(-8px)}to{opacity:1;transform:translateY(-50%) translateX(0)}}", '.character-panel-inner{background:#e4d5b7;background-image:url("https://www.transparenttextures.com/patterns/paper-fibers.png");border:2px solid #5c4d10;border-radius:10px;box-shadow:0 4px 16px rgba(0,0,0,.25);padding:10px}', ".character-avatars{display:flex;flex-direction:column;gap:12px;width:72px}", ".character-avatar-slot{width:72px;height:72px;flex:0 0 72px;border-radius:12px;background:#c4b8a8;border:2px solid #8b7355;overflow:hidden;display:flex;align-items:center;justify-content:center;background-size:cover;background-position:center top;cursor:pointer}", ".character-detail-drawer{position:absolute;left:100px;top:0;bottom:0;width:min(420px,55vw);max-width:100%;overflow:hidden;z-index:25;pointer-events:none}", ".character-detail-drawer.open{pointer-events:auto}", '.character-detail-panel{width:100%;height:100%;background:#e4d5b7;background-image:url("https://www.transparenttextures.com/patterns/paper-fibers.png");border:2px solid #5c4d10;border-left:3px solid var(--ornate-dark);box-shadow:4px 0 24px rgba(0,0,0,.25);transform:translateX(-100%);transition:transform .35s cubic-bezier(0.19,1,0.22,1);overflow-y:auto;overflow-x:hidden}', ".character-detail-drawer.open .character-detail-panel{transform:translateX(0)}", ".character-detail-content{padding:16px;min-height:100%;box-sizing:border-box}", ".char-detail-grid{display:grid;grid-template-columns:minmax(0,200px) minmax(0,1fr) minmax(0,1fr);gap:12px}", ".char-detail-grid .col-base{display:flex;flex-direction:column;gap:8px}", ".char-detail-grid .portrait-xl{width:100%;aspect-ratio:2/3;max-height:320px;object-fit:cover;object-position:top center;border:4px solid #8b7320;border-radius:10px;box-shadow:0 8px 20px rgba(0,0,0,.3);flex-shrink:0}", ".char-detail-grid .char-name-box{font-size:1.4em;font-weight:bold;text-align:center;border-bottom:3px double #8b7320;padding-bottom:6px;color:#1a150e}", ".char-detail-grid .star-rating{display:flex;justify-content:center;align-items:flex-end;gap:4px;padding:6px 0}.char-detail-grid .star{width:20px;height:20px;color:#4a4a4a}.char-detail-grid .star.filled{color:#ffd700}", ".char-detail-grid .status-bars{background:rgba(0,0,0,.06);padding:10px;border-radius:8px;border:1px solid rgba(0,0,0,.1)}", ".char-detail-grid .bar-row{display:flex;align-items:center;gap:6px;margin-bottom:8px}.char-detail-grid .bar-row:last-child{margin-bottom:0}", ".char-detail-grid .bar-label{font-size:12px;font-weight:bold;color:#4a3c1a;min-width:28px;text-align:center}", ".char-detail-grid .bar-wrap{flex:1;height:20px;background:#111;border-radius:10px;position:relative;overflow:hidden;border:1px solid #000}", ".char-detail-grid .bar-fill{height:100%;transition:width .3s ease}.char-detail-grid .bar-text{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:11px;color:#fff;font-weight:bold;text-shadow:0 0 1px #000;z-index:1}", ".char-detail-grid .detail-block{background:rgba(255,255,255,.35);border:1px solid rgba(139,115,32,.25);border-radius:8px;padding:12px 14px}", ".char-detail-grid .block-title{font-size:14px;font-weight:bold;color:#5c4d10;border-bottom:2px solid rgba(139,115,32,.3);padding-bottom:6px;margin-bottom:10px;display:flex;align-items:center;gap:6px}", ".char-detail-grid .attr-list{display:grid;grid-template-columns:1fr 1fr;gap:6px}.char-detail-grid .attr-row{display:flex;justify-content:space-between;align-items:center;padding:5px 10px;background:rgba(255,255,255,.7);border:1px solid #8b7320;border-radius:5px;font-size:12px;font-weight:bold}", ".char-detail-grid .skill-slots,.char-detail-grid .relic-slots{display:flex;flex-direction:column;gap:6px}.char-detail-grid .skill-card,.char-detail-grid .relic-card{background:rgba(255,255,255,.5);border:1px solid #8b7320;padding:8px 10px;border-radius:5px}", ".char-detail-grid .skill-name,.char-detail-grid .relic-name{font-weight:bold;font-size:12px;color:#5c3a21;margin-bottom:4px}.char-detail-grid .skill-desc,.char-detail-grid .relic-effect{font-size:11px;color:#555;line-height:1.35}", ".char-detail-grid .buff-container{min-height:80px;background:rgba(0,0,0,.03);border:1px solid #8b7320;border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:6px}", ".char-detail-grid .buff-item{background:linear-gradient(to right,#fff,#fafaf5);border-left:4px solid #2d5a27;padding:6px 10px;border-radius:0 5px 5px 0;font-size:11px}.char-detail-grid .buff-name{font-weight:bold;color:#2d5a27}", ".char-detail-grid .col-stats,.char-detail-grid .col-extra{display:flex;flex-direction:column;gap:12px}", "@media (max-width:640px){.game-frame.ornate-frame{margin:6px;padding:8px}.game-inner{flex-direction:column}.sidebar{width:100%;min-width:unset;flex-direction:row;justify-content:center;border:none;border-right:none;border-bottom:2px solid var(--ornate-dark)}.sidebar-list{flex-direction:row;gap:10px}.sidebar-btn{width:56px;height:56px;border-radius:10px}.sidebar-btn-icon svg{width:22px;height:22px}.sidebar-btn-label{font-size:10px}.character-avatars{width:56px;gap:10px}.character-avatar-slot{width:56px;height:56px;flex:0 0 56px;border-radius:10px}.battle-area{flex-direction:column}.side{max-width:none}.slots-grid{min-height:100px}.slot{min-height:60px;font-size:12px}.corner-ornament{width:28px;height:28px}.edge-top,.edge-bottom{left:32px;right:32px}.edge-left,.edge-right{top:32px;bottom:32px}.view-story{padding:12px}.story-box{min-height:300px}.view-settings{padding:12px}.settings-box{min-height:300px}.story-side-btn{height:28px;padding:0 8px;font-size:10px}.character-detail-drawer{left:0;width:100%}.char-detail-grid{grid-template-columns:1fr}.char-detail-grid .portrait-xl{max-height:240px}.char-detail-grid .char-name-box{font-size:1.2em}.char-detail-grid .star{width:16px;height:16px}.char-detail-grid .bar-wrap{height:16px}.char-detail-grid .bar-text{font-size:10px}.char-detail-grid .attr-row,.char-detail-grid .skill-name,.char-detail-grid .relic-name{font-size:11px}.char-detail-grid .skill-desc,.char-detail-grid .relic-effect,.char-detail-grid .buff-item{font-size:10px}}" ].join("");
  function injectStyles() {
    var el = document.createElement("style");
    el.textContent = CSS;
    (document.head || document.documentElement).appendChild(el);
  }
  function initSidebar() {
    var gameInner = document.querySelector(".game-inner");
    var viewStory = document.getElementById("view-story");
    var storyBox = viewStory ? viewStory.querySelector(".story-box") : null;
    var characterPanel = document.getElementById("character-panel");
    var detailDrawer = document.getElementById("character-detail-drawer");
    var detailContent = document.getElementById("character-detail-content");
    var openDetailAvatarIndex = 0;
    var STORY_EXIT_MS = 150;
    function closeDetailDrawer() {
      openDetailAvatarIndex = 0;
      if (detailDrawer) {
        detailDrawer.classList.remove("open");
        detailDrawer.setAttribute("aria-hidden", "true");
      }
    }
    function renderStarRating(level) {
      var lv = parseInt(level, 10) || 1;
      var stars = [ {
        size: "small",
        filled: false
      }, {
        size: "small",
        filled: false
      }, {
        size: "large",
        filled: false
      }, {
        size: "small",
        filled: false
      }, {
        size: "small",
        filled: false
      } ];
      if (lv >= 1) stars[0].filled = true;
      if (lv >= 2) stars[1].filled = true;
      if (lv >= 3) stars[3].filled = true;
      if (lv >= 4) stars[4].filled = true;
      if (lv >= 5) stars[2].filled = true;
      return '<div class="star-rating">' + stars.map(function(s) {
        return '<span class="star ' + s.size + " " + (s.filled ? "filled" : "") + '" aria-hidden="true">★</span>';
      }).join("") + "</div>";
    }
    function buildDetailContent(slotIndex) {
      var slot = document.querySelector('.slot[data-slot="ally-char-' + slotIndex + '"]');
      var name = "角色" + slotIndex;
      var level = 1;
      var hp = 100;
      var maxHp = 100;
      var exp = 0;
      var maxExp = 100;
      var ap = 10;
      var portraitSrc = "";
      if (slot) {
        var nameEl = slot.querySelector(".slot-char-name");
        if (nameEl) name = nameEl.textContent.trim() || name;
        var lvEl = slot.querySelector(".slot-char-level");
        if (lvEl) level = parseInt((lvEl.textContent || "").replace(/\D/g, ""), 10) || 1;
        var hpBar = slot.querySelector(".slot-char-hp .slot-char-bar-text");
        if (hpBar) {
          var parts = hpBar.textContent.trim().split("/");
          hp = parseInt(parts[0], 10) || 0;
          maxHp = parseInt(parts[1], 10) || 100;
        }
        var expBar = slot.querySelector(".slot-char-exp .slot-char-bar-text");
        if (expBar) {
          var ep = expBar.textContent.trim().split("/");
          exp = parseInt(ep[0], 10) || 0;
          maxExp = parseInt(ep[1], 10) || 100;
        }
        var apEl = slot.querySelector(".slot-char-ap-value");
        if (apEl) ap = parseInt(apEl.textContent.trim(), 10) || 0;
        var img = slot.querySelector(".slot-char-portrait img");
        if (img && img.src) portraitSrc = img.src;
      }
      var expPct = maxExp > 0 ? Math.min(100, exp / maxExp * 100) : 0;
      var hpPct = maxHp > 0 ? Math.min(100, hp / maxHp * 100) : 0;
      var starsHtml = renderStarRating(level);
      var attrLabels = {
        Str: "力量",
        Agi: "敏捷",
        Int: "智力",
        Sta: "耐力",
        Def: "防御",
        Luk: "幸运",
        Cha: "魅力",
        ap: "行动力"
      };
      var attrs = {
        Str: 2,
        Agi: 8,
        Int: 14,
        Sta: 8,
        Def: 4,
        Luk: 8,
        Cha: 6,
        ap
      };
      if (slotIndex !== 1) {
        attrs = {
          Str: "—",
          Agi: "—",
          Int: "—",
          Sta: "—",
          Def: "—",
          Luk: "—",
          Cha: "—",
          ap
        };
      }
      var attrHtml = "";
      [ "Str", "Agi", "Int", "Sta", "Def", "Luk", "Cha", "ap" ].forEach(function(k) {
        var v = attrs[k];
        attrHtml += '<div class="attr-row"><span>' + attrLabels[k] + "</span><span>" + v + "</span></div>";
      });
      var skillsHtml = '<div class="skill-card"><div class="skill-name">未习得</div><div class="skill-desc">—</div></div>';
      var relicsHtml = '<div class="relic-card"><div class="relic-name">空</div><div class="relic-effect">—</div></div><div class="relic-card"><div class="relic-name">空</div><div class="relic-effect">—</div></div>';
      var buffsHtml = '<div style="color:#888;font-size:12px;text-align:center;padding:15px">暂无状态效果</div>';
      var portraitImg = portraitSrc ? '<img src="' + portraitSrc + '" alt="" class="portrait-xl">' : '<div class="portrait-xl" style="background:#c4b8a8;display:flex;align-items:center;justify-content:center;color:#666">无立绘</div>';
      var html = '<div class="char-detail-grid">' + '<div class="col-base">' + portraitImg + '<div class="char-name-box">' + name + "</div>" + starsHtml + '<div class="status-bars">' + '<div class="bar-row"><span class="bar-label">HP</span><div class="bar-wrap"><div class="bar-text">' + hp + "/" + maxHp + '</div><div class="bar-fill" style="width:' + hpPct + '%;background:#b32424"></div></div></div>' + '<div class="bar-row"><span class="bar-label">EXP</span><div class="bar-wrap"><div class="bar-text">' + exp + "/" + maxExp + '</div><div class="bar-fill" style="width:' + expPct + '%;background:#2d5a27"></div></div></div>' + "</div>" + "</div>" + '<div class="col-stats">' + '<div class="detail-block"><div class="block-title">属性面板</div><div class="attr-list">' + attrHtml + "</div></div>" + '<div class="detail-block"><div class="block-title">战斗技能</div><div class="skill-slots">' + skillsHtml + "</div></div>" + "</div>" + '<div class="col-extra">' + '<div class="detail-block"><div class="block-title">装备遗物</div><div class="relic-slots">' + relicsHtml + "</div></div>" + '<div class="detail-block"><div class="block-title">状态效果</div><div class="buff-container">' + buffsHtml + "</div></div>" + "</div>" + "</div>";
      return html;
    }
    function openDetailDrawer(slotIndex) {
      if (!detailDrawer || !detailContent) return;
      openDetailAvatarIndex = slotIndex;
      detailContent.innerHTML = buildDetailContent(slotIndex);
      detailDrawer.classList.add("open");
      detailDrawer.setAttribute("aria-hidden", "false");
    }
    function toggleDetailDrawer(slotIndex) {
      if (openDetailAvatarIndex === slotIndex) {
        closeDetailDrawer();
      } else {
        openDetailDrawer(slotIndex);
      }
    }
    function syncCharacterPanel() {
      if (!characterPanel) return;
      for (var i = 1; i <= 4; i++) {
        var slot = document.querySelector('.slot[data-slot="ally-char-' + i + '"]');
        var panelSlot = document.querySelector('.character-avatar-slot[data-avatar="' + i + '"]');
        if (!panelSlot) continue;
        var img = slot ? slot.querySelector(".slot-char-portrait img") : null;
        var nameEl = slot ? slot.querySelector(".slot-char-name") : null;
        var name = nameEl ? nameEl.textContent.trim() : "";
        if (img && img.src) {
          panelSlot.style.backgroundImage = "url(" + img.src + ")";
          panelSlot.title = name || "角色" + i;
        } else {
          panelSlot.style.backgroundImage = "";
          panelSlot.title = "角色" + i;
        }
      }
    }
    function showCharacterPanel() {
      syncCharacterPanel();
      if (characterPanel) characterPanel.removeAttribute("hidden");
    }
    function hideCharacterPanel() {
      if (characterPanel) characterPanel.setAttribute("hidden", "");
      closeDetailDrawer();
    }
    function openSettings() {
      if (typeof window.openSettings === "function") window.openSettings();
    }
    function closeSettings() {
      if (typeof window.closeSettings === "function") window.closeSettings();
    }
    function exitStoryView(onDone) {
      if (!storyBox || !gameInner || !viewStory) {
        onDone();
        return;
      }
      storyBox.classList.add("story-box-exit");
      function onEnd() {
        storyBox.removeEventListener("animationend", onEnd);
        storyBox.classList.remove("story-box-exit");
        gameInner.classList.remove("mode-story");
        viewStory.setAttribute("hidden", "");
        onDone();
      }
      storyBox.addEventListener("animationend", onEnd);
      setTimeout(onEnd, STORY_EXIT_MS + 50);
    }
    $(".sidebar-btn").on("click", function() {
      var tab = $(this).attr("data-tab");
      var btn = $('.sidebar-btn[data-tab="' + tab + '"]');
      var wasActive = tab !== "switch" && btn.hasClass("active");
      $(".sidebar-btn").removeClass("active");
      if (tab !== "switch" && !wasActive) btn.addClass("active");
      console.info("[色色地牢] 切换到:", tab);
      if (tab === "switch") {
        closeSettings();
        hideCharacterPanel();
        var inStory = gameInner && gameInner.classList.contains("mode-story");
        if (inStory) exitStoryView(function() {}); else {
          if (storyBox) storyBox.classList.remove("story-box-exit");
          if (gameInner) gameInner.classList.add("mode-story");
          if (viewStory) viewStory.removeAttribute("hidden");
          if (typeof window.initStoryPanel === "function") window.initStoryPanel();
        }
      } else if (tab === "settings") {
        hideCharacterPanel();
        if (wasActive) closeSettings(); else {
          var inStory = gameInner && gameInner.classList.contains("mode-story");
          if (inStory) exitStoryView(openSettings); else openSettings();
        }
      } else {
        var inStory = gameInner && gameInner.classList.contains("mode-story");
        if (inStory) exitStoryView(function() {}); else {
          if (gameInner) gameInner.classList.remove("mode-story");
          if (viewStory) viewStory.setAttribute("hidden", "");
        }
        closeSettings();
        if (tab === "character" && !wasActive) showCharacterPanel(); else hideCharacterPanel();
      }
    });
    $(document).on("click", ".character-avatar-slot", function() {
      var avatar = $(this).attr("data-avatar");
      if (avatar) toggleDetailDrawer(parseInt(avatar, 10));
    });
  }
  function initBattle() {
    console.info("[色色地牢] 战斗界面已加载");
  }
  injectStyles();
  if (typeof $ !== "undefined") $(function() {
    initSidebar();
    initBattle();
  }); else document.addEventListener("DOMContentLoaded", function() {
    initSidebar();
    initBattle();
  });
})();