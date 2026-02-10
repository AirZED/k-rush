import { useMemo } from "react";
import { View, Text } from "react-native";
import Svg, { Polyline, Path, Defs, LinearGradient, Stop } from "react-native-svg";

type ChartProps = {
  currentMultiplier: number;
  targetMultiplier: number;
  crashPoint: number;
  phase: string;
  multiplierHistory: number[];
};

const CHART_WIDTH = 340;
const CHART_HEIGHT = 180;
const CHART_MAX = 10;
const PADDING = { top: 8, right: 8, bottom: 24, left: 8 };

export function Chart({
  currentMultiplier,
  targetMultiplier,
  crashPoint,
  phase,
  multiplierHistory,
}: ChartProps) {
  const maxVal = useMemo(
    () =>
      Math.min(
        CHART_MAX,
        Math.max(
          currentMultiplier,
          targetMultiplier,
          crashPoint,
          1.5,
          ...multiplierHistory
        )
      ),
    [currentMultiplier, targetMultiplier, crashPoint, multiplierHistory]
  );

  const { linePoints, fillPath } = useMemo(() => {
    const data = multiplierHistory.length > 0 ? multiplierHistory : [1];
    const w = CHART_WIDTH - PADDING.left - PADDING.right;
    const h = CHART_HEIGHT - PADDING.top - PADDING.bottom;
    const minM = 1;
    const range = maxVal - minM || 1;
    const bottomY = PADDING.top + h;

    const points = data.map((val, i) => {
      const x = PADDING.left + (i / Math.max(data.length - 1, 1)) * w;
      const y = PADDING.top + h - ((val - minM) / range) * h;
      return { x, y };
    });

    const linePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
    const first = points[0];
    const last = points[points.length - 1];
    const fillPath =
      first && last
        ? `M ${first.x},${bottomY} L ${points.map((p) => `${p.x},${p.y}`).join(" L ")} L ${last.x},${bottomY} Z`
        : "";

    return { linePoints, fillPath };
  }, [multiplierHistory, maxVal]);

  const isWin = phase === "won" || phase === "sim_won";
  const isCrashed = phase === "crashed" || phase === "sim_crashed";
  const lineColor = isCrashed ? "#ef4444" : isWin ? "#22c55e" : "#3b82f6";
  const hasData = multiplierHistory.length > 1;

  return (
    <View className="mb-6">
      <View
        className="w-full overflow-hidden rounded-xl bg-slate-800"
        style={{ height: CHART_HEIGHT + 28 }}
      >
        <Svg
          width="100%"
          height={CHART_HEIGHT}
          viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
          preserveAspectRatio="xMidYMid meet"
          style={{ backgroundColor: "transparent" }}
        >
          <Defs>
            <LinearGradient
              id="chartFill"
              x1="0"
              y1="1"
              x2="0"
              y2="0"
            >
              <Stop offset="0%" stopColor={lineColor} stopOpacity="0.35" />
              <Stop offset="100%" stopColor={lineColor} stopOpacity="0" />
            </LinearGradient>
          </Defs>
          {hasData && fillPath ? (
            <Path
              d={fillPath}
              fill="url(#chartFill)"
              stroke="none"
            />
          ) : null}
          {hasData && linePoints ? (
            <Polyline
              points={linePoints}
              fill="none"
              stroke={lineColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <Polyline
              points={`${PADDING.left},${PADDING.top + (CHART_HEIGHT - PADDING.top - PADDING.bottom)} ${PADDING.left + (CHART_WIDTH - PADDING.left - PADDING.right)},${PADDING.top + (CHART_HEIGHT - PADDING.top - PADDING.bottom)}`}
              fill="none"
              stroke="#475569"
              strokeWidth="1"
              strokeLinecap="round"
              strokeDasharray="4 4"
            />
          )}
        </Svg>
        <View
          className="absolute inset-0 items-center justify-center"
          pointerEvents="none"
        >
          <Text
            className={`text-4xl font-bold tabular-nums ${isCrashed ? "text-red-400" : isWin ? "text-green-400" : "text-white"
              }`}
          >
            {currentMultiplier.toFixed(2)}x
          </Text>
          {phase !== "idle" && phase !== "running" && (
            <Text className="mt-1 text-sm text-slate-400">
              {isWin ? "Cashed out!" : "Dropped"}
            </Text>
          )}
        </View>
        <View
          className="absolute left-0 right-0 flex-row justify-between px-3"
          style={{ bottom: 6 }}
        >
          <Text className="text-xs text-slate-500">1.00x</Text>
          <Text className="text-xs text-slate-500">{maxVal.toFixed(1)}x</Text>
        </View>
      </View>
    </View>
  );
}
