/* Internal helpers and safe defaults. Do not put personal content here — edit profile.js. */
window.Portfolio = window.Portfolio || {};
(function (P) {
  "use strict";
  var INK = "#14171C",
    MUTE = "#A3ABB8",
    LIGHT = "#F3F5F8";

  var chipOf = (n, on, go) => ({
    n,
    go,
    bg: on ? "#2B4BFF" : "#F3F5F8",
    fg: on ? "#FFFFFF" : INK,
    sh: on
      ? "inset 0 1px 0 rgba(255,255,255,.3), 0 3px 0 #1A32B8"
      : "inset 0 1px 0 #fff, 0 3px 0 #B5BDCA",
  });

  var shape = (l, t, w, h, r, c) =>
    "left:" +
    l +
    "%;top:" +
    t +
    "%;width:" +
    w +
    "%;height:" +
    h +
    "%;border-radius:" +
    r +
    "%;background:" +
    c;

  var PROJECT_ART = [
    {
      bg: "#2B4BFF",
      a: shape(10, 14, 36, 36, 50, LIGHT),
      b: shape(46, 50, 44, 36, 8, INK),
      c: shape(62, 12, 16, 16, 22, "#FF6B4A"),
    },
    {
      bg: LIGHT,
      a: shape(8, 10, 50, 34, 6, INK),
      b: shape(30, 42, 56, 48, 6, "#2B4BFF"),
      c: shape(68, 8, 22, 22, 50, "#FF6B4A"),
    },
    {
      bg: "#FF6B4A",
      a: shape(14, 18, 44, 44, 50, INK),
      b: shape(46, 34, 40, 40, 50, LIGHT),
      c: shape(60, 66, 22, 22, 6, "#2B4BFF"),
    },
    {
      bg: INK,
      a: shape(10, 12, 36, 36, 8, "#2B4BFF"),
      b: shape(54, 12, 36, 36, 50, LIGHT),
      c: shape(10, 56, 80, 32, 8, "#FF6B4A"),
    },
    {
      bg: "#D3D9E3",
      a: shape(6, 40, 40, 40, 50, "#2B4BFF"),
      b: shape(30, 28, 40, 40, 50, INK),
      c: shape(54, 16, 40, 40, 50, "#FF6B4A"),
    },
    {
      bg: LIGHT,
      a: shape(8, 8, 12, 84, 4, INK),
      b: shape(26, 8, 66, 40, 4, "#2B4BFF"),
      c: shape(26, 56, 40, 36, 4, "#FF6B4A"),
    },
    {
      bg: "#FF6B4A",
      a: shape(12, 10, 34, 80, 6, INK),
      b: shape(54, 10, 34, 38, 6, LIGHT),
      c: shape(54, 56, 34, 34, 50, "#2B4BFF"),
    },
    {
      bg: INK,
      a: shape(10, 14, 24, 24, 50, LIGHT),
      b: shape(38, 38, 24, 24, 8, "#2B4BFF"),
      c: shape(66, 62, 24, 24, 50, "#FF6B4A"),
    },
    {
      bg: "#D3D9E3",
      a: shape(8, 12, 84, 22, 6, INK),
      b: shape(8, 40, 40, 48, 6, "#2B4BFF"),
      c: shape(52, 40, 40, 48, 6, LIGHT),
    },
    {
      bg: "#2B4BFF",
      a: shape(8, 54, 84, 36, 8, LIGHT),
      b: shape(14, 12, 30, 30, 50, "#FF6B4A"),
      c: shape(52, 18, 34, 24, 6, INK),
    },
    {
      bg: LIGHT,
      a: shape(12, 12, 44, 44, 50, "#FF6B4A"),
      b: shape(36, 36, 44, 44, 50, "#2B4BFF"),
      c: shape(60, 60, 28, 28, 50, INK),
    },
    {
      bg: INK,
      a: shape(8, 14, 26, 72, 6, LIGHT),
      b: shape(38, 14, 26, 72, 6, "#2B4BFF"),
      c: shape(68, 14, 24, 72, 6, "#FF6B4A"),
    },
    {
      bg: "#D3D9E3",
      a: shape(8, 8, 84, 50, 6, INK),
      b: shape(8, 64, 26, 26, 6, "#FF6B4A"),
      c: shape(40, 64, 52, 26, 6, "#2B4BFF"),
    },
    {
      bg: "#FF6B4A",
      a: shape(20, 16, 60, 68, 8, LIGHT),
      b: shape(30, 28, 40, 24, 50, INK),
      c: shape(30, 60, 40, 12, 4, "#2B4BFF"),
    },
  ];

  function obj(v) {
    return v && typeof v === "object" && !Array.isArray(v) ? v : {};
  }
  function list(v) {
    return Array.isArray(v) ? v : [];
  }
  function str(v) {
    return v == null ? "" : String(v);
  }
  function strs(v) {
    return list(v).map(str);
  }
  function toolList(v) {
    if (Array.isArray(v)) {
      return strs(v)
        .map(function (s) {
          return s.trim();
        })
        .filter(Boolean);
    }
    return str(v)
      .split(/[\n,]+/)
      .map(function (s) {
        return s.trim();
      })
      .filter(Boolean);
  }
  function imgList(v) {
    if (Array.isArray(v)) {
      return strs(v)
        .map(function (s) {
          return s.trim();
        })
        .filter(Boolean);
    }
    var s = str(v).trim();
    return s ? [s] : [];
  }

  var MONTHS = {
    jan: 0,
    january: 0,
    feb: 1,
    february: 1,
    mar: 2,
    march: 2,
    apr: 3,
    april: 3,
    may: 4,
    jun: 5,
    june: 5,
    jul: 6,
    july: 6,
    aug: 7,
    august: 7,
    sep: 8,
    sept: 8,
    september: 8,
    oct: 9,
    october: 9,
    nov: 10,
    november: 10,
    dec: 11,
    december: 11,
  };

  function dateTokens(v) {
    var s = str(v).toLowerCase();
    var re = /\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\s*,?\s*(\d{4})\b|\b((?:19|20)\d{2})\b|\b(now|present|current)\b/g;
    var out = [];
    var m;
    while ((m = re.exec(s))) {
      if (m[1]) {
        out.push({ value: Date.UTC(+m[2], MONTHS[m[1]], 1), precision: 2 });
      } else if (m[3]) {
        out.push({ value: Date.UTC(+m[3], 0, 1), precision: 1 });
      } else {
        out.push({ value: Date.now(), precision: 2 });
      }
    }
    return out;
  }

  function dateRank(text, fallbackYear) {
    var tokens = dateTokens(text);
    if (!tokens.length) tokens = dateTokens(fallbackYear);
    if (!tokens.length) return { start: 0, end: 0, precision: 0 };
    return {
      start: tokens[0].value,
      end: tokens[tokens.length - 1].value,
      precision: tokens[tokens.length - 1].precision,
    };
  }

  function sortByDate(items, rank) {
    return items
      .map(function (item, i) {
        return { item: item, rank: rank(item), i: i };
      })
      .sort(function (a, b) {
        return (
          b.rank.end - a.rank.end ||
          b.rank.precision - a.rank.precision ||
          b.rank.start - a.rank.start ||
          a.i - b.i
        );
      })
      .map(function (entry) {
        return entry.item;
      });
  }

  function normalizeProject(p) {
    p = obj(p);
    return {
      title: str(p.title),
      kind: str(p.kind),
      year: str(p.year),
      listSummary: str(p.listSummary),
      listLearned: str(p.listLearned),
      summary: str(p.summary),
      myRole: str(p.myRole || p.role),
      timeline: str(p.timeline),
      tools: toolList(p.tools),
      github: str(p.github || p.repo || p.repoUrl || p.githubUrl).trim(),
      mainImage: str(p.mainImage || p.image).trim(),
      detailImages: imgList(p.detailImages || p.images || p.gallery),
      type: str(p.type),
      problem: str(p.problem),
      action: str(p.action),
      result: str(p.result),
      learned: str(p.learned),
    };
  }

  function normalizeRole(r) {
    r = obj(r);
    return {
      period: str(r.period),
      title: str(r.title),
      company: str(r.company),
      summary: str(r.summary),
      outcome: str(r.outcome),
      products: strs(r.products),
      commitments: strs(r.commitments),
      tools: strs(r.tools),
    };
  }

  function normalizeProfile(raw) {
    raw = obj(raw);
    var c = obj(raw.content);
    var about = obj(c.about),
      work = obj(c.work);
    var projects = sortByDate(
      list(work.projects).map(normalizeProject),
      function (p) {
        return dateRank(p.timeline, p.year);
      },
    );
    var roles = sortByDate(
      list(about.roles).map(normalizeRole),
      function (r) {
        return dateRank(r.period, "");
      },
    );
    if (!projects.length) projects = [normalizeProject({})];
    if (!roles.length) roles = [normalizeRole({})];

    return {
      name: str(raw.name),
      role: str(raw.role),
      email: str(raw.email),
      availability: str(raw.availability),
      liUrl: str(raw.liUrl),
      liHandle: str(raw.liHandle),
      ghUrl: str(raw.ghUrl),
      ghHandle: str(raw.ghHandle),
      phone: str(raw.phone),
      photo: str(raw.photo),
      photoPos: str(raw.photoPos) || "50% 20%",
      tint: raw.tint,
      tintStrength: raw.tintStrength,
      content: {
        about: {
          statement: str(about.statement),
          intro: str(about.intro),
          skills: strs(about.skills),
          roles: roles,
        },
        work: {
          projects: projects,
        },
      },
    };
  }

  function artFor(i) {
    return PROJECT_ART[i % PROJECT_ART.length];
  }

  var TYPE_OPTIONS = ["a website", "a brand", "an app", "something else"];
  var TIME_OPTIONS = ["ASAP", "within a month", "in 2 to 3 months", "no rush"];

  function draft(s) {
    return (
      "Hi, I'm " +
      (s.fName.trim() || "[name]") +
      ", " +
      (s.fRole.trim() || "[role]") +
      " at " +
      (s.fCo.trim() || "[company]") +
      ". I'm looking for help with " +
      TYPE_OPTIONS[s.fType] +
      " and I'd like it done " +
      TIME_OPTIONS[s.fTime] +
      ". My budget is around " +
      (s.fBud.trim() || "[budget]") +
      ". Reach me at " +
      (s.fMail.trim() || "[email]") +
      "." +
      (s.fNote.trim() ? "\n\n" + s.fNote.trim() : "")
    );
  }

  P.helpers = {
    colors: { ink: INK, mute: MUTE, light: LIGHT },
    chipOf: chipOf,
    shape: shape,
    artFor: artFor,
    normalizeProfile: normalizeProfile,
    typeOptions: TYPE_OPTIONS,
    timeOptions: TIME_OPTIONS,
    draft: draft,
  };
})((window.Portfolio = window.Portfolio || {}));
