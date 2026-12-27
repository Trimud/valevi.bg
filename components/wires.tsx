import { content, type Locale } from "@/lib/content";

type Point = readonly [x: number, y: number];
type Line = Readonly<{ points: readonly Point[]; seconds?: number; offset?: number }>;

/** Joins the points with straight lines and rounds every corner. */
function path(points: readonly Point[], radius = 16) {
  const towards = (from: Point, to: Point) => {
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const k = Math.min(radius, length / 2) / length;
    return `${from[0] + (to[0] - from[0]) * k} ${from[1] + (to[1] - from[1]) * k}`;
  };
  return points
    .map((p, i) => {
      if (i === 0) return `M${p[0]} ${p[1]}`;
      const next = points[i + 1];
      if (!next) return `L${p[0]} ${p[1]}`;
      return `L${towards(p, points[i - 1])} Q${p[0]} ${p[1]} ${towards(p, next)}`;
    })
    .join(" ");
}

// Lines with seconds carry a travelling light. Labels sit on the lines, in the order of flow.in and flow.out.
const wide = {
  viewBox: "0 -250 1440 470",
  fontSize: 14,
  lines: [
    { points: [[-60, -190], [150, -190], [150, -40], [250, -40], [250, 38], [1190, 38], [1190, -40], [1290, -40], [1290, -190], [1500, -190]], seconds: 16, offset: 2 },
    { points: [[-60, -100], [80, -100], [80, 38], [1360, 38], [1360, -100], [1500, -100]] },
    { points: [[-60, 70], [120, 70], [120, 100], [1320, 100], [1320, 10], [1500, 10]], seconds: 18, offset: 14 },
    { points: [[-60, 262], [60, 262], [60, 100], [1380, 100], [1380, 190], [1500, 190]] },
    { points: [[-60, 225], [200, 225], [200, 162], [1240, 162], [1240, 130], [1500, 130]], seconds: 17, offset: 8 },
    { points: [[250, -1200], [250, 162], [1190, 162], [1190, -1200]], seconds: 20, offset: 18 },
  ] satisfies Line[] as readonly Line[],
  in: [[88, -190], [150, -110], [80, -30], [190, 38], [330, 100]] as readonly Point[],
  out: [[1352, -190], [1290, -110], [1360, -30], [1245, 38], [1130, 100]] as readonly Point[],
};

// The phone has room for the first three labels on each side.
const slim: typeof wide = {
  viewBox: "0 0 390 170",
  fontSize: 12,
  lines: [
    { points: [[-30, 30], [70, 30], [70, 60], [320, 60], [320, 30], [420, 30]], seconds: 10, offset: 1 },
    { points: [[-30, 95], [420, 95]], seconds: 12, offset: 9 },
    { points: [[-30, 150], [110, 150], [110, 125], [285, 125], [285, 150], [420, 150]], seconds: 11, offset: 5 },
  ],
  in: [[62, 30], [85, 95], [62, 150]],
  out: [[332, 30], [305, 95], [330, 150]],
};

type LabelProps = Readonly<{ at: Point; text: string; size: number; out?: boolean }>;

function Label({ at: [x, y], text, size, out }: LabelProps) {
  // ponytail: width estimated from the letter count, measure the text if a label ever looks tight
  const width = text.length * size * 0.58 + size * 1.8;
  const height = size * 2.1;
  const box = { x: x - width / 2, y: y - height / 2, width, height, rx: 5 };
  return (
    <g className={out ? "chip out" : "chip"}>
      <rect className="back" {...box} />
      <g>
        <rect {...box} />
        <text x={x} y={y + size * 0.35} fontSize={size}>
          {text}
        </text>
      </g>
    </g>
  );
}

type WiresProps = Readonly<{ locale: Locale }>;

/** The client's documents come in on the left and finished filings go out on the right. */
export function Wires({ locale }: WiresProps) {
  const { flow } = content[locale];
  return Object.entries({ wide, slim }).map(([name, d]) => (
    <svg key={name} className={`wires ${name}`} viewBox={d.viewBox} aria-hidden="true" focusable="false">
      <g className="wire">
        {d.lines.map(({ points }, i) => (
          <path key={i} d={path(points)} />
        ))}
      </g>
      <g className="pulse">
        {d.lines.map(
          ({ points, seconds, offset }, i) =>
            seconds && (
              <path
                key={i}
                d={path(points)}
                style={{ animationDuration: `${seconds}s`, animationDelay: `-${offset}s` }}
              />
            ),
        )}
      </g>
      {d.in.map((at, i) => (
        <Label key={flow.in[i]} at={at} text={flow.in[i]} size={d.fontSize} />
      ))}
      {d.out.map((at, i) => (
        <Label key={flow.out[i]} at={at} text={flow.out[i]} size={d.fontSize} out />
      ))}
    </svg>
  ));
}
