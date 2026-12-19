/* Template markup, split by view. Pieces are concatenated in source order at startup. */
window.Portfolio = window.Portfolio || {};
window.Portfolio.templates = {
  shellStart: `
            <div
                class="app {{ scCls }}"
                style="
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    height: 100vh;
                    min-height: 720px;
                    box-sizing: border-box;
                    overflow: hidden;
                    background: #e4e7ec;
                    color: #14171c;
                    font-family: &quot;DM Sans&quot;, system-ui, sans-serif;
                    font-size: 16px;
                    line-height: 1.5;
                "
            >
                <header
                    style="
                        flex: none;
                        display: flex;
                        flex-wrap: wrap;
                        align-items: center;
                        justify-content: space-between;
                        gap: 12px;
                        padding: 20px clamp(20px, 4vw, 56px);
                    "
                >
                    <div
                        style="
                            display: flex;
                            flex-wrap: wrap;
                            align-items: baseline;
                            gap: 6px 14px;
                        "
                    >
                        <span
                            style="
                                font-family:
                                    &quot;Bricolage Grotesque&quot;, system-ui,
                                    sans-serif;
                                font-weight: 700;
                                font-size: 22px;
                                letter-spacing: -0.02em;
                            "
                            >{{ me.name }}</span
                        >
                        <span class="mono">{{ me.role }}</span>
                    </div>
                </header>

                <div
                    tabindex="0"
                    onWheel="{{ onWheel }}"
                    onTouchStart="{{ onTS }}"
                    onTouchEnd="{{ onTE }}"
                    onKeyDown="{{ onKey }}"
                    style="
                        position: relative;
                        flex: 1;
                        min-height: 0;
                        overflow: hidden;
                        outline: none;
                    "
                >
                    <div
                        style="display: flex; width: 100%; height: 100%; transform: translateX({{ shift }}); transition: transform .8s cubic-bezier(.7,0,.2,1)"
                    >
`,
  work: `                        <!-- WORK -->
                        <section
                            class="sec"
                            style="
                                order: 2;
                                position: relative;
                                flex: 0 0 100%;
                                width: 100%;
                                height: 100%;
                                box-sizing: border-box;
                                overflow: hidden;
                                display: flex;
                                flex-direction: column;
                            "
                        >
                            <div
                                aria-hidden="true"
                                style="position: absolute; right: 2%; bottom: 90px; z-index: 0; pointer-events: none; font-family: 'Bricolage Grotesque', system-ui, sans-serif; font-weight: 800; font-size: clamp(120px, 22vw, 300px); line-height: 0.8; letter-spacing: -0.04em; color: #E4E7EC; -webkit-text-stroke: 3px rgba(20,23,28,0.13); paint-order: stroke fill; white-space: nowrap; transform: translateX({{ gw2 }}); transition: transform .95s cubic-bezier(.7,0,.2,1)"
                            >
                                Work
                            </div>
                            <div
                                style="
                                    position: relative;
                                    z-index: 1;
                                    width: 100%;
                                    max-width: 1240px;
                                    flex: 1;
                                    min-height: 0;
                                    margin: 0 auto;
                                    box-sizing: border-box;
                                    padding: 16px clamp(20px, 4vw, 56px) 0;
                                    display: flex;
                                    flex-direction: column;
                                    gap: 24px;
                                "
                            >
                                <div
                                    style="
                                        flex: none;
                                        display: flex;
                                        flex-direction: column;
                                        gap: 10px;
                                    "
                                >
                                    <span
                                        class="mono"
                                        style="
                                            display: grid;
                                            overflow: hidden;
                                            padding-bottom: 3px;
                                        "
                                    >
                                        <span
                                            class="sw"
                                            aria-hidden="{{ hide0 }}"
                                            style="grid-area: 1 / 1; transform: translateY({{ hY0 }}); opacity: {{ hO0 }}"
                                            >Portfolio</span
                                        >
                                        <span
                                            class="sw"
                                            aria-hidden="{{ hide1 }}"
                                            style="grid-area: 1 / 1; transform: translateY({{ hY1 }}); opacity: {{ hO1 }}"
                                            >Case study</span
                                        >
                                    </span>
                                    <h1
                                        style="
                                            margin: -0.06em 0 -0.12em;
                                            padding: 0.06em 0 0.12em;
                                            display: grid;
                                            overflow: hidden;
                                            font-family:
                                                &quot;Bricolage Grotesque&quot;,
                                                system-ui, sans-serif;
                                            font-weight: 700;
                                            font-size: clamp(40px, 5.2vw, 76px);
                                            line-height: 0.95;
                                            letter-spacing: -0.035em;
                                            text-wrap: balance;
                                        "
                                    >
                                        <span
                                            class="sw"
                                            aria-hidden="{{ hide0 }}"
                                            style="grid-area: 1 / 1; transform: translateY({{ hY0 }}); opacity: {{ hO0 }}"
                                            >Selected work</span
                                        >
                                        <span
                                            class="sw case-head"
                                            aria-hidden="{{ hide1 }}"
                                            style="grid-area: 1 / 1; transform: translateY({{ hY1 }}); opacity: {{ hO1 }}"
                                            ><span style="color: #5b6472"
                                                >Project </span
                                            ><span>{{ headT }}</span>
                                            <sc-if value="{{ hasHeadGithub }}" hint-placeholder-val="{{ false }}">
                                                <a
                                                    class="gh-link gh-title"
                                                    href="{{ headGithub }}"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label="Open GitHub repository"
                                                >
                                                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 2.87-.39c.97 0 1.96.13 2.87.39 2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.25 5.69.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.13 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z"/></svg>
                                                </a>
                                            </sc-if></span
                                        >
                                    </h1>
                                </div>

                                <sc-if
                                    value="{{ showList }}"
                                    hint-placeholder-val="{{ true }}"
                                >
                                    <div class="wk {{ layerCls }}">
                                        <div class="wk-l ent d2">
                                            <span
                                                class="mono mh"
                                                style="padding: 4px 4px 12px"
                                                >Tap a project to open its case study</span
                                            >
                                            <sc-for
                                                list="{{ works }}"
                                                as="w"
                                                hint-placeholder-count="6"
                                            >
                                                <div
                                                    class="row"
                                                    role="button"
                                                    tabindex="0"
                                                    onClick="{{ w.open }}"
                                                    onKeyDown="{{ w.key }}"
                                                    onMouseEnter="{{ w.pick }}"
                                                    onFocus="{{ w.pick }}"
                                                    style="display: flex; align-items: baseline; gap: 18px; width: 100%; box-sizing: border-box; padding: 18px 4px; background: none; border: 0; border-bottom: 1px solid #C2C9D4; text-align: left; cursor: pointer; color: {{ w.ink }}; transition: color .3s"
                                                >
                                                    <span
                                                        class="rtile"
                                                        style="background: {{ w.bg }}"
                                                        ><span
                                                            style="position: absolute; {{ w.sa }}"
                                                        ></span
                                                        ><span
                                                            style="position: absolute; {{ w.sb }}"
                                                        ></span
                                                        ><span
                                                            style="position: absolute; {{ w.sc }}"
                                                        ></span
                                                    ></span>
                                                    <span
                                                        class="rn"
                                                        style="flex: none; width: 28px; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.06em; color: {{ w.nInk }}"
                                                        >{{ w.n }}</span
                                                    >
                                                    <span
                                                        class="rt"
                                                        style="
                                                            flex: 1;
                                                            min-width: 0;
                                                            font-family:
                                                                &quot;Bricolage Grotesque&quot;,
                                                                system-ui,
                                                                sans-serif;
                                                            font-weight: 600;
                                                            font-size: clamp(
                                                                24px,
                                                                2.6vw,
                                                                34px
                                                            );
                                                            line-height: 1.1;
                                                            letter-spacing: -0.02em;
                                                        "
                                                    >
                                                        <span
                                                            class="rt-line"
                                                            style="
                                                                display: flex;
                                                                flex-wrap: nowrap;
                                                                align-items: center;
                                                                gap: 8px;
                                                                min-width: 0;
                                                            "
                                                        >
                                                            <span style="min-width: 0">{{ w.t }}</span>
                                                        </span>
                                                    </span>
                                                    <svg
                                                        class="ar"
                                                        aria-hidden="true"
                                                        width="20"
                                                        height="20"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        stroke-width="2"
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                    >
                                                        <path
                                                            d="M5 12h14M13 6l6 6-6 6"
                                                        />
                                                    </svg>
                                                </div>
                                            </sc-for>
                                        </div>
                                        <div
                                            class="wk-r wk-prev ent d3"
                                            style="
                                                display: flex;
                                                flex-direction: column;
                                                gap: 18px;
                                            "
                                        >
                                            <div
                                                style="position: relative; flex: none; width: min(100%, 36vh); min-width: 220px; max-width: 100%; aspect-ratio: 1 / 1; overflow: hidden; border-radius: 24px; background: {{ cur.bg }}; transition: background .7s cubic-bezier(.65,0,.25,1)"
                                            >
                                                <div
                                                    style="position: absolute; transition: all .8s cubic-bezier(.65,0,.25,1); {{ cur.sa }}"
                                                ></div>
                                                <div
                                                    style="position: absolute; transition: all .8s cubic-bezier(.65,0,.25,1); {{ cur.sb }}"
                                                ></div>
                                                <div
                                                    style="position: absolute; transition: all .8s cubic-bezier(.65,0,.25,1); {{ cur.sc }}"
                                                ></div>
                                            </div>
                                            <div
                                                style="
                                                    display: flex;
                                                    flex-direction: column;
                                                    gap: 8px;
                                                "
                                            >
                                                <div
                                                    style="
                                                        display: flex;
                                                        flex-wrap: wrap;
                                                        align-items: baseline;
                                                        justify-content: space-between;
                                                        gap: 4px 16px;
                                                    "
                                                >
                                                    <div
                                                        style="
                                                            display: flex;
                                                            flex-wrap: wrap;
                                                            align-items: center;
                                                            gap: 8px;
                                                            min-width: 0;
                                                        "
                                                    >
                                                        <span
                                                            style="
                                                                font-family:
                                                                    &quot;Bricolage Grotesque&quot;,
                                                                    system-ui,
                                                                    sans-serif;
                                                                font-weight: 600;
                                                                font-size: 22px;
                                                                letter-spacing: -0.02em;
                                                            "
                                                            >{{ cur.t }}</span
                                                        >
                                                    </div>
                                                </div>
                                                <span
                                                    style="
                                                        max-width: 52ch;
                                                        color: #3b4350;
                                                    "
                                                    >{{ cur.d }}</span
                                                >
                                                <div
                                                    style="
                                                        display: flex;
                                                        align-items: baseline;
                                                        gap: 12px;
                                                        max-width: 52ch;
                                                    "
                                                >
                                                    <span
                                                        class="mono"
                                                        style="flex: none"
                                                        >Learned</span
                                                    >
                                                    <span
                                                        style="
                                                            min-width: 0;
                                                            color: #3b4350;
                                                        "
                                                        >{{ cur.l }}</span
                                                    >
                                                </div>
                                                <span
                                                    class="mono"
                                                    style="padding-top: 4px"
                                                    >Select a project to open its case study</span
                                                >
                                            </div>
                                        </div>
                                    </div>
                                </sc-if>

                                <sc-if
                                    value="{{ showCase }}"
                                    hint-placeholder-val="{{ false }}"
                                >
                                    <div class="cs scr {{ layerCls }}">
                                        <div
                                            class="ent d1"
                                            style="
                                                display: flex;
                                                flex-wrap: wrap;
                                                align-items: center;
                                                justify-content: space-between;
                                                gap: 12px 24px;
                                            "
                                        >
                                            <button
                                                class="btn back"
                                                onClick="{{ closeCase }}"
                                            >
                                                <svg
                                                    aria-hidden="true"
                                                    width="16"
                                                    height="16"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    stroke-width="2"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                >
                                                    <path
                                                        d="M19 12H5M11 6l-6 6 6 6"
                                                    />
                                                </svg>
                                                <span>All work</span>
                                            </button>
                                            <div
                                                style="
                                                    display: flex;
                                                    flex-wrap: wrap;
                                                    align-items: center;
                                                    gap: 8px 14px;
                                                    min-width: 0;
                                                "
                                            >
                                                <span
                                                    style="
                                                        font-family:
                                                            &quot;Bricolage Grotesque&quot;,
                                                            system-ui,
                                                            sans-serif;
                                                        font-weight: 600;
                                                        font-size: 22px;
                                                        line-height: 1.15;
                                                        letter-spacing: -0.02em;
                                                    "
                                                    ><span style="color: #5b6472"> </span><span>{{ cur.k }}</span></span
                                                >
                                            </div>
                                        </div>

                                        <sc-if
                                            value="{{ case0 }}"
                                            hint-placeholder-val="{{ true }}"
                                        >
                                            <div class="cb">
                                                <p class="ent d2 sum">
                                                    {{ cur.summary }}
                                                </p>
                                                <div class="ent d3 meta">
                                                    <sc-if value="{{ cur.hasMyRole }}" hint-placeholder-val="{{ true }}">
                                                        <div class="mi">
                                                            <span class="mono"
                                                                >My role</span
                                                            ><span class="mv"
                                                                >{{ cur.myRole }}</span
                                                            >
                                                        </div>
                                                    </sc-if>
                                                    <div class="mi">
                                                        <span class="mono"
                                                            >Timeline</span
                                                        ><span class="mv"
                                                            >{{ cur.timeline }}</span
                                                        >
                                                    </div>
                                                    <div class="mi">
                                                        <span class="mono"
                                                            >Tools</span
                                                        >
                                                        <div class="chips">
                                                            <sc-for list="{{ cur.tools }}" as="tl" hint-placeholder-count="4">
                                                                <span class="chip">{{ tl }}</span>
                                                            </sc-for>
                                                        </div>
                                                    </div>
                                                    <div class="mi">
                                                        <span class="mono"
                                                            >Type</span
                                                        ><span class="mv"
                                                            >{{ cur.type }}</span
                                                        >
                                                    </div>
                                                </div>
                                                <sc-if value="{{ cur.hasMainImage }}" hint-placeholder-val="{{ false }}">
                                                    <div
                                                        class="ent d4 slot"
                                                        data-picture-slot
                                                        style="
                                                            width: 100%;
                                                            aspect-ratio: 16 / 9;
                                                        "
                                                    >
                                                        <img
                                                            src="{{ cur.mainImage }}"
                                                            alt="{{ cur.t }}"
                                                        />
                                                    </div>
                                                </sc-if>
                                                <div class="ent d5 cr">
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >The problem</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.problem }}
                                                        </p>
                                                    </div>
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >What I did</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.action }}
                                                        </p>
                                                    </div>
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >The result</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.result }}
                                                        </p>
                                                    </div>
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >What I learned</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.learned }}
                                                        </p>
                                                    </div>
                                                </div>
                                                <sc-if value="{{ cur.hasDetailImages }}" hint-placeholder-val="{{ false }}">
                                                    <div class="ent d6 two">
                                                        <sc-for list="{{ cur.detailImages }}" as="di" hint-placeholder-count="2">
                                                            <div
                                                                class="slot"
                                                                data-picture-slot
                                                                style="
                                                                    flex: 1 1 320px;
                                                                    min-width: 0;
                                                                    aspect-ratio: 4 / 3;
                                                                "
                                                            >
                                                                <img src="{{ di }}" alt="{{ cur.t }}" />
                                                            </div>
                                                        </sc-for>
                                                    </div>
                                                </sc-if>
                                            </div>
                                        </sc-if>

                                        <sc-if
                                            value="{{ case1 }}"
                                            hint-placeholder-val="{{ false }}"
                                        >
                                            <div class="cb">
                                                <p class="ent d2 sum">
                                                    {{ cur.summary }}
                                                </p>
                                                <div class="ent d3 meta">
                                                    <sc-if value="{{ cur.hasMyRole }}" hint-placeholder-val="{{ true }}">
                                                        <div class="mi">
                                                            <span class="mono"
                                                                >My role</span
                                                            ><span class="mv"
                                                                >{{ cur.myRole }}</span
                                                            >
                                                        </div>
                                                    </sc-if>
                                                    <div class="mi">
                                                        <span class="mono"
                                                            >Timeline</span
                                                        ><span class="mv"
                                                            >{{ cur.timeline }}</span
                                                        >
                                                    </div>
                                                    <div class="mi">
                                                        <span class="mono"
                                                            >Tools</span
                                                        >
                                                        <div class="chips">
                                                            <sc-for list="{{ cur.tools }}" as="tl" hint-placeholder-count="4">
                                                                <span class="chip">{{ tl }}</span>
                                                            </sc-for>
                                                        </div>
                                                    </div>
                                                    <div class="mi">
                                                        <span class="mono"
                                                            >Type</span
                                                        ><span class="mv"
                                                            >{{ cur.type }}</span
                                                        >
                                                    </div>
                                                </div>
                                                <sc-if value="{{ cur.hasMainImage }}" hint-placeholder-val="{{ false }}">
                                                    <div
                                                        class="ent d4 slot"
                                                        data-picture-slot
                                                        style="
                                                            width: 100%;
                                                            aspect-ratio: 16 / 9;
                                                        "
                                                    >
                                                        <img
                                                            src="{{ cur.mainImage }}"
                                                            alt="{{ cur.t }}"
                                                        />
                                                    </div>
                                                </sc-if>
                                                <div class="ent d5 cr">
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >The problem</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.problem }}
                                                        </p>
                                                    </div>
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >What I did</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.action }}
                                                        </p>
                                                    </div>
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >The result</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.result }}
                                                        </p>
                                                    </div>
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >What I learned</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.learned }}
                                                        </p>
                                                    </div>
                                                </div>
                                                <sc-if value="{{ cur.hasDetailImages }}" hint-placeholder-val="{{ false }}">
                                                    <div class="ent d6 two">
                                                        <sc-for list="{{ cur.detailImages }}" as="di" hint-placeholder-count="2">
                                                            <div
                                                                class="slot"
                                                                data-picture-slot
                                                                style="
                                                                    flex: 1 1 320px;
                                                                    min-width: 0;
                                                                    aspect-ratio: 4 / 3;
                                                                "
                                                            >
                                                                <img src="{{ di }}" alt="{{ cur.t }}" />
                                                            </div>
                                                        </sc-for>
                                                    </div>
                                                </sc-if>
                                            </div>
                                        </sc-if>

                                        <sc-if
                                            value="{{ case2 }}"
                                            hint-placeholder-val="{{ false }}"
                                        >
                                            <div class="cb">
                                                <p class="ent d2 sum">
                                                    {{ cur.summary }}
                                                </p>
                                                <div class="ent d3 meta">
                                                    <sc-if value="{{ cur.hasMyRole }}" hint-placeholder-val="{{ true }}">
                                                        <div class="mi">
                                                            <span class="mono"
                                                                >My role</span
                                                            ><span class="mv"
                                                                >{{ cur.myRole }}</span
                                                            >
                                                        </div>
                                                    </sc-if>
                                                    <div class="mi">
                                                        <span class="mono"
                                                            >Timeline</span
                                                        ><span class="mv"
                                                            >{{ cur.timeline }}</span
                                                        >
                                                    </div>
                                                    <div class="mi">
                                                        <span class="mono"
                                                            >Tools</span
                                                        >
                                                        <div class="chips">
                                                            <sc-for list="{{ cur.tools }}" as="tl" hint-placeholder-count="4">
                                                                <span class="chip">{{ tl }}</span>
                                                            </sc-for>
                                                        </div>
                                                    </div>
                                                    <div class="mi">
                                                        <span class="mono"
                                                            >Type</span
                                                        ><span class="mv"
                                                            >{{ cur.type }}</span
                                                        >
                                                    </div>
                                                </div>
                                                <sc-if value="{{ cur.hasMainImage }}" hint-placeholder-val="{{ false }}">
                                                    <div
                                                        class="ent d4 slot"
                                                        data-picture-slot
                                                        style="
                                                            width: 100%;
                                                            aspect-ratio: 16 / 9;
                                                        "
                                                    >
                                                        <img
                                                            src="{{ cur.mainImage }}"
                                                            alt="{{ cur.t }}"
                                                        />
                                                    </div>
                                                </sc-if>
                                                <div class="ent d5 cr">
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >The problem</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.problem }}
                                                        </p>
                                                    </div>
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >What I did</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.action }}
                                                        </p>
                                                    </div>
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >The result</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.result }}
                                                        </p>
                                                    </div>
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >What I learned</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.learned }}
                                                        </p>
                                                    </div>
                                                </div>
                                                <sc-if value="{{ cur.hasDetailImages }}" hint-placeholder-val="{{ false }}">
                                                    <div class="ent d6 two">
                                                        <sc-for list="{{ cur.detailImages }}" as="di" hint-placeholder-count="2">
                                                            <div
                                                                class="slot"
                                                                data-picture-slot
                                                                style="
                                                                    flex: 1 1 320px;
                                                                    min-width: 0;
                                                                    aspect-ratio: 4 / 3;
                                                                "
                                                            >
                                                                <img src="{{ di }}" alt="{{ cur.t }}" />
                                                            </div>
                                                        </sc-for>
                                                    </div>
                                                </sc-if>
                                            </div>
                                        </sc-if>

                                        <sc-if
                                            value="{{ case3 }}"
                                            hint-placeholder-val="{{ false }}"
                                        >
                                            <div class="cb">
                                                <p class="ent d2 sum">
                                                    {{ cur.summary }}
                                                </p>
                                                <div class="ent d3 meta">
                                                    <sc-if value="{{ cur.hasMyRole }}" hint-placeholder-val="{{ true }}">
                                                        <div class="mi">
                                                            <span class="mono"
                                                                >My role</span
                                                            ><span class="mv"
                                                                >{{ cur.myRole }}</span
                                                            >
                                                        </div>
                                                    </sc-if>
                                                    <div class="mi">
                                                        <span class="mono"
                                                            >Timeline</span
                                                        ><span class="mv"
                                                            >{{ cur.timeline }}</span
                                                        >
                                                    </div>
                                                    <div class="mi">
                                                        <span class="mono"
                                                            >Tools</span
                                                        >
                                                        <div class="chips">
                                                            <sc-for list="{{ cur.tools }}" as="tl" hint-placeholder-count="4">
                                                                <span class="chip">{{ tl }}</span>
                                                            </sc-for>
                                                        </div>
                                                    </div>
                                                    <div class="mi">
                                                        <span class="mono"
                                                            >Type</span
                                                        ><span class="mv"
                                                            >{{ cur.type }}</span
                                                        >
                                                    </div>
                                                </div>
                                                <sc-if value="{{ cur.hasMainImage }}" hint-placeholder-val="{{ false }}">
                                                    <div
                                                        class="ent d4 slot"
                                                        data-picture-slot
                                                        style="
                                                            width: 100%;
                                                            aspect-ratio: 16 / 9;
                                                        "
                                                    >
                                                        <img
                                                            src="{{ cur.mainImage }}"
                                                            alt="{{ cur.t }}"
                                                        />
                                                    </div>
                                                </sc-if>
                                                <div class="ent d5 cr">
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >The problem</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.problem }}
                                                        </p>
                                                    </div>
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >What I did</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.action }}
                                                        </p>
                                                    </div>
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >The result</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.result }}
                                                        </p>
                                                    </div>
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >What I learned</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.learned }}
                                                        </p>
                                                    </div>
                                                </div>
                                                <sc-if value="{{ cur.hasDetailImages }}" hint-placeholder-val="{{ false }}">
                                                    <div class="ent d6 two">
                                                        <sc-for list="{{ cur.detailImages }}" as="di" hint-placeholder-count="2">
                                                            <div
                                                                class="slot"
                                                                data-picture-slot
                                                                style="
                                                                    flex: 1 1 320px;
                                                                    min-width: 0;
                                                                    aspect-ratio: 4 / 3;
                                                                "
                                                            >
                                                                <img src="{{ di }}" alt="{{ cur.t }}" />
                                                            </div>
                                                        </sc-for>
                                                    </div>
                                                </sc-if>
                                            </div>
                                        </sc-if>

                                        <sc-if
                                            value="{{ caseX }}"
                                            hint-placeholder-val="{{ false }}"
                                        >
                                            <div class="cb">
                                                <p class="ent d2 sum">
                                                    {{ cur.summary }}
                                                </p>
                                                <div class="ent d3 meta">
                                                    <sc-if value="{{ cur.hasMyRole }}" hint-placeholder-val="{{ true }}">
                                                        <div class="mi">
                                                            <span class="mono"
                                                                >My role</span
                                                            ><span class="mv"
                                                                >{{ cur.myRole }}</span
                                                            >
                                                        </div>
                                                    </sc-if>
                                                    <div class="mi">
                                                        <span class="mono"
                                                            >Timeline</span
                                                        ><span class="mv"
                                                            >{{ cur.timeline }}</span
                                                        >
                                                    </div>
                                                    <div class="mi">
                                                        <span class="mono"
                                                            >Tools</span
                                                        >
                                                        <div class="chips">
                                                            <sc-for list="{{ cur.tools }}" as="tl" hint-placeholder-count="4">
                                                                <span class="chip">{{ tl }}</span>
                                                            </sc-for>
                                                        </div>
                                                    </div>
                                                    <div class="mi">
                                                        <span class="mono"
                                                            >Type</span
                                                        ><span class="mv"
                                                            >{{ cur.type }}</span
                                                        >
                                                    </div>
                                                </div>
                                                <sc-if value="{{ cur.hasMainImage }}" hint-placeholder-val="{{ false }}">
                                                    <div
                                                        class="ent d4 slot"
                                                        data-picture-slot
                                                        style="
                                                            width: 100%;
                                                            aspect-ratio: 16 / 9;
                                                        "
                                                    >
                                                        <img
                                                            src="{{ cur.mainImage }}"
                                                            alt="{{ cur.t }}"
                                                        />
                                                    </div>
                                                </sc-if>
                                                <div class="ent d5 cr">
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >The problem</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.problem }}
                                                        </p>
                                                    </div>
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >What I did</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.action }}
                                                        </p>
                                                    </div>
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >The result</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.result }}
                                                        </p>
                                                    </div>
                                                    <div class="crow">
                                                        <span class="lbl"
                                                            >What I learned</span
                                                        >
                                                        <p class="ctxt">
                                                            {{ cur.learned }}
                                                        </p>
                                                    </div>
                                                </div>
                                                <sc-if value="{{ cur.hasDetailImages }}" hint-placeholder-val="{{ false }}">
                                                    <div class="ent d6 two">
                                                        <sc-for list="{{ cur.detailImages }}" as="di" hint-placeholder-count="2">
                                                            <div
                                                                class="slot"
                                                                data-picture-slot
                                                                style="
                                                                    flex: 1 1 320px;
                                                                    min-width: 0;
                                                                    aspect-ratio: 4 / 3;
                                                                "
                                                            >
                                                                <img src="{{ di }}" alt="{{ cur.t }}" />
                                                            </div>
                                                        </sc-for>
                                                    </div>
                                                </sc-if>
                                            </div>
                                        </sc-if>

                                        <div
                                            class="ent d6"
                                            style="
                                                display: flex;
                                                flex-wrap: wrap;
                                                align-items: center;
                                                justify-content: space-between;
                                                gap: 20px;
                                                padding-top: 32px;
                                                border-top: 1px solid #c2c9d4;
                                            "
                                        >
                                            <button
                                                class="btn back"
                                                onClick="{{ closeCase }}"
                                            >
                                                <svg
                                                    aria-hidden="true"
                                                    width="16"
                                                    height="16"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    stroke-width="2"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                >
                                                    <path
                                                        d="M19 12H5M11 6l-6 6 6 6"
                                                    />
                                                </svg>
                                                <span>Back to work</span>
                                            </button>
                                            <button
                                                class="key"
                                                onClick="{{ nextCase }}"
                                                style="
                                                    display: inline-flex;
                                                    align-items: center;
                                                    gap: 14px;
                                                    min-height: 56px;
                                                    max-width: 100%;
                                                    padding: 0 24px;
                                                    border: 0;
                                                    border-radius: 18px;
                                                    cursor: pointer;
                                                    color: #f3f5f8;
                                                    font-size: 16px;
                                                    font-weight: 700;
                                                "
                                            >
                                                <span
                                                    style="
                                                        font-family:
                                                            &quot;JetBrains Mono&quot;,
                                                            ui-monospace,
                                                            monospace;
                                                        font-size: 12px;
                                                        letter-spacing: 0.08em;
                                                        text-transform: uppercase;
                                                        opacity: 0.7;
                                                    "
                                                    >Next</span
                                                >
                                                <span>{{ nextT }}</span>
                                                <svg
                                                    aria-hidden="true"
                                                    width="18"
                                                    height="18"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    stroke-width="2"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                >
                                                    <path
                                                        d="M5 12h14M13 6l6 6-6 6"
                                                    />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </sc-if>
                            </div>
                        </section>

`,
  about: `
                <!-- ABOUT -->

                      <section class="sec" style="order: 0; position: relative; flex: 0 0 100%; width: 100%; height: 100%; box-sizing: border-box; overflow-x: hidden; overflow-y: auto">
                        <div aria-hidden="true" style="position: absolute; right: 2%; bottom: 90px; z-index: 0; pointer-events: none; font-family: 'Bricolage Grotesque', system-ui, sans-serif; font-weight: 800; font-size: clamp(120px, 22vw, 300px); line-height: 0.8; letter-spacing: -0.04em; color: #E4E7EC; -webkit-text-stroke: 3px rgba(20,23,28,0.13); paint-order: stroke fill; white-space: nowrap; transform: translateX({{ gw0 }}); transition: transform .95s cubic-bezier(.7,0,.2,1)">About</div>
                        <div style="position: relative; z-index: 1; max-width: 1240px; margin: 0 auto; box-sizing: border-box; padding: 16px clamp(20px, 4vw, 56px) 150px; display: flex; flex-wrap: wrap; align-items: flex-start; gap: 40px 56px">
                          <div style="flex: 1.2 1 420px; min-width: 0; display: flex; flex-direction: column; gap: 28px">
                            <span class="mono">About</span>
                            <h2 style="margin: 0; font-family: 'Bricolage Grotesque', system-ui, sans-serif; font-weight: 600; font-size: clamp(32px, 4.4vw, 64px); line-height: 1.04; letter-spacing: -0.03em; text-wrap: balance">{{ c.about.statement }}</h2>
                            <p style="margin: 0; max-width: 52ch; font-size: 18px; line-height: 1.6; color: #3B4350">{{ c.about.intro }}</p>
                            <div style="display: flex; flex-direction: column; gap: 12px">
                              <span class="mono">Skills</span>
                              <div style="display: flex; flex-wrap: wrap; gap: 8px">
                                <sc-for list="{{ skills }}" as="sk" hint-placeholder-count="6">
                                  <span class="chip">{{ sk }}</span>
                                </sc-for>
                              </div>
                            </div>
                          </div>
                          <div class="abp" style="flex: 1 1 300px; min-width: 0; max-width: 460px">
                            <div style="position: relative; width: 100%; aspect-ratio: 4 / 5; overflow: hidden; isolation: isolate; border-radius: 32px; background: {{ me.tintBg }}; box-shadow: inset 0 1px 0 rgba(255,255,255,.3), 0 24px 40px -16px rgba(20,23,28,.55)">
                              <span aria-hidden="true" style="position: absolute; right: -14%; top: -10%; width: 62%; aspect-ratio: 1 / 1; border-radius: 50%; background: #FF6B4A"></span>
                              <span aria-hidden="true" style="position: absolute; left: -10%; bottom: -8%; width: 56%; aspect-ratio: 1 / 1; border-radius: 28%; background: #F3F5F8"></span>
                              <img src="{{ me.photo }}" alt="" draggable="false" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: {{ me.photoPos }}; filter: {{ me.imgFilter }}; mix-blend-mode: {{ me.imgBlend }}"><span aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(20,23,28,.34), rgba(20,23,28,0) 55%)"></span>
                            </div>
                          </div>
                        </div>
                      </section>


`,
  experience: `
                <!-- EXPERIENCE -->

                      <section class="sec" style="order: 1; position: relative; flex: 0 0 100%; width: 100%; height: 100%; box-sizing: border-box; overflow: hidden; display: flex; flex-direction: column">
                        <div aria-hidden="true" style="position: absolute; right: 2%; bottom: 90px; z-index: 0; pointer-events: none; font-family: 'Bricolage Grotesque', system-ui, sans-serif; font-weight: 800; font-size: clamp(120px, 22vw, 300px); line-height: 0.8; letter-spacing: -0.04em; color: #E4E7EC; -webkit-text-stroke: 3px rgba(20,23,28,0.13); paint-order: stroke fill; white-space: nowrap; transform: translateX({{ gw1 }}); transition: transform .95s cubic-bezier(.7,0,.2,1)">Roles</div>
                        <div style="position: relative; z-index: 1; width: 100%; max-width: 1240px; flex: 1; min-height: 0; margin: 0 auto; box-sizing: border-box; padding: 16px clamp(20px, 4vw, 56px) 0; display: flex; flex-direction: column; gap: 24px">

                          <div style="flex: none; display: flex; align-items: flex-start; justify-content: space-between; gap: 24px">
                            <div style="min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 14px">
                              <span class="mono" style="display: grid; overflow: hidden; padding-bottom: 3px">
                                <span class="sw" aria-hidden="{{ jhide0 }}" style="grid-area: 1 / 1; transform: translateY({{ jhY0 }}); opacity: {{ jhO0 }}">Experience</span>
                                <span class="sw" aria-hidden="{{ jhide1 }}" style="grid-area: 1 / 1; transform: translateY({{ jhY1 }}); opacity: {{ jhO1 }}">Job title</span>
                              </span>
                              <h2 style="margin: -0.06em 0 -0.1em; padding: 0.06em 0 0.1em; display: grid; overflow: hidden; font-family: 'Bricolage Grotesque', system-ui, sans-serif; font-weight: 600; font-size: clamp(28px, 3.6vw, 52px); line-height: 1.04; letter-spacing: -0.03em; text-wrap: balance">
                                <span class="sw" aria-hidden="{{ jhide0 }}" style="grid-area: 1 / 1; max-width: 22ch; transform: translateY({{ jhY0 }}); opacity: {{ jhO0 }}">I like how I work through challanges</span>
                                <span class="sw" aria-hidden="{{ jhide1 }}" style="grid-area: 1 / 1; transform: translateY({{ jhY1 }}); opacity: {{ jhO1 }}"><span>{{ headR }}</span><span style="color: #5B6472"> at {{ headC }}</span></span>
                              </h2>
                            </div>
                          </div>

                          <sc-if value="{{ jshowList }}" hint-placeholder-val="{{ true }}">
                            <div class="wk {{ jlayerCls }}">
                              <div class="wk-l ent d2">
                                <span class="mono mh" style="padding: 4px 4px 12px">Tap a role to see products and commitments</span>
                                <sc-for list="{{ jobs }}" as="j" hint-placeholder-count="6">
                                  <button class="row jr" onClick="{{ j.open }}" onMouseEnter="{{ j.pick }}" onFocus="{{ j.pick }}" style="display: flex; align-items: center; gap: 18px; width: 100%; box-sizing: border-box; padding: 16px 4px; background: none; border: 0; border-bottom: 1px solid #C2C9D4; text-align: left; cursor: pointer; color: {{ j.ink }}; transition: color .3s">
                                    <span class="jy" style="flex: none; width: 112px; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.04em; color: {{ j.nInk }}">{{ j.y }}</span>
                                    <span class="rt" style="flex: 1; min-width: 0">
                                      <span style="display: block; font-family: 'Bricolage Grotesque', system-ui, sans-serif; font-weight: 600; font-size: clamp(20px, 2.1vw, 26px); line-height: 1.15; letter-spacing: -0.02em">{{ j.r }}</span>
                                      <span style="display: block; font-size: 14px; color: #5B6472">{{ j.c }}</span>
                                    </span>
                                    <svg class="ar" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                                  </button>
                                </sc-for>
                              </div>
                              <div class="wk-r wk-prev scr ent d3" style="display: flex; flex-direction: column; gap: 24px">
                                <div class="panel hc" style="box-sizing: border-box; padding: 24px; border-radius: 24px; display: flex; flex-direction: column; gap: 10px">
                                  <span class="mono">{{ jc.y }}</span>
                                  <span style="font-family: 'Bricolage Grotesque', system-ui, sans-serif; font-weight: 600; font-size: 24px; line-height: 1.15; letter-spacing: -0.02em">{{ jc.r }}</span>
                                  <span style="color: #5B6472">{{ jc.c }}</span>
                                  <span style="color: #3B4350">{{ jc.sum }}</span>
                                  <span class="mono" style="padding-top: 6px">Worked on</span>
                                  <div style="display: flex; flex-wrap: wrap; gap: 8px">
                                    <sc-for list="{{ jc.products }}" as="pr" hint-placeholder-count="3">
                                      <span class="chip">{{ pr }}</span>
                                    </sc-for>
                                  </div>
                                  <span class="mono" style="padding-top: 6px">Select a role to see products and commitments</span>
                                </div>
                              </div>
                            </div>
                          </sc-if>

                          <sc-if value="{{ jshowCase }}" hint-placeholder-val="{{ false }}">
                            <div class="cs scr {{ jlayerCls }}">

                              <div class="ent d1" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 24px">
                                <button class="btn back" onClick="{{ closeJob }}">
                                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>
                                  <span>All roles</span>
                                </button>
                                <span style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.04em; color: #5B6472">{{ jc.y }}</span>
                              </div>

                              <p class="ent d2 sum">{{ jc.sum }}</p>

                              <div class="ent d3 cr">
                                <div class="crow"><span class="lbl">Products and projects</span>
                                  <div class="bl">
                                    <sc-for list="{{ jc.products }}" as="pr" hint-placeholder-count="3">
                                      <span style="font-size: 18px; line-height: 1.5; color: #3B4350">{{ pr }}</span>
                                    </sc-for>
                                  </div>
                                </div>
                                <div class="crow"><span class="lbl">Commitments</span>
                                  <div class="bl">
                                    <sc-for list="{{ jc.commits }}" as="cm" hint-placeholder-count="3">
                                      <span style="font-size: 18px; line-height: 1.5; color: #3B4350">{{ cm }}</span>
                                    </sc-for>
                                  </div>
                                </div>
                                <div class="crow"><span class="lbl">Tools</span>
                                  <div style="display: flex; flex-wrap: wrap; gap: 8px; flex: 1 1 360px; min-width: 0">
                                    <sc-for list="{{ jc.tools }}" as="tl" hint-placeholder-count="4">
                                      <span class="chip">{{ tl }}</span>
                                    </sc-for>
                                  </div>
                                </div>
                                <div class="crow"><span class="lbl">Outcome</span><p class="ctxt">{{ jc.outcome }}</p></div>
                              </div>

                              <div class="ent d6" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px; padding-top: 32px; border-top: 1px solid #C2C9D4">
                                <button class="btn back" onClick="{{ closeJob }}">
                                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>
                                  <span>Back to experience</span>
                                </button>
                                <button class="key" onClick="{{ nextJob }}" style="display: inline-flex; align-items: center; gap: 14px; min-height: 56px; max-width: 100%; padding: 0 24px; border: 0; border-radius: 18px; cursor: pointer; color: #F3F5F8; font-size: 16px; font-weight: 700">
                                  <span style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; opacity: 0.7">Next</span>
                                  <span>{{ nextJobT }}</span>
                                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                                </button>
                              </div>

                            </div>
                          </sc-if>
                        </div>
                      </section>


`,
  lab: `                        <!-- LAB -->
                        <section
                            class="sec"
                            style="
                                order: 3;
                                position: relative;
                                flex: 0 0 100%;
                                width: 100%;
                                height: 100%;
                                box-sizing: border-box;
                                overflow-x: hidden;
                                overflow-y: auto;
                            "
                        >
                            <div
                                aria-hidden="true"
                                style="position: absolute; right: 2%; bottom: 90px; z-index: 0; pointer-events: none; font-family: 'Bricolage Grotesque', system-ui, sans-serif; font-weight: 800; font-size: clamp(120px, 22vw, 300px); line-height: 0.8; letter-spacing: -0.04em; color: #E4E7EC; -webkit-text-stroke: 3px rgba(20,23,28,0.13); paint-order: stroke fill; white-space: nowrap; transform: translateX({{ gw3 }}); transition: transform .95s cubic-bezier(.7,0,.2,1)"
                            >
                                Lab
                            </div>
                            <div
                                style="
                                    position: relative;
                                    z-index: 1;
                                    max-width: 1240px;
                                    margin: 0 auto;
                                    box-sizing: border-box;
                                    padding: 16px clamp(20px, 4vw, 56px) 150px;
                                    display: flex;
                                    flex-direction: column;
                                    gap: 40px;
                                "
                            >
                                <div
                                    style="
                                        display: flex;
                                        flex-direction: column;
                                        gap: 14px;
                                    "
                                >
                                    <span class="mono">Lab</span>
                                    <h2
                                        style="
                                            margin: 0;
                                            max-width: 18ch;
                                            font-family:
                                                &quot;Bricolage Grotesque&quot;,
                                                system-ui, sans-serif;
                                            font-weight: 600;
                                            font-size: clamp(30px, 4vw, 56px);
                                            line-height: 1.04;
                                            letter-spacing: -0.03em;
                                            text-wrap: balance;
                                        "
                                    >
                                        Small details, built to be pressed
                                    </h2>
                                    <span
                                        style="max-width: 56ch; color: #3b4350"
                                        >[Swap these for your own experiments, side projects and half-finished ideas. Small is fine here.]</span
                                    >
                                    <button
                                        class="press"
                                        onClick="{{ toggleSnd }}"
                                        aria-pressed="{{ snd }}"
                                        style="
                                            display: inline-flex;
                                            align-items: center;
                                            gap: 10px;
                                            align-self: flex-start;
                                            height: 40px;
                                            padding: 0 16px;
                                            border: 0;
                                            border-radius: 20px;
                                            cursor: pointer;
                                            background: linear-gradient(
                                                #f8f9fb,
                                                #e3e7ee
                                            );
                                            box-shadow:
                                                inset 0 1px 0 #fff,
                                                0 2px 0 #b5bdca,
                                                0 8px 14px -8px
                                                    rgba(20, 23, 28, 0.4);
                                            color: #14171c;
                                            font-family:
                                                &quot;JetBrains Mono&quot;,
                                                ui-monospace, monospace;
                                            font-size: 12px;
                                            letter-spacing: 0.06em;
                                            text-transform: uppercase;
                                        "
                                    >
                                        <svg
                                            aria-hidden="true"
                                            width="18"
                                            height="18"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            stroke-width="1.8"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                        >
                                            <path d="M4 9v6h4l5 4V5L8 9H4z" />
                                            <path d="M16.5 8.5a5 5 0 0 1 0 7" />
                                        </svg>
                                        <span>{{ sndLabel }}</span>
                                    </button>
                                </div>
                                <div
                                    style="
                                        display: flex;
                                        flex-wrap: wrap;
                                        gap: 20px;
                                    "
                                >
                                    <div
                                        class="panel"
                                        style="
                                            flex: 1 1 280px;
                                            min-width: 0;
                                            box-sizing: border-box;
                                            min-height: 240px;
                                            padding: 28px;
                                            border-radius: 24px;
                                            display: flex;
                                            flex-direction: column;
                                            justify-content: space-between;
                                            gap: 24px;
                                        "
                                    >
                                        <span class="mono">Switch</span>
                                        <button
                                            class="swb"
                                            onClick="{{ toggleSw }}"
                                            aria-pressed="{{ swOn }}"
                                            aria-label="Notifications"
                                            style="position: relative; align-self: flex-start; width: 88px; height: 48px; padding: 0; border: 0; border-radius: 24px; cursor: pointer; background: {{ swBg }}; box-shadow: inset 0 3px 7px rgba(0,0,0,0.5), inset 0 -1px 0 rgba(255,255,255,0.25), 0 1px 0 #FFFFFF; transition: background .35s"
                                        >
                                            <span
                                                class="knob"
                                                style="position: absolute; top: 5px; left: {{ knobLeft }}; width: 38px; height: 38px; border-radius: 50%; transform-origin: {{ knobOrigin }}"
                                            ></span>
                                        </button>
                                        <span
                                            style="
                                                font-family:
                                                    &quot;Bricolage Grotesque&quot;,
                                                    system-ui, sans-serif;
                                                font-weight: 600;
                                                font-size: 28px;
                                                letter-spacing: -0.02em;
                                            "
                                            >{{ swLabel }}</span
                                        >
                                    </div>

                                    <div
                                        class="panel"
                                        style="
                                            flex: 1 1 280px;
                                            min-width: 0;
                                            box-sizing: border-box;
                                            min-height: 240px;
                                            padding: 28px;
                                            border-radius: 24px;
                                            display: flex;
                                            flex-direction: column;
                                            justify-content: space-between;
                                            gap: 24px;
                                        "
                                    >
                                        <span class="mono">Stepper</span>
                                        <div
                                            style="
                                                display: flex;
                                                align-items: center;
                                                gap: 16px;
                                            "
                                        >
                                            <button
                                                class="key"
                                                onClick="{{ dec }}"
                                                disabled="{{ minDis }}"
                                                aria-label="Decrease"
                                                style="flex: none; width: 48px; height: 48px; padding: 0; display: flex; align-items: center; justify-content: center; border: 0; border-radius: 16px; cursor: pointer; color: #F3F5F8; opacity: {{ minOp }}"
                                            >
                                                <svg
                                                    aria-hidden="true"
                                                    width="20"
                                                    height="20"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    stroke-width="2.2"
                                                    stroke-linecap="round"
                                                >
                                                    <path d="M5 12h14" />
                                                </svg>
                                            </button>
                                            <span
                                                style="
                                                    flex: 1;
                                                    min-width: 0;
                                                    box-sizing: border-box;
                                                    padding: 10px 0;
                                                    border-radius: 16px;
                                                    background: #14171c;
                                                    box-shadow:
                                                        inset 0 3px 8px
                                                            rgba(0, 0, 0, 0.7),
                                                        0 1px 0 #ffffff;
                                                    text-align: center;
                                                    color: #f3f5f8;
                                                    font-family:
                                                        &quot;Bricolage Grotesque&quot;,
                                                        system-ui, sans-serif;
                                                    font-weight: 700;
                                                    font-size: 56px;
                                                    line-height: 1;
                                                    letter-spacing: -0.04em;
                                                    font-variant-numeric: tabular-nums;
                                                "
                                                >{{ n }}</span
                                            >
                                            <button
                                                class="key"
                                                onClick="{{ inc }}"
                                                disabled="{{ maxDis }}"
                                                aria-label="Increase"
                                                style="flex: none; width: 48px; height: 48px; padding: 0; display: flex; align-items: center; justify-content: center; border: 0; border-radius: 16px; cursor: pointer; color: #F3F5F8; opacity: {{ maxOp }}"
                                            >
                                                <svg
                                                    aria-hidden="true"
                                                    width="20"
                                                    height="20"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    stroke-width="2.2"
                                                    stroke-linecap="round"
                                                >
                                                    <path
                                                        d="M12 5v14M5 12h14"
                                                    />
                                                </svg>
                                            </button>
                                        </div>
                                        <span style="color: #3b4350"
                                            >Range 0 to 9</span
                                        >
                                    </div>

                                    <div
                                        class="panel"
                                        style="
                                            flex: 1 1 280px;
                                            min-width: 0;
                                            box-sizing: border-box;
                                            min-height: 240px;
                                            padding: 28px;
                                            border-radius: 24px;
                                            display: flex;
                                            flex-direction: column;
                                            justify-content: space-between;
                                            gap: 24px;
                                        "
                                    >
                                        <span class="mono">Segmented</span>
                                        <div
                                            style="
                                                position: relative;
                                                display: grid;
                                                grid-template-columns: repeat(
                                                    3,
                                                    minmax(0, 1fr)
                                                );
                                                height: 52px;
                                                box-sizing: border-box;
                                                padding: 4px;
                                                border-radius: 18px;
                                                background: #14171c;
                                                box-shadow: inset 0 3px 7px
                                                    rgba(0, 0, 0, 0.6);
                                            "
                                        >
                                            <span
                                                class="thumb"
                                                style="position: absolute; top: 4px; bottom: 4px; left: calc(4px + {{ seg }} * (100% - 8px) / 3); width: calc((100% - 8px) / 3); border-radius: 14px"
                                            ></span>
                                            <button
                                                class="dk"
                                                onClick="{{ sg0 }}"
                                                style="position: relative; z-index: 1; background: none; border: 0; border-radius: 14px; cursor: pointer; font-size: 14px; font-weight: 700; color: {{ sc0 }}"
                                            >
                                                Day
                                            </button>
                                            <button
                                                class="dk"
                                                onClick="{{ sg1 }}"
                                                style="position: relative; z-index: 1; background: none; border: 0; border-radius: 14px; cursor: pointer; font-size: 14px; font-weight: 700; color: {{ sc1 }}"
                                            >
                                                Week
                                            </button>
                                            <button
                                                class="dk"
                                                onClick="{{ sg2 }}"
                                                style="position: relative; z-index: 1; background: none; border: 0; border-radius: 14px; cursor: pointer; font-size: 14px; font-weight: 700; color: {{ sc2 }}"
                                            >
                                                Month
                                            </button>
                                        </div>
                                        <span
                                            style="
                                                font-family:
                                                    &quot;Bricolage Grotesque&quot;,
                                                    system-ui, sans-serif;
                                                font-weight: 600;
                                                font-size: 28px;
                                                letter-spacing: -0.02em;
                                            "
                                            >{{ segText }}</span
                                        >
                                    </div>
                                </div>
                            </div>
                        </section>

`,
  contact: `                        <!-- CONTACT -->
                        <section
                            class="sec"
                            style="
                                order: 4;
                                position: relative;
                                flex: 0 0 100%;
                                width: 100%;
                                height: 100%;
                                box-sizing: border-box;
                                overflow-x: hidden;
                                overflow-y: auto;
                            "
                        >
                            <div
                                aria-hidden="true"
                                style="position: absolute; right: 2%; bottom: 90px; z-index: 0; pointer-events: none; font-family: 'Bricolage Grotesque', system-ui, sans-serif; font-weight: 800; font-size: clamp(120px, 22vw, 300px); line-height: 0.8; letter-spacing: -0.04em; color: #E4E7EC; -webkit-text-stroke: 3px rgba(20,23,28,0.13); paint-order: stroke fill; white-space: nowrap; transform: translateX({{ gw4 }}); transition: transform .95s cubic-bezier(.7,0,.2,1)"
                            >
                                Hello
                            </div>
                            <div
                                style="
                                    position: relative;
                                    z-index: 1;
                                    max-width: 1240px;
                                    margin: 0 auto;
                                    box-sizing: border-box;
                                    padding: 16px clamp(20px, 4vw, 56px) 150px;
                                    display: flex;
                                    flex-direction: column;
                                    gap: 40px;
                                "
                            >
                                <div
                                    style="
                                        display: flex;
                                        flex-direction: column;
                                        gap: 14px;
                                    "
                                >
                                    <span class="mono">Contact</span>
                                    <h2
                                        style="
                                            margin: 0;
                                            max-width: 12ch;
                                            font-family:
                                                &quot;Bricolage Grotesque&quot;,
                                                system-ui, sans-serif;
                                            font-weight: 700;
                                            font-size: clamp(48px, 8vw, 112px);
                                            line-height: 0.92;
                                            letter-spacing: -0.04em;
                                            text-wrap: balance;
                                        "
                                    >
                                        Let's make something.
                                    </h2>
                                    <span
                                        style="max-width: 56ch; color: #3b4350"
                                        >{{ me.availability }}</span
                                    >
                                    <div class="soc">
                                        <a
                                            class="press"
                                            href="{{ me.liUrl }}"
                                            target="_blank"
                                            rel="noopener"
                                            aria-label="LinkedIn"
                                            style="
                                                display: inline-flex;
                                                align-items: center;
                                                gap: 12px;
                                                height: 56px;
                                                padding: 0 22px 0 8px;
                                                border-radius: 28px;
                                                text-decoration: none;
                                                color: #14171c;
                                                background: linear-gradient(
                                                    #f8f9fb,
                                                    #e3e7ee
                                                );
                                                box-shadow:
                                                    inset 0 1px 0 #fff,
                                                    0 4px 0 #b5bdca,
                                                    0 12px 18px -10px
                                                        rgba(20, 23, 28, 0.45);
                                            "
                                        >
                                            <span
                                                style="
                                                    display: inline-flex;
                                                    align-items: center;
                                                    justify-content: center;
                                                    width: 40px;
                                                    height: 40px;
                                                    border-radius: 50%;
                                                    background: #2b4bff;
                                                    color: #ffffff;
                                                    box-shadow: inset 0 1px 0
                                                        rgba(255, 255, 255, 0.3);
                                                "
                                            >
                                                <svg
                                                    aria-hidden="true"
                                                    width="18"
                                                    height="18"
                                                    viewBox="0 0 24 24"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        d="M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9.75h4v11.5H3zM9.5 9.75h3.83v1.57h.06c.53-1 1.84-2.07 3.78-2.07 4.04 0 4.78 2.66 4.78 6.12v5.88h-4v-5.21c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.3h-4z"
                                                    />
                                                </svg>
                                            </span>
                                            <span
                                                style="
                                                    display: flex;
                                                    flex-direction: column;
                                                    line-height: 1.15;
                                                "
                                            >
                                                <span
                                                    style="
                                                        font-family:
                                                            &quot;Bricolage Grotesque&quot;,
                                                            system-ui,
                                                            sans-serif;
                                                        font-weight: 700;
                                                        font-size: 17px;
                                                        letter-spacing: -0.01em;
                                                    "
                                                    >LinkedIn</span
                                                >
                                                <span
                                                    style="
                                                        font-family:
                                                            &quot;JetBrains Mono&quot;,
                                                            ui-monospace,
                                                            monospace;
                                                        font-size: 11px;
                                                        color: #5b6472;
                                                    "
                                                    >{{ me.liHandle }}</span
                                                >
                                            </span>
                                        </a>
                                        <a
                                            class="press"
                                            href="{{ me.ghUrl }}"
                                            target="_blank"
                                            rel="noopener"
                                            aria-label="GitHub"
                                            style="
                                                display: inline-flex;
                                                align-items: center;
                                                gap: 12px;
                                                height: 56px;
                                                padding: 0 22px 0 8px;
                                                border-radius: 28px;
                                                text-decoration: none;
                                                color: #14171c;
                                                background: linear-gradient(
                                                    #f8f9fb,
                                                    #e3e7ee
                                                );
                                                box-shadow:
                                                    inset 0 1px 0 #fff,
                                                    0 4px 0 #b5bdca,
                                                    0 12px 18px -10px
                                                        rgba(20, 23, 28, 0.45);
                                            "
                                        >
                                            <span
                                                style="
                                                    display: inline-flex;
                                                    align-items: center;
                                                    justify-content: center;
                                                    width: 40px;
                                                    height: 40px;
                                                    border-radius: 50%;
                                                    background: #14171c;
                                                    color: #f3f5f8;
                                                    box-shadow: inset 0 1px 0
                                                        rgba(255, 255, 255, 0.2);
                                                "
                                            >
                                                <svg
                                                    aria-hidden="true"
                                                    width="19"
                                                    height="19"
                                                    viewBox="0 0 24 24"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        d="M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 015.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z"
                                                    />
                                                </svg>
                                            </span>
                                            <span
                                                style="
                                                    display: flex;
                                                    flex-direction: column;
                                                    line-height: 1.15;
                                                "
                                            >
                                                <span
                                                    style="
                                                        font-family:
                                                            &quot;Bricolage Grotesque&quot;,
                                                            system-ui,
                                                            sans-serif;
                                                        font-weight: 700;
                                                        font-size: 17px;
                                                        letter-spacing: -0.01em;
                                                    "
                                                    >GitHub</span
                                                >
                                                <span
                                                    style="
                                                        font-family:
                                                            &quot;JetBrains Mono&quot;,
                                                            ui-monospace,
                                                            monospace;
                                                        font-size: 11px;
                                                        color: #5b6472;
                                                    "
                                                    >{{ me.ghHandle }}</span
                                                >
                                            </span>
                                        </a>
                                    </div>
                                </div>
                                <div
                                    style="
                                        max-width: 1000px;
                                        display: flex;
                                        flex-direction: column;
                                        gap: 22px;
                                    "
                                >
                                    <span class="mono"
                                        >Start a conversation</span
                                    >
                                    <sc-if
                                        value="{{ formOpen }}"
                                        hint-placeholder-val="{{ true }}"
                                    >
                                        <div
                                            style="
                                                font-family:
                                                    &quot;Bricolage Grotesque&quot;,
                                                    system-ui, sans-serif;
                                                font-weight: 600;
                                                font-size: clamp(
                                                    22px,
                                                    3.4vw,
                                                    38px
                                                );
                                                line-height: 1.75;
                                                letter-spacing: -0.02em;
                                                text-wrap: pretty;
                                            "
                                        >
                                            Hi, I'm
                                            <input
                                                class="fi"
                                                id="f-name"
                                                aria-label="Your name"
                                                placeholder="your name"
                                                value="{{ fName }}"
                                                onInput="{{ inName }}"
                                                style="width: {{ wName }}"
                                            />,
                                            <input
                                                class="fi"
                                                id="f-role"
                                                aria-label="Your role"
                                                placeholder="your role"
                                                value="{{ fRole }}"
                                                onInput="{{ inRole }}"
                                                style="width: {{ wRole }}"
                                            />
                                            at
                                            <input
                                                class="fi"
                                                id="f-co"
                                                aria-label="Your company"
                                                placeholder="company"
                                                value="{{ fCo }}"
                                                onInput="{{ inCo }}"
                                                style="width: {{ wCo }}"
                                            />. I'm looking for help with
                                            <span
                                                style="
                                                    display: inline-flex;
                                                    flex-wrap: wrap;
                                                    gap: 8px;
                                                    vertical-align: middle;
                                                "
                                            >
                                                <sc-for
                                                    list="{{ types }}"
                                                    as="t"
                                                    hint-placeholder-count="4"
                                                >
                                                    <button
                                                        class="press"
                                                        onClick="{{ t.go }}"
                                                        style="height: 38px; padding: 0 16px; border: 0; border-radius: 19px; cursor: pointer; font-family: 'DM Sans', system-ui, sans-serif; font-size: 15px; font-weight: 600; letter-spacing: 0; background: {{ t.bg }}; color: {{ t.fg }}; box-shadow: {{ t.sh }}"
                                                    >
                                                        {{ t.n }}
                                                    </button>
                                                </sc-for>
                                            </span>
                                            and I'd like it done
                                            <span
                                                style="
                                                    display: inline-flex;
                                                    flex-wrap: wrap;
                                                    gap: 8px;
                                                    vertical-align: middle;
                                                "
                                            >
                                                <sc-for
                                                    list="{{ times }}"
                                                    as="t"
                                                    hint-placeholder-count="4"
                                                >
                                                    <button
                                                        class="press"
                                                        onClick="{{ t.go }}"
                                                        style="height: 38px; padding: 0 16px; border: 0; border-radius: 19px; cursor: pointer; font-family: 'DM Sans', system-ui, sans-serif; font-size: 15px; font-weight: 600; letter-spacing: 0; background: {{ t.bg }}; color: {{ t.fg }}; box-shadow: {{ t.sh }}"
                                                    >
                                                        {{ t.n }}
                                                    </button>
                                                </sc-for>
                                            </span>
                                            My budget is around
                                            <input
                                                class="fi"
                                                id="f-bud"
                                                aria-label="Budget"
                                                placeholder="a range"
                                                value="{{ fBud }}"
                                                onInput="{{ inBud }}"
                                                style="width: {{ wBud }}"
                                            />. Reach me at
                                            <input
                                                class="fi"
                                                id="f-mail"
                                                aria-label="Your email"
                                                placeholder="you@email.com"
                                                value="{{ fMail }}"
                                                onInput="{{ inMail }}"
                                                style="width: {{ wMail }}"
                                            />. A bit more:
                                            <input
                                                class="fi"
                                                id="f-note"
                                                aria-label="More detail"
                                                placeholder="tell me about it"
                                                value="{{ fNote }}"
                                                onInput="{{ inNote }}"
                                                style="width: {{ wNote }}; max-width: 100%"
                                            />
                                            <button
                                                class="press"
                                                onClick="{{ send }}"
                                                aria-label="Send inquiry"
                                                style="
                                                    display: inline-flex;
                                                    align-items: center;
                                                    justify-content: center;
                                                    width: 52px;
                                                    height: 52px;
                                                    margin-left: 8px;
                                                    vertical-align: middle;
                                                    border: 0;
                                                    border-radius: 50%;
                                                    cursor: pointer;
                                                    background: #2b4bff;
                                                    color: #ffffff;
                                                    box-shadow:
                                                        inset 0 1px 0
                                                            rgba(
                                                                255,
                                                                255,
                                                                255,
                                                                0.3
                                                            ),
                                                        0 4px 0 #1a32b8,
                                                        0 10px 16px -6px
                                                            rgba(
                                                                43,
                                                                75,
                                                                255,
                                                                0.5
                                                            );
                                                "
                                            >
                                                <svg
                                                    aria-hidden="true"
                                                    width="22"
                                                    height="22"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    stroke-width="2.2"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                >
                                                    <path
                                                        d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
                                                    />
                                                </svg>
                                            </button>
                                        </div>
                                        <sc-if
                                            value="{{ formErr }}"
                                            hint-placeholder-val="{{ false }}"
                                        >
                                            <span
                                                style="
                                                    color: #c2371b;
                                                    font-weight: 600;
                                                "
                                                >Add your name and email so I can reply.</span
                                            >
                                        </sc-if>
                                    </sc-if>
                                    <sc-if
                                        value="{{ formSent }}"
                                        hint-placeholder-val="{{ false }}"
                                    >
                                        <div
                                            style="
                                                display: flex;
                                                flex-direction: column;
                                                gap: 16px;
                                                padding: 24px;
                                                border-radius: 20px;
                                                background: #f3f5f8;
                                                box-shadow:
                                                    inset 0 1px 0 #fff,
                                                    0 10px 24px -14px
                                                        rgba(20, 23, 28, 0.4);
                                            "
                                        >
                                            <span
                                                style="
                                                    font-family:
                                                        &quot;Bricolage Grotesque&quot;,
                                                        system-ui, sans-serif;
                                                    font-weight: 700;
                                                    font-size: clamp(
                                                        24px,
                                                        3vw,
                                                        32px
                                                    );
                                                    letter-spacing: -0.02em;
                                                "
                                                >Your email app should open with this message.</span
                                            >
                                            <span
                                                style="
                                                    max-width: 60ch;
                                                    color: #3b4350;
                                                "
                                                >If nothing opens, copy it and send it to {{ me.email }}.</span
                                            >
                                            <div
                                                style="
                                                    white-space: pre-wrap;
                                                    padding: 16px 18px;
                                                    border-radius: 14px;
                                                    background: #e4e7ec;
                                                    box-shadow: inset 0 2px 5px
                                                        rgba(20, 23, 28, 0.2);
                                                    font-size: 15px;
                                                    line-height: 1.6;
                                                "
                                            >
                                                {{ draft }}
                                            </div>
                                            <div
                                                style="
                                                    display: flex;
                                                    flex-wrap: wrap;
                                                    gap: 12px;
                                                "
                                            >
                                                <button
                                                    class="press"
                                                    onClick="{{ copyDraft }}"
                                                    style="height: 48px; padding: 0 22px; border: 0; border-radius: 24px; cursor: pointer; background: {{ draftBg }}; color: #FFFFFF; font-size: 15px; font-weight: 700; transition: background .3s"
                                                >
                                                    {{ draftLabel }}
                                                </button>
                                                <button
                                                    class="press"
                                                    onClick="{{ editForm }}"
                                                    style="
                                                        height: 48px;
                                                        padding: 0 22px;
                                                        border: 0;
                                                        border-radius: 24px;
                                                        cursor: pointer;
                                                        background: #14171c;
                                                        color: #f3f5f8;
                                                        font-size: 15px;
                                                        font-weight: 700;
                                                    "
                                                >
                                                    Edit message
                                                </button>
                                            </div>
                                        </div>
                                    </sc-if>
                                </div>
                                <div
                                    style="
                                        display: flex;
                                        flex-wrap: wrap;
                                        align-items: flex-start;
                                        gap: 48px;
                                    "
                                >
                                    <div
                                        style="
                                            flex: 1 1 380px;
                                            min-width: 0;
                                            display: flex;
                                            flex-direction: column;
                                            gap: 16px;
                                        "
                                    >
                                        <span class="mono">Email</span>
                                        <div
                                            style="
                                                display: flex;
                                                flex-wrap: wrap;
                                                align-items: center;
                                                gap: 16px;
                                            "
                                        >
                                            <span
                                                style="
                                                    min-width: 0;
                                                    font-family:
                                                        &quot;Bricolage Grotesque&quot;,
                                                        system-ui, sans-serif;
                                                    font-weight: 600;
                                                    font-size: clamp(
                                                        24px,
                                                        3vw,
                                                        40px
                                                    );
                                                    letter-spacing: -0.02em;
                                                    overflow-wrap: anywhere;
                                                "
                                                >{{ me.email }}</span
                                            >
                                            <button
                                                class="press"
                                                onClick="{{ copy }}"
                                                style="display: inline-flex; align-items: center; justify-content: center; min-width: 104px; height: 48px; padding: 0 22px; border: 0; border-radius: 24px; cursor: pointer; background: {{ copyBg }}; color: #FFFFFF; font-size: 15px; font-weight: 700; transition: background .3s, transform .18s cubic-bezier(.16,1,.3,1)"
                                            >
                                                {{ copyLabel }}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

`,
  card: `                        <!-- CARD -->
                        <section
                            class="sec"
                            style="
                                order: 5;
                                position: relative;
                                flex: 0 0 100%;
                                width: 100%;
                                height: 100%;
                                box-sizing: border-box;
                                overflow-x: hidden;
                                overflow-y: auto;
                            "
                        >
                            <div
                                aria-hidden="true"
                                style="position: absolute; right: 2%; bottom: 90px; z-index: 0; pointer-events: none; font-family: 'Bricolage Grotesque', system-ui, sans-serif; font-weight: 800; font-size: clamp(120px, 22vw, 300px); line-height: 0.8; letter-spacing: -0.04em; color: #E4E7EC; -webkit-text-stroke: 3px rgba(20,23,28,0.13); paint-order: stroke fill; white-space: nowrap; transform: translateX({{ gw5 }}); transition: transform .95s cubic-bezier(.7,0,.2,1)"
                            >
                                Card
                            </div>
                            <div
                                style="
                                    position: relative;
                                    z-index: 1;
                                    max-width: 1240px;
                                    margin: 0 auto;
                                    box-sizing: border-box;
                                    padding: 16px clamp(20px, 4vw, 56px) 150px;
                                    display: flex;
                                    flex-direction: column;
                                    gap: 36px;
                                "
                            >
                                <div
                                    style="
                                        display: flex;
                                        flex-direction: column;
                                        gap: 14px;
                                    "
                                >
                                    <span class="mono">Digital card</span>
                                    <h2
                                        style="
                                            margin: 0;
                                            max-width: 12ch;
                                            font-family:
                                                &quot;Bricolage Grotesque&quot;,
                                                system-ui, sans-serif;
                                            font-weight: 700;
                                            font-size: clamp(44px, 7vw, 96px);
                                            line-height: 0.92;
                                            letter-spacing: -0.04em;
                                            text-wrap: balance;
                                        "
                                    >
                                        Nice to meet you.
                                    </h2>
                                </div>
                                <div
                                    style="
                                        display: flex;
                                        flex-direction: column;
                                        align-items: flex-start;
                                        gap: 24px;
                                    "
                                >
                                    <div
                                        id="card-stage"
                                        role="group"
                                        aria-label="Business card"
                                        onClick="{{ cardClick }}"
                                        onKeyDown="{{ cardKey }}"
                                        onPointerMove="{{ cardMove }}"
                                        onPointerDown="{{ cardDown }}"
                                        onPointerUp="{{ cardUp }}"
                                        onPointerLeave="{{ cardLeave }}"
                                        style="
                                            width: min(100%, 640px);
                                            aspect-ratio: 1.75 / 1;
                                            min-height: 232px;
                                            perspective: 1600px;
                                            cursor: pointer;
                                            touch-action: pan-y;
                                            border-radius: 22px;
                                        "
                                    >
                                        <div
                                            id="card-tilt"
                                            style="position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transform: {{ cardTilt }}; transition: transform .35s cubic-bezier(.2,.8,.2,1)"
                                        >
                                            <div
                                                style="position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transform: rotateY({{ flipDeg }}); transition: transform .9s cubic-bezier(.7,0,.2,1)"
                                            >
                                                <div
                                                    style="
                                                        position: absolute;
                                                        inset: 0;
                                                        box-sizing: border-box;
                                                        padding: clamp(
                                                            12px,
                                                            3vw,
                                                            22px
                                                        );
                                                        display: flex;
                                                        gap: clamp(
                                                            12px,
                                                            3vw,
                                                            22px
                                                        );
                                                        overflow: hidden;
                                                        border-radius: 22px;
                                                        background: linear-gradient(
                                                            145deg,
                                                            #232a34,
                                                            #14171c 60%
                                                        );
                                                        color: #f3f5f8;
                                                        box-shadow:
                                                            inset 0 1px 0
                                                                rgba(
                                                                    255,
                                                                    255,
                                                                    255,
                                                                    0.14
                                                                ),
                                                            0 24px 40px -14px
                                                                rgba(
                                                                    20,
                                                                    23,
                                                                    28,
                                                                    0.55
                                                                ),
                                                            0 3px 0 #05070a;
                                                        backface-visibility: hidden;
                                                        -webkit-backface-visibility: hidden;
                                                    "
                                                >
                                                    <div
                                                        style="
                                                            position: relative;
                                                            flex: none;
                                                            width: 38%;
                                                            min-width: 92px;
                                                            overflow: hidden;
                                                            isolation: isolate;
                                                            border-radius: 16px;
                                                            background: {{ me.tintBg }};
                                                            box-shadow:
                                                                inset 0 1px 0
                                                                    rgba(
                                                                        255,
                                                                        255,
                                                                        255,
                                                                        0.3
                                                                    ),
                                                                0 8px 16px -6px
                                                                    rgba(
                                                                        0,
                                                                        0,
                                                                        0,
                                                                        0.6
                                                                    );
                                                        "
                                                    >
                                                        <span
                                                            aria-hidden="true"
                                                            style="
                                                                position: absolute;
                                                                right: -14%;
                                                                top: -10%;
                                                                width: 62%;
                                                                aspect-ratio: 1 /
                                                                    1;
                                                                border-radius: 50%;
                                                                background: #ff6b4a;
                                                            "
                                                        ></span>
                                                        <span
                                                            aria-hidden="true"
                                                            style="
                                                                position: absolute;
                                                                left: -10%;
                                                                bottom: -8%;
                                                                width: 56%;
                                                                aspect-ratio: 1 /
                                                                    1;
                                                                border-radius: 28%;
                                                                background: #f3f5f8;
                                                            "
                                                        ></span>
                                                        <img
                                                            src="{{ me.photo }}"
                                                            alt=""
                                                            draggable="false"
                                                            style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: {{ me.photoPos }}; filter: {{ me.imgFilter }}; mix-blend-mode: {{ me.imgBlend }}"
                                                        /><span
                                                            aria-hidden="true"
                                                            style="
                                                                position: absolute;
                                                                inset: 0;
                                                                background: linear-gradient(
                                                                    to top,
                                                                    rgba(
                                                                        20,
                                                                        23,
                                                                        28,
                                                                        0.34
                                                                    ),
                                                                    rgba(
                                                                            20,
                                                                            23,
                                                                            28,
                                                                            0
                                                                        )
                                                                        55%
                                                                );
                                                            "
                                                        ></span>
                                                    </div>
                                                    <div
                                                        style="
                                                            position: relative;
                                                            min-width: 0;
                                                            flex: 1;
                                                            display: flex;
                                                            flex-direction: column;
                                                            justify-content: space-between;
                                                        "
                                                    >
                                                        <div
                                                            style="
                                                                display: flex;
                                                                flex-direction: column;
                                                                gap: 6px;
                                                            "
                                                        >
                                                            <span
                                                                style="
                                                                    font-family:
                                                                        &quot;Bricolage Grotesque&quot;,
                                                                        system-ui,
                                                                        sans-serif;
                                                                    font-weight: 800;
                                                                    font-size: clamp(
                                                                        22px,
                                                                        4.4vw,
                                                                        36px
                                                                    );
                                                                    letter-spacing: -0.03em;
                                                                    line-height: 1;
                                                                "
                                                                >{{ me.name
                                                                }}</span
                                                            >
                                                            <span
                                                                style="
                                                                    font-family:
                                                                        &quot;JetBrains Mono&quot;,
                                                                        ui-monospace,
                                                                        monospace;
                                                                    font-size: 11px;
                                                                    letter-spacing: 0.1em;
                                                                    text-transform: uppercase;
                                                                    color: #9aa3b2;
                                                                "
                                                                >{{ me.role
                                                                }}</span
                                                            >
                                                        </div>
                                                        <div
                                                            style="
                                                                display: flex;
                                                                flex-direction: column;
                                                                gap: 4px;
                                                                min-width: 0;
                                                            "
                                                        >
                                                            <span
                                                                style="
                                                                    font-family:
                                                                        &quot;JetBrains Mono&quot;,
                                                                        ui-monospace,
                                                                        monospace;
                                                                    font-size: 10px;
                                                                    letter-spacing: 0.1em;
                                                                    text-transform: uppercase;
                                                                    color: #9aa3b2;
                                                                "
                                                                >Email</span
                                                            >
                                                            <span
                                                                style="
                                                                    font-size: clamp(
                                                                        12px,
                                                                        2.4vw,
                                                                        16px
                                                                    );
                                                                    font-weight: 600;
                                                                    overflow-wrap: anywhere;
                                                                "
                                                                >{{ me.email
                                                                }}</span
                                                            >
                                                        </div>
                                                    </div>
                                                </div>
                                                <div
                                                    style="
                                                        position: absolute;
                                                        inset: 0;
                                                        box-sizing: border-box;
                                                        padding: clamp(
                                                                12px,
                                                                3vw,
                                                                22px
                                                            )
                                                            clamp(
                                                                16px,
                                                                4vw,
                                                                28px
                                                            );
                                                        display: flex;
                                                        flex-direction: column;
                                                        justify-content: center;
                                                        gap: clamp(
                                                            6px,
                                                            1.6vw,
                                                            10px
                                                        );
                                                        overflow: hidden;
                                                        border-radius: 22px;
                                                        background: linear-gradient(
                                                            160deg,
                                                            #ffffff,
                                                            #e4e7ec
                                                        );
                                                        color: #14171c;
                                                        box-shadow:
                                                            inset 0 1px 0 #fff,
                                                            0 24px 40px -14px
                                                                rgba(
                                                                    20,
                                                                    23,
                                                                    28,
                                                                    0.4
                                                                ),
                                                            0 3px 0 #aeb6c3;
                                                        transform: rotateY(
                                                            180deg
                                                        );
                                                        backface-visibility: hidden;
                                                        -webkit-backface-visibility: hidden;
                                                    "
                                                >
                                                    <a
                                                        class="row"
                                                        href="{{ me.liUrl }}"
                                                        target="_blank"
                                                        rel="noopener"
                                                        style="
                                                            display: flex;
                                                            align-items: center;
                                                            gap: 12px;
                                                            padding: clamp(
                                                                    3px,
                                                                    1vw,
                                                                    8px
                                                                )
                                                                2px;
                                                            border-bottom: 1px
                                                                solid #c2c9d4;
                                                        "
                                                    >
                                                        <span
                                                            class="rt"
                                                            style="
                                                                flex: 1;
                                                                min-width: 0;
                                                                font-family:
                                                                    &quot;Bricolage Grotesque&quot;,
                                                                    system-ui,
                                                                    sans-serif;
                                                                font-weight: 600;
                                                                font-size: clamp(
                                                                    16px,
                                                                    3.2vw,
                                                                    22px
                                                                );
                                                                letter-spacing: -0.02em;
                                                            "
                                                            >LinkedIn</span
                                                        >
                                                        <span
                                                            style="
                                                                flex: none;
                                                                font-family:
                                                                    &quot;JetBrains Mono&quot;,
                                                                    ui-monospace,
                                                                    monospace;
                                                                font-size: 11px;
                                                                color: #5b6472;
                                                            "
                                                            >{{ me.liHandle
                                                            }}</span
                                                        >
                                                        <svg
                                                            class="ar"
                                                            aria-hidden="true"
                                                            width="16"
                                                            height="16"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            stroke-width="2"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                        >
                                                            <path
                                                                d="M7 17L17 7M9 7h8v8"
                                                            />
                                                        </svg>
                                                    </a>
                                                    <a
                                                        class="row"
                                                        href="{{ me.ghUrl }}"
                                                        target="_blank"
                                                        rel="noopener"
                                                        style="
                                                            display: flex;
                                                            align-items: center;
                                                            gap: 12px;
                                                            padding: clamp(
                                                                    3px,
                                                                    1vw,
                                                                    8px
                                                                )
                                                                2px;
                                                            border-bottom: 1px
                                                                solid #c2c9d4;
                                                        "
                                                    >
                                                        <span
                                                            class="rt"
                                                            style="
                                                                flex: 1;
                                                                min-width: 0;
                                                                font-family:
                                                                    &quot;Bricolage Grotesque&quot;,
                                                                    system-ui,
                                                                    sans-serif;
                                                                font-weight: 600;
                                                                font-size: clamp(
                                                                    16px,
                                                                    3.2vw,
                                                                    22px
                                                                );
                                                                letter-spacing: -0.02em;
                                                            "
                                                            >GitHub</span
                                                        >
                                                        <span
                                                            style="
                                                                flex: none;
                                                                font-family:
                                                                    &quot;JetBrains Mono&quot;,
                                                                    ui-monospace,
                                                                    monospace;
                                                                font-size: 11px;
                                                                color: #5b6472;
                                                            "
                                                            >{{ me.ghHandle
                                                            }}</span
                                                        >
                                                        <svg
                                                            class="ar"
                                                            aria-hidden="true"
                                                            width="16"
                                                            height="16"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            stroke-width="2"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                        >
                                                            <path
                                                                d="M7 17L17 7M9 7h8v8"
                                                            />
                                                        </svg>
                                                    </a>
                                                    <sc-if
                                                        value="{{ me.hasPhone }}"
                                                        hint-placeholder-val="{{ true }}"
                                                        ><a
                                                            class="row"
                                                            href="{{ me.waUrl }}"
                                                            target="_blank"
                                                            rel="noopener"
                                                            style="
                                                                display: flex;
                                                                align-items: center;
                                                                gap: 12px;
                                                                padding: clamp(
                                                                        3px,
                                                                        1vw,
                                                                        8px
                                                                    )
                                                                    2px;
                                                                border-bottom: 1px
                                                                    solid
                                                                    #c2c9d4;
                                                            "
                                                        >
                                                            <span
                                                                class="rt"
                                                                style="
                                                                    flex: 1;
                                                                    min-width: 0;
                                                                    font-family:
                                                                        &quot;Bricolage Grotesque&quot;,
                                                                        system-ui,
                                                                        sans-serif;
                                                                    font-weight: 600;
                                                                    font-size: clamp(
                                                                        16px,
                                                                        3.2vw,
                                                                        22px
                                                                    );
                                                                    letter-spacing: -0.02em;
                                                                "
                                                                >WhatsApp</span
                                                            >
                                                            <span
                                                                style="
                                                                    flex: none;
                                                                    font-family:
                                                                        &quot;JetBrains Mono&quot;,
                                                                        ui-monospace,
                                                                        monospace;
                                                                    font-size: 11px;
                                                                    color: #5b6472;
                                                                "
                                                                >{{ me.phone
                                                                }}</span
                                                            >
                                                            <svg
                                                                class="ar"
                                                                aria-hidden="true"
                                                                width="16"
                                                                height="16"
                                                                viewBox="0 0 24 24"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                stroke-width="2"
                                                                stroke-linecap="round"
                                                                stroke-linejoin="round"
                                                            >
                                                                <path
                                                                    d="M7 17L17 7M9 7h8v8"
                                                                />
                                                            </svg> </a
                                                    ></sc-if>
                                                    <div
                                                        style="
                                                            display: flex;
                                                            align-items: center;
                                                            justify-content: space-between;
                                                            gap: 12px;
                                                            padding-top: 2px;
                                                        "
                                                    >
                                                        <span
                                                            style="
                                                                min-width: 0;
                                                                font-size: clamp(
                                                                    13px,
                                                                    2.6vw,
                                                                    17px
                                                                );
                                                                font-weight: 600;
                                                                overflow-wrap: anywhere;
                                                            "
                                                            >{{ me.email
                                                            }}</span
                                                        >
                                                        <button
                                                            class="press"
                                                            onClick="{{ copy }}"
                                                            style="flex: none; display: inline-flex; align-items: center; justify-content: center; min-width: 76px; height: 34px; padding: 0 14px; border: 0; border-radius: 17px; cursor: pointer; background: {{ copyBg }}; color: #FFFFFF; font-size: 13px; font-weight: 700; transition: background .3s, transform .18s cubic-bezier(.16,1,.3,1)"
                                                        >
                                                            {{ copyLabel }}
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <span class="mono"
                                        >Press the card to flip it. Move over it to tilt.</span
                                    >
                                </div>
                            </div>
                        </section>
                    </div>

                    <div
                        aria-hidden="true"
                        style="
                            position: absolute;
                            left: 0;
                            right: 0;
                            bottom: 0;
                            height: 140px;
                            z-index: 4;
                            pointer-events: none;
                            background: linear-gradient(
                                to top,
                                #e4e7ec 18%,
                                rgba(228, 231, 236, 0)
                            );
                        "
                    ></div>

`,
  shellEnd: `                    <nav aria-label="Sections" style="position: absolute; left: 50%; bottom: 22px; z-index: 5; transform: translateX(-50%); width: min(640px, calc(100% - 24px)); height: 68px; box-sizing: border-box; padding: 6px; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); border-radius: 26px; background: #14171C; box-shadow: inset 0 3px 8px rgba(0,0,0,0.65), inset 0 -1px 0 rgba(255,255,255,0.07), 0 22px 40px -14px rgba(20,23,28,0.55)">
                          <span aria-hidden="true" style="position: absolute; top: 6px; bottom: 6px; left: calc(6px + {{ tab }} * (100% - 12px) / 6); width: calc((100% - 12px) / 6); border-radius: 20px; background: #F3F5F8; box-shadow: inset 0 1px 0 #FFFFFF, 0 6px 14px rgba(0,0,0,0.5); transition: left .55s cubic-bezier(.16,1,.3,1)"></span>

                          <button class="dk" onClick="{{ go0 }}" aria-current="{{ cur0 }}" style="position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; padding: 0; background: none; border: 0; border-radius: 20px; cursor: pointer; color: {{ c0 }}; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; font-weight: 500; letter-spacing: 0.02em; text-transform: uppercase">
                            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>
                            <span>About</span>
                          </button>

                          <button class="dk" onClick="{{ go1 }}" aria-current="{{ cur1 }}" style="position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; padding: 0; background: none; border: 0; border-radius: 20px; cursor: pointer; color: {{ c1 }}; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; font-weight: 500; letter-spacing: 0.02em; text-transform: uppercase">
                            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/></svg>
                            <span class="lf">Experience</span><span class="ls">Exp.</span>
                          </button>

                          <button class="dk" onClick="{{ go2 }}" aria-current="{{ cur2 }}" style="position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; padding: 0; background: none; border: 0; border-radius: 20px; cursor: pointer; color: {{ c2 }}; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; font-weight: 500; letter-spacing: 0.02em; text-transform: uppercase">
                            <span style="position: relative; display: inline-flex">
                              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
                              <span style="position: absolute; top: -8px; right: -14px; min-width: 18px; height: 18px; box-sizing: border-box; padding: 0 5px; border-radius: 9px; background: #FF6B4A; color: #14171C; font-family: 'DM Sans', system-ui, sans-serif; font-size: 10px; font-weight: 700; line-height: 18px; text-align: center; box-shadow: 0 0 0 2px {{ r2 }}; transition: box-shadow .3s">{{ workCount }}</span>
                            </span>
                            <span>Work</span>
                          </button>

                          <button class="dk" onClick="{{ go3 }}" aria-current="{{ cur3 }}" style="position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; padding: 0; background: none; border: 0; border-radius: 20px; cursor: pointer; color: {{ c3 }}; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; font-weight: 500; letter-spacing: 0.02em; text-transform: uppercase">
                            <span style="position: relative; display: inline-flex">
                              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5.5 9.5A1.5 1.5 0 0 0 5.8 21h12.4a1.5 1.5 0 0 0 1.3-2.5L14 9V3M7.5 15h9"/></svg>
                              <span style="position: absolute; top: -8px; right: -14px; min-width: 18px; height: 18px; box-sizing: border-box; padding: 0 5px; border-radius: 9px; background: #FF6B4A; color: #14171C; font-family: 'DM Sans', system-ui, sans-serif; font-size: 10px; font-weight: 700; line-height: 18px; text-align: center; box-shadow: 0 0 0 2px {{ r3 }}; transition: box-shadow .3s">{{ labCount }}</span>
                            </span>
                            <span>Lab</span>
                          </button>

                          <button class="dk" onClick="{{ go4 }}" aria-current="{{ cur4 }}" style="position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; padding: 0; background: none; border: 0; border-radius: 20px; cursor: pointer; color: {{ c4 }}; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; font-weight: 500; letter-spacing: 0.02em; text-transform: uppercase">
                            <span style="position: relative; display: inline-flex">
                              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
                              <span style="position: absolute; top: -3px; right: -6px; width: 9px; height: 9px; border-radius: 50%; background: #FF6B4A; box-shadow: 0 0 0 2px {{ r4 }}; transition: box-shadow .3s"></span>
                            </span>
                            <span>Contact</span>
                          </button>

                          <button class="dk" onClick="{{ go5 }}" aria-current="{{ cur5 }}" style="position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; padding: 0; background: none; border: 0; border-radius: 20px; cursor: pointer; color: {{ c5 }}; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; font-weight: 500; letter-spacing: 0.02em; text-transform: uppercase">
                            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6.5 16c.4-1.5 1.5-2.3 2.5-2.3s2.1.8 2.5 2.3M14 10h4M14 13h3"/></svg>
                            <span>Card</span>
                          </button>
                        </nav>
                </div>
            </div>
`,
};
