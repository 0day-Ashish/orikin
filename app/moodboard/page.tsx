import type { Metadata } from "next";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import styles from "./moodboard.module.css";
import SmoothScroll from "./SmoothScroll";

export const metadata: Metadata = {
  title: "Moodboard — Orikin",
  description: "visual references for Orikin",
};

/*
 * Every coordinate below is in pixels on a 1080 × 1920 story canvas,
 * measured from the reference layout. The canvas scales to the viewport.
 */

type Slot = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  src?: string;
  /** Which part of the image to keep when it's cropped square (CSS object-position). */
  focus?: string;
};

// Image slots — drop an image path into `src` (e.g. "/moodboard/01.jpg" in /public) to fill one.
const SLOTS: Slot[] = [
  { x: 83, y: 302, src: "/moodboard/01.png" }, // (1)
  { x: 247, y: 302, src: "/moodboard/02.png" }, // (2)
  { x: 83, y: 466 }, // unnumbered
  { x: 413, y: 465, src: "/moodboard/03.png" }, // (3)
  { x: 247, y: 640, src: "/moodboard/04.png", focus: "left center" }, // (4)
  { x: 415, y: 640, src: "/moodboard/06.png" }, // (6)
  { x: 79, y: 809, src: "/moodboard/07.png" }, // (7)
  { x: 247, y: 809, src: "/moodboard/05.png", focus: "center 45%" }, // (5)
  { x: 585, y: 809, src: "/moodboard/10.png", focus: "center top" }, // (10)
  { x: 247, y: 980, src: "/moodboard/08.png" }, // (8)
  { x: 416, y: 979, src: "/moodboard/09.png" }, // (9)
  { x: 76, y: 1173, w: 159, h: 158, src: "/moodboard/11.png" }, // (11)
  { x: 249, y: 1346, src: "/moodboard/12.png" }, // (12)
  { x: 430, y: 1347, src: "/moodboard/13.png" }, // (13)
];

const LABELS: { n: number; x: number; y: number }[] = [
  { n: 1, x: 82, y: 262 },
  { n: 2, x: 245, y: 262 },
  { n: 3, x: 539, y: 425 },
  { n: 4, x: 260, y: 600 },
  { n: 5, x: 198, y: 777 },
  { n: 6, x: 587, y: 640 },
  { n: 7, x: 78, y: 996 },
  { n: 8, x: 198, y: 1119 },
  { n: 9, x: 415, y: 1152 },
  { n: 10, x: 703, y: 982 },
  { n: 11, x: 76, y: 1348 },
  { n: 12, x: 249, y: 1523 },
  { n: 13, x: 430, y: 1523 },
];

const SQUARES: { x: number; y: number; s?: number }[] = [
  { x: 422, y: 175, s: 33 },
  { x: 74, y: 543 },
  { x: 750, y: 557 },
  { x: 391, y: 826 },
  { x: 911, y: 990 },
  { x: 591, y: 1177 },
  { x: 219, y: 1241 },
];

const COPY = {
  titleTop: "Mood",
  // Runs off the right edge of the screen and wraps back in from the left,
  // so both are padded to stay clipped by the screen edge at any aspect ratio.
  titleBottom: "boaaaaaaaaaaa",
  titleWrap: "aaaaaaaaaaaard",
  note: ["visual references for", "Orikin"],
  credit: "a moodboard by ashish",
  dates: "7th December 2026",
};

const u = (n: number) => `calc(var(--u) * ${n})`;
const pos = (x: number, y: number, w?: number, h?: number): CSSProperties => ({
  left: u(x),
  top: u(y),
  ...(w !== undefined && { width: u(w) }),
  ...(h !== undefined && { height: u(h) }),
});

/* ───────────── Typography board ───────────── */

const TYPE_COPY: BoardCopy = {
  titleTop: "Typo",
  titleBottom: "grapppppppppppppppp",
  titleWrap: "ppppppppppppppphy",
  spec: [
    "typeface — Helvetica Neue",
    "display — Bold, −7.5%",
    "body — Regular, −4.5%",
    "labels — Regular, +6%",
  ],
};

// Same squares as the moodboard, minus the one that covered the alphabet tile.
const TYPE_SQUARES = SQUARES.filter((q) => !(q.x === 74 && q.y === 543));

const fs = (size: number): CSSProperties => ({ fontSize: u(size) });

type Tile = {
  n: number;
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: [number, number];
  ink?: boolean;
  center?: boolean;
  style?: CSSProperties;
  content: ReactNode;
};

const TYPE_TILES: Tile[] = [
  {
    n: 1,
    x: 83,
    y: 302,
    label: [82, 262],
    center: true,
    content: (
      <span className={styles.bold} style={fs(96)}>
        Aa
      </span>
    ),
  },
  {
    n: 2,
    x: 247,
    y: 302,
    label: [245, 262],
    center: true,
    content: (
      <span className={styles.reg} style={fs(96)}>
        Aa
      </span>
    ),
  },
  {
    n: 3,
    x: 413,
    y: 465,
    label: [539, 425],
    ink: true,
    center: true,
    content: (
      <span className={styles.bold} style={fs(120)}>
        &amp;
      </span>
    ),
  },
  {
    n: 4,
    x: 83,
    y: 466,
    w: 321,
    label: [83, 636],
    content: (
      <span className={styles.bold} style={{ ...fs(26), lineHeight: 1.05 }}>
        ABCDEFGHIJKLM
        <br />
        NOPQRSTUVWXYZ
        <br />
        abcdefghijklm
        <br />
        nopqrstuvwxyz
      </span>
    ),
  },
  {
    n: 5,
    x: 247,
    y: 640,
    label: [198, 777],
    content: (
      <span className={styles.reg} style={{ ...fs(40), lineHeight: 1 }}>
        0123
        <br />
        4567
        <br />
        89
      </span>
    ),
  },
  {
    n: 6,
    x: 415,
    y: 640,
    label: [587, 640],
    center: true,
    content: (
      <span className={styles.reg} style={fs(110)}>
        @
      </span>
    ),
  },
  {
    n: 7,
    x: 79,
    y: 809,
    w: 325,
    label: [78, 996],
    content: (
      <span className={styles.scale}>
        <span className={styles.bold} style={fs(56)}>
          Display
        </span>
        <span className={styles.bold} style={fs(32)}>
          Heading
        </span>
        <span className={styles.reg} style={fs(20)}>
          Body text, 22 / 127%
        </span>
        <span
          className={styles.label}
          style={{ ...fs(14), position: "static" }}
        >
          ( label )
        </span>
      </span>
    ),
  },
  {
    n: 8,
    x: 585,
    y: 809,
    label: [703, 982],
    ink: true,
    center: true,
    content: (
      <span className={styles.bold} style={fs(130)}>
        O
      </span>
    ),
  },
  {
    n: 9,
    x: 247,
    y: 980,
    w: 327,
    label: [198, 1119],
    center: true,
    content: (
      <span className={styles.bold} style={fs(78)}>
        Orikin
      </span>
    ),
  },
  {
    n: 10,
    x: 76,
    y: 1173,
    w: 159,
    h: 158,
    label: [76, 1348],
    center: true,
    content: (
      <span className={styles.reg} style={fs(64)}>
        abc
      </span>
    ),
  },
  {
    n: 11,
    x: 249,
    y: 1346,
    w: 338,
    label: [249, 1523],
    content: (
      <span className={styles.reg} style={{ ...fs(21), lineHeight: 1.2 }}>
        Orikin — the quick brown fox jumps over the lazy dog. Pack my box with
        five dozen liquor jugs.
      </span>
    ),
  },
];

/* ───────────── Colour themes board ───────────── */

const PALETTE = {
  ink: "#0B10A6",
  navy: "#060A6B",
  paper: "#ECEBE9",
  stone: "#E1E0DD",
  mist: "#C9CBEF",
  graphite: "#1A1A1F",
};

const COLOR_COPY: BoardCopy = {
  titleTop: "Colour",
  titleBottom: "themmmmmmmmmmmmmmmmmm",
  titleWrap: "mmmmmmmmmmmmmmmmmmes",
  spec: [
    `primary — Ink ${PALETTE.ink}`,
    `ground — Paper ${PALETTE.paper}`,
    `surface — Stone ${PALETTE.stone}`,
    `accent — Mist ${PALETTE.mist}`,
  ],
};

const swatch = (name: string, hex: string, onDark: boolean) => ({
  style: {
    background: hex,
    color: onDark ? PALETTE.paper : PALETTE.ink,
  } as CSSProperties,
  content: (
    <span className={styles.swatch}>
      <span className={styles.bold} style={fs(28)}>
        {name}
      </span>
      <span className={styles.reg} style={fs(16)}>
        {hex}
      </span>
    </span>
  ),
});

const COLOR_TILES: Tile[] = [
  {
    n: 1,
    x: 83,
    y: 302,
    label: [82, 262],
    ...swatch("Ink", PALETTE.ink, true),
  },
  {
    n: 2,
    x: 247,
    y: 302,
    label: [245, 262],
    ...swatch("Paper", PALETTE.paper, false),
  },
  {
    n: 3,
    x: 413,
    y: 465,
    label: [539, 425],
    ...swatch("Navy", PALETTE.navy, true),
  },
  {
    n: 4,
    x: 83,
    y: 466,
    w: 321,
    label: [83, 636],
    style: { padding: 0 },
    content: (
      <span className={styles.ramp}>
        {[100, 80, 60, 40, 20].map((pct) => (
          <span
            key={pct}
            style={{
              background: `color-mix(in srgb, ${PALETTE.ink} ${pct}%, ${PALETTE.paper})`,
              color: pct >= 60 ? PALETTE.paper : PALETTE.ink,
              ...fs(15),
            }}
          >
            {pct}
          </span>
        ))}
      </span>
    ),
  },
  {
    n: 5,
    x: 247,
    y: 640,
    label: [198, 777],
    ...swatch("Stone", PALETTE.stone, false),
  },
  {
    n: 6,
    x: 415,
    y: 640,
    label: [587, 640],
    ...swatch("Mist", PALETTE.mist, false),
  },
  {
    n: 7,
    x: 79,
    y: 809,
    w: 325,
    label: [78, 996],
    style: { background: PALETTE.paper, color: PALETTE.ink },
    content: (
      <span className={styles.theme}>
        <span className={styles.label} style={fs(14)}>
          light theme
        </span>
        <span className={styles.bold} style={fs(64)}>
          Orikin
        </span>
        <span className={styles.reg} style={fs(16)}>
          ink on paper
        </span>
      </span>
    ),
  },
  {
    n: 8,
    x: 585,
    y: 809,
    label: [703, 982],
    ...swatch("Graphite", PALETTE.graphite, true),
  },
  {
    n: 9,
    x: 247,
    y: 980,
    w: 327,
    label: [198, 1119],
    style: { background: PALETTE.navy, color: PALETTE.paper },
    content: (
      <span className={styles.theme}>
        <span className={styles.label} style={fs(14)}>
          dark theme
        </span>
        <span className={styles.bold} style={fs(64)}>
          Orikin
        </span>
        <span className={styles.reg} style={fs(16)}>
          paper on navy
        </span>
      </span>
    ),
  },
  {
    n: 10,
    x: 76,
    y: 1173,
    w: 159,
    h: 158,
    label: [76, 1348],
    style: { background: PALETTE.paper, color: PALETTE.ink },
    content: (
      <span className={styles.swatch}>
        <span className={styles.bold} style={fs(44)}>
          10.8
        </span>
        <span className={styles.reg} style={fs(16)}>
          contrast · AAA
        </span>
      </span>
    ),
  },
  {
    n: 11,
    x: 249,
    y: 1346,
    w: 338,
    label: [249, 1523],
    style: { padding: 0 },
    content: (
      <span className={styles.usage}>
        {(
          [
            ["60", PALETTE.paper, PALETTE.ink],
            ["30", PALETTE.ink, PALETTE.paper],
            ["10", PALETTE.mist, PALETTE.ink],
          ] as const
        ).map(([pct, bg, fg]) => (
          <span
            key={pct}
            style={{ flexGrow: Number(pct), background: bg, color: fg }}
          >
            <span className={styles.reg} style={fs(16)}>
              {pct}%
            </span>
          </span>
        ))}
      </span>
    ),
  },
];

/* ───────────── Design guidelines board ───────────── */

const GUIDE_COPY: BoardCopy = {
  titleTop: "Guid",
  titleBottom: "elinesssssssssssssssssss",
  titleWrap: "ssssssssssssssssssss",
  spec: [
    "voice — plain, warm, lowercase",
    "corners — 4px cards, 12px sheets",
    "motion — 200ms, ease-out",
    "icons — 1.5px line, no fills",
  ],
};

const rule = (title: string, body: string): ReactNode => (
  <span className={styles.theme}>
    <span className={styles.bold} style={{ ...fs(28), whiteSpace: "normal" }}>
      {title}
    </span>
    <span className={styles.reg} style={{ ...fs(17), lineHeight: 1.2 }}>
      {body}
    </span>
  </span>
);

const GUIDE_TILES: Tile[] = [
  {
    n: 1,
    x: 83,
    y: 302,
    label: [82, 262],
    content: rule("Calm", "space is a feature, let content breathe"),
  },
  {
    n: 2,
    x: 247,
    y: 302,
    label: [245, 262],
    content: rule("One blue", "ink only for actions and trust"),
  },
  {
    n: 3,
    x: 413,
    y: 465,
    label: [539, 425],
    ink: true,
    content: rule("Verified", "a seal, not a tick"),
  },
  {
    n: 4,
    x: 83,
    y: 466,
    w: 321,
    label: [83, 636],
    content: rule(
      "Woven grid",
      "12 columns · 8pt rhythm · strict edges, like warp and weft",
    ),
  },
  {
    n: 5,
    x: 247,
    y: 640,
    label: [198, 777],
    content: rule("Private", "hidden until you choose to be found"),
  },
  {
    n: 6,
    x: 415,
    y: 640,
    label: [587, 600],
    content: rule("Real people", "natural light, faces, no stock"),
  },
  {
    n: 7,
    x: 79,
    y: 809,
    w: 325,
    label: [78, 996],
    content: rule("Type", "Helvetica · two weights · tight display, open body"),
  },
  {
    n: 8,
    x: 585,
    y: 809,
    label: [703, 982],
    ink: true,
    content: rule("Avoid", "gradients, neon, clutter, loud badges"),
  },
];

/* ───────────── Shared board ───────────── */

type BoardCopy = {
  titleTop: string;
  titleBottom: string;
  titleWrap: string;
  spec: string[];
};

function Board({
  label,
  copy,
  tiles,
  squares,
  cropBottom,
  notePos = [759, 1300],
}: {
  label: string;
  copy: BoardCopy;
  tiles: Tile[];
  squares: typeof SQUARES;
  /** Where this board's paper ends (design px); defaults to the CSS value. */
  cropBottom?: number;
  notePos?: [number, number];
}) {
  const visibleSquares = cropBottom
    ? squares.filter((q) => q.y + (q.s ?? 31) <= cropBottom)
    : squares;
  return (
    <section
      className={styles.stage}
      aria-label={label}
      style={
        cropBottom
          ? ({ "--crop-bottom": cropBottom } as CSSProperties)
          : undefined
      }
    >
      <div className={styles.canvas}>
        <h2 className={styles.title}>
          <span className={styles.titleTop} style={pos(686, 262)}>
            {copy.titleTop}
          </span>
          <span className={styles.titleBottom} style={pos(768, 329)}>
            {copy.titleBottom}
          </span>
          <span
            className={styles.titleWrap}
            style={{ right: u(1080 - 162), top: u(652) }}
            aria-hidden
          >
            {copy.titleWrap}
          </span>
        </h2>

        {tiles.map((t) => (
          <Fragment key={t.n}>
            <div
              className={`${styles.tile} ${t.ink ? styles.ink : ""} ${
                t.center ? styles.center : ""
              }`}
              style={{ ...pos(t.x, t.y, t.w ?? 157, t.h ?? 157), ...t.style }}
            >
              {t.content}
            </div>
            <span className={styles.label} style={pos(t.label[0], t.label[1])}>
              ( {t.n} )
            </span>
          </Fragment>
        ))}

        {visibleSquares.map((q, i) => (
          <span
            key={i}
            className={styles.square}
            style={pos(q.x, q.y, q.s ?? 31, q.s ?? 31)}
            aria-hidden
          />
        ))}

        <p className={styles.note} style={pos(notePos[0], notePos[1])}>
          {copy.spec.map((line, i) => (
            <span key={i}>
              {line}
              <br />
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

export default function MoodboardPage() {
  return (
    <SmoothScroll>
      <main className={styles.page}>
        <div className={styles.frame}>
          <section className={styles.stage} aria-label="Moodboard">
            <div className={styles.canvas}>
              {/* Title */}
              <h1 className={styles.title}>
                <span className={styles.titleTop} style={pos(686, 262)}>
                  {COPY.titleTop}
                </span>
                <span className={styles.titleBottom} style={pos(768, 329)}>
                  {COPY.titleBottom}
                </span>
                <span
                  className={styles.titleWrap}
                  style={{ right: u(1080 - 162), top: u(652) }}
                  aria-hidden
                >
                  {COPY.titleWrap}
                </span>
              </h1>

              {/* Image slots */}
              {SLOTS.map((s, i) => (
                <figure
                  key={i}
                  className={styles.slot}
                  style={pos(s.x, s.y, s.w ?? 157, s.h ?? 157)}
                >
                  {s.src && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={s.src}
                      alt=""
                      className={styles.slotImg}
                      style={{ objectPosition: s.focus }}
                    />
                  )}
                </figure>
              ))}

              {/* Numbered labels */}
              {LABELS.map((l) => (
                <span key={l.n} className={styles.label} style={pos(l.x, l.y)}>
                  ( {l.n} )
                </span>
              ))}

              {/* Blue squares */}
              {SQUARES.map((q, i) => (
                <span
                  key={i}
                  className={styles.square}
                  style={pos(q.x, q.y, q.s ?? 31, q.s ?? 31)}
                  aria-hidden
                />
              ))}

              {/* Small copy */}
              <p className={styles.note} style={pos(759, 1341)}>
                {COPY.note[0]}
                <br />
                {COPY.note[1]}
              </p>
            </div>
          </section>

          <Board
            label="Typography"
            copy={TYPE_COPY}
            tiles={TYPE_TILES}
            squares={TYPE_SQUARES}
          />
          <Board
            label="Colour themes"
            copy={COLOR_COPY}
            tiles={COLOR_TILES}
            squares={TYPE_SQUARES}
          />
          <Board
            label="Design guidelines"
            copy={GUIDE_COPY}
            tiles={GUIDE_TILES}
            squares={TYPE_SQUARES}
            cropBottom={1060}
            notePos={[759, 640]}
          />

          <footer className={styles.footer}>
            <div className={styles.canvas}>
              <p className={styles.small} style={pos(252, 50)}>
                {COPY.credit}
              </p>
              <p className={styles.small} style={pos(760, 54)}>
                {COPY.dates}
              </p>
            </div>
          </footer>
        </div>
      </main>
    </SmoothScroll>
  );
}
