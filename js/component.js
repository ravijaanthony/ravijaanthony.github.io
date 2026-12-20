/* Component: profile helpers, lifecycle and the render view-model. */
(function (P) {
  "use strict";
  var TAB_HASH = { about: 0, experience: 1, work: 2, lab: 3, contact: 4, card: 5 };
  var HASH_TAB = { 0: "about", 1: "experience", 2: "work", 3: "lab", 4: "contact", 5: "card" };
  function tabFromHash() {
    var h = String((window.location && window.location.hash) || "")
      .replace(/^#\/?/, "")
      .toLowerCase();
    return Object.prototype.hasOwnProperty.call(TAB_HASH, h)
      ? TAB_HASH[h]
      : null;
  }
  function setTabHash(i) {
    try {
      var h = HASH_TAB[i];
      if (!h) return;
      if (window.history && window.history.replaceState)
        window.history.replaceState(null, "", "#" + h);
      else window.location.hash = h;
    } catch (e) {}
  }
  class Component extends P.DCLogic {
    profile() {
      return P.helpers.normalizeProfile(window.PROFILE);
    }

    audio() {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!this._ac) this._ac = new AC();
        return this._ac;
      } catch (e) {
        return null;
      }
    }

    click(freq, vol) {
      if ((this.state || {}).snd === false) return;
      try {
        const ac = this.audio();
        if (ac) {
          const play = () => {
            const t = ac.currentTime + 0.01;
            const o = ac.createOscillator();
            const g = ac.createGain();
            o.type = "triangle";
            o.frequency.setValueAtTime(freq, t);
            o.frequency.exponentialRampToValueAtTime(freq * 0.5, t + 0.05);
            g.gain.setValueAtTime(vol || 0.06, t);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
            o.connect(g);
            g.connect(ac.destination);
            o.start(t);
            o.stop(t + 0.08);
          };
          if (ac.state === "running") play();
          else {
            const r = ac.resume();
            if (r && r.then) r.then(play).catch(() => {});
            else play();
          }
        }
      } catch (e) {}
      try {
        if (navigator.vibrate) navigator.vibrate(8);
      } catch (e) {}
    }

    componentDidMount() {
      const unlockEvents = ["pointerdown", "touchend", "mousedown", "keydown"];
      this._unlock = () => {
        const ac = this.audio();
        try {
          if (ac && ac.state !== "running") ac.resume();
          if (ac) {
            const s = ac.createBufferSource();
            s.buffer = ac.createBuffer(1, 1, 22050);
            s.connect(ac.destination);
            s.start(0);
          }
        } catch (e) {}
        unlockEvents.forEach((n) =>
          document.removeEventListener(n, this._unlock, true),
        );
      };
      unlockEvents.forEach((n) =>
        document.addEventListener(n, this._unlock, true),
      );
      try {
        const P0 = this.profile();
        document.title = P0.name + (P0.role ? " · " + P0.role : "");
      } catch (e) {}
      this._onScroll = () => {
        if (!(this.state && this.state.scrolling))
          this.setState({ scrolling: true });
        clearTimeout(this._st);
        this._st = setTimeout(() => this.setState({ scrolling: false }), 1400);
      };
      document.addEventListener("scroll", this._onScroll, true);
      this._onHash = () => {
        var t = tabFromHash();
        if (t != null && t !== (this.state || {}).tab)
          this.setState({ tab: t });
      };
      window.addEventListener("hashchange", this._onHash);
    }

    componentWillUnmount() {
      ["pointerdown", "touchend", "mousedown", "keydown"].forEach((n) =>
        document.removeEventListener(n, this._unlock, true),
      );
      document.removeEventListener("scroll", this._onScroll, true);
      window.removeEventListener("hashchange", this._onHash);
      clearTimeout(this._st);
    }

    renderVals() {
      const ME = this.profile();
      const TPL =
        "data:image/svg+xml," +
        encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#EEF1F6"/><circle cx="200" cy="205" r="84" fill="#8E97A6"/><path d="M36 500c0-118 78-176 164-176s164 58 164 176z" fill="#8E97A6"/></svg>',
        );
      const tintOn = ME.tint !== false;
      const rawTintStrength = Number(ME.tintStrength);
      const tintStrength = tintOn
        ? Math.max(
            0,
            Math.min(1, Number.isFinite(rawTintStrength) ? rawTintStrength : 1),
          )
        : 0;
      const tintMix = (from, to) =>
        Math.round(from + (to - from) * tintStrength);
      const tintBg =
        "rgb(" +
        tintMix(243, 43) +
        ", " +
        tintMix(245, 75) +
        ", " +
        tintMix(248, 255) +
        ")";
      const ME2 = Object.assign({}, ME, {
        hasPhone: !!(ME.phone && String(ME.phone).replace(/\D/g, "")),
        waUrl: "https://wa.me/" + String(ME.phone || "").replace(/\D/g, ""),
        hasPhoto: !!(ME.photo && String(ME.photo).trim()),
        noPhoto: !(ME.photo && String(ME.photo).trim()),
        photo: (ME.photo && String(ME.photo).trim()) || TPL,
        photoPos: ME.photoPos || "50% 20%",
        imgFilter: tintOn
          ? "grayscale(1) contrast(.9) brightness(1.3)"
          : "none",
        imgBlend: tintOn ? "multiply" : "normal",
        tintBg: tintBg,
      });
      var initialTab = tabFromHash();
      const s = Object.assign(
        {
          tab: initialTab == null ? 0 : initialTab,
          proj: 0,
          sw: true,
          n: 3,
          seg: 1,
          copied: false,
          snd: true,
          open: false,
          view: "list",
          leaving: false,
          job: 0,
          jopen: false,
          jview: "list",
          jleaving: false,
          scrolling: false,
          flipped: false,
          fName: "",
          fRole: "",
          fCo: "",
          fType: 0,
          fTime: 1,
          fBud: "",
          fMail: "",
          fNote: "",
          fErr: false,
          fSent: false,
          dCopied: false,
        },
        this.state || {},
      );
      const H = P.helpers;
      const C = ME.content;
      const INK = H.colors.ink,
        MUTE = H.colors.mute,
        LIGHT = H.colors.light;
      const tOpts = H.typeOptions;
      const wOpts = H.timeOptions;
      const chipOf = H.chipOf;
      const draftText = H.draft(s);
      const PROJECTS = C.work.projects;
      const JOBS = C.about.roles;

      const mkSwap = (lk) => (now, later) => {
        if (s[lk]) return;
        this.click(300, 0.05);
        this.setState(Object.assign({ [lk]: true }, now));
        setTimeout(
          () => this.setState(Object.assign({ [lk]: false }, later)),
          360,
        );
      };
      const swap = mkSwap("leaving");
      const jswap = mkSwap("jleaving");
      const doClose = () => swap({ open: false }, { view: "list" });
      const doNext = () => swap({}, { proj: (s.proj + 1) % PROJECTS.length });
      const doJClose = () => jswap({ jopen: false }, { jview: "list" });
      const doJNext = () => jswap({}, { job: (s.job + 1) % JOBS.length });

      const works = PROJECTS.map((p, i) => {
        const art = H.artFor(i);
        const open = () => swap({ open: true, proj: i }, { view: "case" });
        return {
          n: String(i + 1).padStart(2, "0"),
          t: p.title,
          k: p.kind,
          hasKind: !!String(p.kind || "").trim(),
          bg: art.bg,
          sa: art.a,
          sb: art.b,
          sc: art.c,
          sel: i === s.proj,
          ink: i === s.proj ? INK : "#5B6472",
          nInk: i === s.proj ? "#2B4BFF" : "#5B6472",
          pick: () => {
            if (i !== s.proj) this.setState({ proj: i });
          },
          key: (e) => {
            if (e.target && e.target.closest && e.target.closest("a")) return;
            if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
              e.preventDefault();
              open();
            }
          },
          open: open,
        };
      });
      const p = PROJECTS[s.proj];
      const part = H.artFor(s.proj);
      const myRole = String(p.myRole || "").trim();
      const hasMyRole =
        myRole !== "" &&
        myRole !== "-" &&
        myRole !== "[Your role]" &&
        myRole !== "[My role]";
      const cur = {
        t: p.title,
        k: p.kind,
        hasKind: !!String(p.kind || "").trim(),
        bg: part.bg,
        sa: part.a,
        sb: part.b,
        sc: part.c,
        d: p.listSummary,
        l: p.listLearned,
        summary: p.summary,
        myRole: myRole,
        hasMyRole: hasMyRole,
        timeline: p.timeline,
        tools: p.tools,
        mainImage: p.mainImage,
        hasMainImage: !!p.mainImage,
        detailImages: p.detailImages,
        hasDetailImages: !!p.detailImages.length,
        type: p.type,
        problem: p.problem,
        action: p.action,
        result: p.result,
        learned: p.learned,
      };

      const jobs = JOBS.map((j, i) => ({
        y: j.period,
        r: j.title,
        c: j.company,
        sel: i === s.job,
        ink: i === s.job ? INK : "#5B6472",
        nInk: i === s.job ? "#2B4BFF" : "#5B6472",
        pick: () => {
          if (i !== s.job) this.setState({ job: i });
        },
        open: () => jswap({ jopen: true, job: i }, { jview: "case" }),
      }));
      const jj = JOBS[s.job];
      const jc = {
        y: jj.period,
        r: jj.title,
        c: jj.company,
        sum: jj.summary,
        outcome: jj.outcome,
        products: jj.products,
        commits: jj.commitments,
        tools: jj.tools,
      };

      const go = (i) => () => {
        if (i === 2 && s.tab === 2 && s.open) {
          doClose();
          return;
        }
        if (i === 1 && s.tab === 1 && s.jopen) {
          doJClose();
          return;
        }
        if (i !== s.tab) this.click(520, 0.05);
        this.setState({ tab: i });
        setTabHash(i);
      };
      const step = (d) => {
        const t = Math.max(0, Math.min(5, s.tab + d));
        if (t !== s.tab) {
          this.click(520, 0.05);
          this.setState({ tab: t });
        }
        setTabHash(t);
      };
      const isTab = (i) => s.tab === i;
      const lab = (i) => (s.tab - i) * 30 + "%";

      const segLabels = ["Day", "Week", "Month"];
      const seg = (i) => () => {
        if (i !== s.seg) this.click(440, 0.05);
        this.setState({ seg: i });
      };

      const flipCard = () => {
        this.click(480, 0.06);
        this.setState({ flipped: !s.flipped });
      };
      const reduceMotion = () => {
        try {
          return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        } catch (e) {
          return false;
        }
      };
      const tiltStr = () => {
        const c = this._ct || {};
        return (
          "rotateX(" +
          (c.rx || 0) +
          "deg) rotateY(" +
          (c.ry || 0) +
          "deg) scale(" +
          (c.p ? 0.97 : 1) +
          ")"
        );
      };
      const paintTilt = () => {
        const el = document.getElementById("card-tilt");
        if (el) el.style.transform = tiltStr();
      };

      return {
        c: C,
        shift: "-" + s.tab * 100 + "%",
        scCls: s.scrolling ? "is-scrolling" : "",
        tab: s.tab,
        gw0: lab(0),
        gw1: lab(1),
        gw2: lab(2),
        gw3: lab(3),
        gw4: lab(4),
        gw5: lab(5),
        go0: go(0),
        go1: go(1),
        go2: go(2),
        go3: go(3),
        go4: go(4),
        go5: go(5),
        c0: isTab(0) ? INK : MUTE,
        c1: isTab(1) ? INK : MUTE,
        c2: isTab(2) ? INK : MUTE,
        c3: isTab(3) ? INK : MUTE,
        c4: isTab(4) ? INK : MUTE,
        c5: isTab(5) ? INK : MUTE,
        r2: isTab(2) ? LIGHT : INK,
        r3: isTab(3) ? LIGHT : INK,
        r4: isTab(4) ? LIGHT : INK,
        cur0: isTab(0) ? "page" : "false",
        cur1: isTab(1) ? "page" : "false",
        cur2: isTab(2) ? "page" : "false",
        cur3: isTab(3) ? "page" : "false",
        cur4: isTab(4) ? "page" : "false",
        cur5: isTab(5) ? "page" : "false",
        workCount: PROJECTS.length,
        labCount: 3,

        works: works,
        cur: cur,
        headT: s.open || s.view === "case" ? p.title : "",
        headGithub: s.open || s.view === "case" ? p.github : "",
        hasHeadGithub: (s.open || s.view === "case") && !!p.github,
        headR: s.jopen || s.jview === "case" ? jj.title : "",
        headC: s.jopen || s.jview === "case" ? jj.company : "",
        showList: s.view === "list",
        showCase: s.view === "case",
        layerCls: s.leaving ? "lv" : "",
        case0: s.proj === 0,
        case1: s.proj === 1,
        case2: s.proj === 2,
        case3: s.proj === 3,
        caseX: s.proj >= 4,
        hY0: s.open ? "-115%" : "0%",
        hO0: s.open ? 0 : 1,
        hY1: s.open ? "0%" : "115%",
        hO1: s.open ? 1 : 0,
        hide0: s.open,
        hide1: !s.open,
        closeCase: doClose,
        nextCase: doNext,
        nextT: PROJECTS[(s.proj + 1) % PROJECTS.length].title,

        jobs: jobs,
        jc: jc,
        jshowList: s.jview === "list",
        jshowCase: s.jview === "case",
        jlayerCls: s.jleaving ? "lv" : "",
        jhY0: s.jopen ? "-115%" : "0%",
        jhO0: s.jopen ? 0 : 1,
        jhY1: s.jopen ? "0%" : "115%",
        jhO1: s.jopen ? 1 : 0,
        jhide0: s.jopen,
        jhide1: !s.jopen,
        closeJob: doJClose,
        nextJob: doJNext,
        nextJobT: JOBS[(s.job + 1) % JOBS.length].title,
        skills: C.about.skills,

        onWheel: (e) => {
          const now = Date.now();
          if (now - (this._wl || 0) < 900) return;
          if (
            Math.abs(e.deltaX) > 24 &&
            Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.2
          ) {
            this._wl = now;
            step(e.deltaX > 0 ? 1 : -1);
          }
        },
        onTS: (e) => {
          const t = e.touches && e.touches[0];
          this._tx = t ? [t.clientX, t.clientY] : null;
        },
        onTE: (e) => {
          const t = e.changedTouches && e.changedTouches[0];
          const st = this._tx;
          this._tx = null;
          if (!t || !st) return;
          const dx = t.clientX - st[0];
          const dy = t.clientY - st[1];
          if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.5)
            step(dx < 0 ? 1 : -1);
        },
        onKey: (e) => {
          if (e.key === "Escape") {
            if (s.tab === 2 && s.open) doClose();
            else if (s.tab === 1 && s.jopen) doJClose();
          } else if (e.key === "ArrowRight") step(1);
          else if (e.key === "ArrowLeft") step(-1);
        },

        snd: s.snd,
        sndLabel: s.snd ? "Sound on" : "Sound off",
        toggleSnd: () => {
          if (!s.snd) {
            this.setState({ snd: true });
            setTimeout(() => this.click(520, 0.05), 0);
          } else this.setState({ snd: false });
        },

        swOn: s.sw,
        swBg: s.sw ? "#2B4BFF" : "#7A8494",
        knobLeft: s.sw ? "45px" : "5px",
        knobOrigin: s.sw ? "right center" : "left center",
        swLabel: s.sw ? "Notifications on" : "Notifications off",
        toggleSw: () => {
          this.click(s.sw ? 360 : 620, 0.07);
          this.setState({ sw: !s.sw });
        },

        n: s.n,
        minDis: s.n <= 0,
        maxDis: s.n >= 9,
        minOp: s.n <= 0 ? 0.35 : 1,
        maxOp: s.n >= 9 ? 0.35 : 1,
        dec: () => {
          this.click(280, 0.08);
          this.setState({ n: Math.max(0, s.n - 1) });
        },
        inc: () => {
          this.click(340, 0.08);
          this.setState({ n: Math.min(9, s.n + 1) });
        },

        seg: s.seg,
        sg0: seg(0),
        sg1: seg(1),
        sg2: seg(2),
        sc0: s.seg === 0 ? INK : MUTE,
        sc1: s.seg === 1 ? INK : MUTE,
        sc2: s.seg === 2 ? INK : MUTE,
        segText: "Showing " + segLabels[s.seg].toLowerCase(),

        copyLabel: s.copied ? "Copied" : "Copy",
        copyBg: s.copied ? "#1F9D5C" : "#2B4BFF",
        copy: () => {
          try {
            navigator.clipboard.writeText(ME.email).catch(() => {});
          } catch (e) {}
          this.click(700, 0.05);
          this.setState({ copied: true });
          setTimeout(() => this.setState({ copied: false }), 1800);
        },

        formOpen: !s.fSent,
        formSent: s.fSent,
        formErr: s.fErr,
        inName: (e) =>
          this.setState({
            fName: e.target.value,
            fErr: false,
          }),
        inRole: (e) => this.setState({ fRole: e.target.value }),
        inCo: (e) => this.setState({ fCo: e.target.value }),
        inBud: (e) => this.setState({ fBud: e.target.value }),
        inMail: (e) =>
          this.setState({
            fMail: e.target.value,
            fErr: false,
          }),
        inNote: (e) => this.setState({ fNote: e.target.value }),
        fName: s.fName,
        fRole: s.fRole,
        fCo: s.fCo,
        fBud: s.fBud,
        fMail: s.fMail,
        fNote: s.fNote,
        wName: Math.max(9, s.fName.length + 1) + "ch",
        wRole: Math.max(9, s.fRole.length + 1) + "ch",
        wCo: Math.max(8, s.fCo.length + 1) + "ch",
        wBud: Math.max(8, s.fBud.length + 1) + "ch",
        wMail: Math.max(14, s.fMail.length + 1) + "ch",
        wNote: Math.max(16, s.fNote.length + 1) + "ch",
        types: tOpts.map((n, i) =>
          chipOf(n, s.fType === i, () => {
            this.click(520, 0.05);
            this.setState({ fType: i });
          }),
        ),
        times: wOpts.map((n, i) =>
          chipOf(n, s.fTime === i, () => {
            this.click(520, 0.05);
            this.setState({ fTime: i });
          }),
        ),
        draft: draftText,
        draftLabel: s.dCopied ? "Copied" : "Copy message",
        draftBg: s.dCopied ? "#1F9D5C" : "#2B4BFF",
        copyDraft: () => {
          try {
            navigator.clipboard.writeText(draftText).catch(() => {});
          } catch (e) {}
          this.click(700, 0.05);
          this.setState({ dCopied: true });
          setTimeout(() => this.setState({ dCopied: false }), 1800);
        },
        editForm: () => {
          this.click(380, 0.06);
          this.setState({ fSent: false });
        },
        send: () => {
          if (!s.fName.trim() || !s.fMail.trim()) {
            this.click(200, 0.08);
            this.setState({ fErr: true });
            return;
          }
          this.click(760, 0.08);
          this.setState({ fSent: true, fErr: false });
          try {
            window.open(
              "mailto:" +
                ME.email +
                "?subject=" +
                encodeURIComponent("Project inquiry from " + s.fName.trim()) +
                "&body=" +
                encodeURIComponent(draftText),
              "_blank",
            );
          } catch (e) {}
        },

        flipDeg: s.flipped ? "180deg" : "0deg",
        flipLabel: s.flipped ? "Show front" : "Flip card",
        flip: flipCard,
        cardTilt: tiltStr(),
        cardClick: (e) => {
          if (e && e.target && e.target.closest && e.target.closest("a,button"))
            return;
          flipCard();
        },
        cardKey: (e) => {
          if (
            (e.key === "Enter" || e.key === " ") &&
            e.target &&
            e.target.id === "card-stage"
          ) {
            e.preventDefault();
            flipCard();
          }
        },
        cardMove: (e) => {
          if (reduceMotion()) return;
          const c = this._ct || {};
          if (e.pointerType === "touch" && !c.p) return;
          const st = document.getElementById("card-stage");
          if (!st) return;
          const r = st.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          this._ct = Object.assign({ p: false }, c, {
            rx: +(-y * 14).toFixed(2),
            ry: +(x * 18).toFixed(2),
          });
          paintTilt();
        },
        cardDown: () => {
          this._ct = Object.assign({ rx: 0, ry: 0 }, this._ct, { p: true });
          paintTilt();
        },
        cardUp: (e) => {
          const touch = e && e.pointerType === "touch";
          this._ct = Object.assign(
            { rx: 0, ry: 0 },
            this._ct,
            { p: false },
            touch ? { rx: 0, ry: 0 } : {},
          );
          paintTilt();
        },
        cardLeave: () => {
          this._ct = { rx: 0, ry: 0, p: false };
          paintTilt();
        },

        me: ME2,
      };
    }
  }
  P.Component = Component;
})((window.Portfolio = window.Portfolio || {}));
