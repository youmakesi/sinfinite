





(function () {
  var HELP_TIPS = {
    stopUploadBtn: "Sends up to 12 of your photos in one batch — they become the frames that auto-cycle while the song plays.",
    stopPicBtn: "Dreams up one AI picture and drops it onto the current frame — repeat for each frame you want AI-made.",
    stopAvatarBtn: "Drives the frame array with Avatar morph orbs — stretchy blobs parked on your photo.",
    stopMascotBtn: "Drives the frame array with the Mascot visor + glow boxes instead of orbs.",
    stopAudioBtn: "Loads your own track — frames step to its timer and beats instead of the bundled song.",
    stopFrameAudioBtn: "Puts one audio clip on the current frame. Empty frames keep playing the last clip until a new one.",
    stopStepInput: "Seconds between frame pops — try 1.00 for a fast flip, 15.00 for slow.",
    stopBeatBtn: "Snaps frame steps to the song's bass kicks instead of the steady timer.",
    stopLockBtn: "Locks this frame's guides — stepping away and back restores exactly these positions.",
    stopAlignBtn: "Lets you drag the photo itself under the parked indicators (pinch to zoom), one frame at a time.",
    stopAlignResetBtn: "Recenters this frame's photo under the indicators.",
    stopFinishBtn: "Saves everything — frames, pace, beat and points — to history and goes back to Main.",
    picFrameAvatarBtn: "Drives this frame with Avatar morph orbs — the frame remembers it and flips the suite back on automatically.",
    picFrameMascotBtn: "Drives this frame with the Mascot visor + glow boxes — the frame remembers it and flips the suite back on automatically.",
    picFrameEditBtn: "Opens this frame in the calibrator to park its points — menu Back walks straight back to this frame deck.",
    picAvatarBtn: "Switches the editor to Avatar morph orbs — stretchy blobs parked on the photo.",
    picMascotBtn: "Switches the editor to the Mascot visor + glow boxes instead of orbs.",
    aiEditBtn: "Opens this picture in the calibrator editor — park the orbs / visor boxes, then Sing.",
    "gemini-try-voice": "Auditions the currently lit Gemini voice using a pre-recorded studio sample—zero API calls or key required—and drives live lip-sync on your Avatar or Mascot so you can test mouth fit before recording.",
    geminiDemoF: "Previews the Avatar intro with the female Gemini voice — zero key, face lip-syncs.",
    geminiDemoM: "Previews the Mascot intro with the male Gemini voice — zero key, face lip-syncs.",
    "gemini-key-input": 'Need a free key? Open <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" style="color:#6ea8fe;text-decoration:underline;">Google AI Studio API Keys</a>, click <b>Create API key</b>, and paste it here (no billing required). Your key stays saved only in this browser and is never sent anywhere except Google’s API.',
    geminiUnlockBtn: "Flips this card to connect a free Google AI Studio key (stored only in your browser). Unlocks 7 studio-grade Gemini voices (`Aoede`, `Leda`, `Zephyr`, `Kore`, `Puck`, `Charon`, `Fenrir`) with live lip-sync and MP4 recording.",
    chatMissingBtn: "Flips this card to show quick steps for installing extra built-in system voices on Android, Windows, or Apple devices—no API key needed.",
    geminiPadVoice: "Tap any pad to select that Gemini voice. <b>Pro Voice-Directing Tip:</b> Unlike basic robot readers, Gemini voices act out stage directions and delivery cues! Try prompting or pasting lines with pacing, emotion, or character notes—like [whispering], [excited], ‘Say this like a 1940s radio host’, or ‘Read with a slight head cold’—and use ellipses (...) or em-dashes (—) for dramatic studio pauses.",
    synthPadVoice: "Instant zero-key device and retro synth voices. <b>Tip:</b> Use commas, periods, and exclamation marks to control rhythm and emphasis—short punchy sentences give the tightest lip-sync on fast lines."
  };
  var HELP_TIP_GROUPS = [
    { sel: '#geminiPadGrid .daw-pad[data-gvoice]', key: "geminiPadVoice" },
    { sel: '#chatVoiceGrid .daw-pad[data-voice^="gemini-"]', key: "geminiPadVoice" },
    { sel: '#chatVoiceGrid .daw-pad[data-voice]:not([data-voice^="gemini-"]):not([data-device-pad])', key: "synthPadVoice" }
  ];
  var tip = null, pinnedBadge = null, lastTouch = 0;
  function ensureTip() {
    if (tip) return tip;
    tip = document.createElement("div");
    tip.id = "helpTip";
    tip.hidden = true;
    tip.setAttribute("role", "status");
    try { tip.addEventListener("click", function (e) { try { e.stopPropagation(); } catch (eS) {} }); } catch (eL) {}
    document.body.appendChild(tip);
    return tip;
  }
  function placeTip(badge) {
    var t = ensureTip();
    t.style.visibility = "hidden";
    t.style.left = "0px";
    t.style.top = "0px";
    t.hidden = false;
    var r = badge.getBoundingClientRect();
    var tw = t.offsetWidth, th = t.offsetHeight;
    var left = r.left + (r.width / 2) - (tw / 2);
    left = Math.max(12, Math.min(left, window.innerWidth - tw - 12));
    var top = r.bottom + 8;
    if (top + th > window.innerHeight - 12) top = r.top - th - 8;
    if (top < 12) top = 12;
    t.style.left = Math.round(left) + "px";
    t.style.top = Math.round(top) + "px";
    t.style.visibility = "";
  }
  function showTip(badge) {
    var t = ensureTip();
    var html = "";
    try { html = HELP_TIPS[badge.dataset.helpFor] || ""; } catch (e) { html = ""; }
    try { if (/<a[\s>]/i.test(html)) t.innerHTML = html; else t.textContent = html; } catch (e2) { try { t.textContent = ""; } catch (e3) {} }
    placeTip(badge);
  }
  function hideTip() { if (tip) tip.hidden = true; pinnedBadge = null; }
  function toggleBadge(badge) {
    if (pinnedBadge === badge && tip && !tip.hidden) { hideTip(); return; }
    pinnedBadge = badge;
    showTip(badge);
    try { var pw = badge ? badge.parentNode : null; var pd = pw ? pw.querySelector(".daw-pad") : null; if (!pd && badge && badge.closest) { try { var w2 = badge.closest(".hasHelp"); pd = w2 ? w2.querySelector(".daw-pad") : null; } catch (eW2) {} } if (pd && typeof pd.click === "function") pd.click(); } catch (eF) {}
  }
  function attachOne(id) {
    var b = document.getElementById(id);
    if (!b || b.dataset.helpAttached) return;
    b.dataset.helpAttached = "1";
    var wrap = document.createElement("span");
    wrap.className = "hasHelp";
    try { b.parentNode.insertBefore(wrap, b); } catch (e) { return; }
    wrap.appendChild(b);
    
    
    
    
    
    
    
    
    
    
    
    var orb = document.createElement("span");
    orb.className = "helpOrb";
    orb.textContent = "❔";
    orb.title = "What does this do?";
    orb.setAttribute("role", "button");
    orb.setAttribute("tabindex", "0");
    var label = "";
    try { label = ((b.textContent || b.value || "") + "").trim().slice(0, 40) || id; } catch (eL) { label = id; }
    orb.setAttribute("aria-label", "What does the " + label + " control do?");
    orb.dataset.helpFor = id;
    orb.addEventListener("touchstart", function (e) {
      try { e.preventDefault(); } catch (eP) {}
      try { e.stopPropagation(); } catch (eS) {}
      lastTouch = Date.now();
      toggleBadge(orb);
    }, { passive: false });
    orb.addEventListener("click", function (e) {
      try { e.preventDefault(); } catch (eP) {}
      try { e.stopPropagation(); } catch (eS) {}
      if (Date.now() - lastTouch < 600) return;
      toggleBadge(orb);
    });
    orb.addEventListener("keydown", function (e) {
      try {
        if (e && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          e.stopPropagation();
          toggleBadge(orb);
        }
      } catch (eK) {}
    });
    orb.addEventListener("mouseenter", function () { if (!pinnedBadge) showTip(orb); });
    orb.addEventListener("mouseleave", function () { if (!pinnedBadge && tip) tip.hidden = true; });
    wrap.appendChild(orb);
  }
  function attachGroups() {
    var groups = [];
    try { groups = HELP_TIP_GROUPS || []; } catch (e) { groups = []; }
    for (var g = 0; g < groups.length; g++) {
      var els = null;
      try { els = document.querySelectorAll(groups[g].sel); } catch (eQ) { els = null; }
      if (!els) continue;
      for (var i = 0; i < els.length; i++) {
        (function (el, key) {
          try {
            if (!el || el.dataset.helpAttached) return;
            if (!key || !HELP_TIPS[key]) return;
            el.dataset.helpAttached = "1";
            var wrap = document.createElement("span");
            wrap.className = "hasHelp";
            try { el.parentNode.insertBefore(wrap, el); } catch (eI) { return; }
            wrap.appendChild(el);
            var orb = document.createElement("span");
            orb.className = "helpOrb";
            orb.textContent = "❔";
            orb.title = "What does this do?";
            orb.setAttribute("role", "button");
            orb.setAttribute("tabindex", "0");
            var label = "";
            try { label = ((el.textContent || "") + "").trim().split("\n")[0].slice(0, 40) || key; } catch (eL) { label = key; }
            orb.setAttribute("aria-label", "What does the " + label + " control do?");
            orb.dataset.helpFor = key;
            orb.addEventListener("touchstart", function (e) {
              try { e.preventDefault(); } catch (eP) {}
              try { e.stopPropagation(); } catch (eS) {}
              lastTouch = Date.now();
              toggleBadge(orb);
            }, { passive: false });
            orb.addEventListener("click", function (e) {
              try { e.preventDefault(); } catch (eP2) {}
              try { e.stopPropagation(); } catch (eS2) {}
              if (Date.now() - lastTouch < 600) return;
              toggleBadge(orb);
            });
            orb.addEventListener("keydown", function (e) {
              try {
                if (e && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleBadge(orb);
                }
              } catch (eK) {}
            });
            orb.addEventListener("mouseenter", function () { if (!pinnedBadge) showTip(orb); });
            orb.addEventListener("mouseleave", function () { if (!pinnedBadge && tip) tip.hidden = true; });
            wrap.appendChild(orb);
          } catch (eO) {}
        })(els[i], groups[g].key);
      }
    }
  }
  function attachHelpBadges() {
    ensureTip();
    try { Object.keys(HELP_TIPS).forEach(attachOne); } catch (e) {}
    try { attachGroups(); } catch (eG) {}
  }
  try { attachHelpBadges(); } catch (e) {}
  
  
  
  try {
    var beatBtn = document.getElementById("stopBeatBtn");
    if (beatBtn && typeof MutationObserver !== "undefined") {
      var syncBeatLed = function () {
        try { beatBtn.classList.toggle("on", /:\s*on\b/i.test(beatBtn.textContent || "")); } catch (e) {}
      };
      try { syncBeatLed(); } catch (e0) {}
      try { new MutationObserver(syncBeatLed).observe(beatBtn, { childList: true, characterData: true, subtree: true }); } catch (e1) {}
    }
  } catch (eBO) {}
  try { window.attachHelpBadges = attachHelpBadges; } catch (eW) {}
  try {
    document.addEventListener("pointerdown", function (e) {
      if (!tip || tip.hidden) return;
      var t = e.target;
      try {
        if (t && (t.closest("#helpTip") || t.closest(".helpOrb"))) return;
      } catch (eC) {}
      hideTip();
    }, true);
    window.addEventListener("scroll", function () { if (tip && !tip.hidden && pinnedBadge) hideTip(); }, { passive: true, capture: true });
    window.addEventListener("resize", function () { if (tip) tip.hidden = true; pinnedBadge = null; });
    document.addEventListener("keydown", function (e) { if (e && e.key === "Escape") hideTip(); });
  } catch (eL) {}
})();

