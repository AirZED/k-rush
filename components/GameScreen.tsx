import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { Chart } from "./Chart";
import type { GamePhase } from "../hooks/useGame";

const PRESETS = [1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 10, 15, 20];

type GameScreenProps = {
  balance: number;
  stake: string;
  setStake: (s: string) => void;
  targetMultiplier: number;
  setTargetMultiplier: (n: number) => void;
  customMultiplier: string;
  setCustomMultiplier: (s: string) => void;
  phase: GamePhase;
  currentMultiplier: number;
  crashPoint: number;
  multiplierHistory: number[];
  placeBet: () => void;
  simulate: () => void;
  resetRound: () => void;
  effectiveTarget: number;
  canBet: boolean;
  canSimulate: boolean;
};

export function GameScreen({
  balance,
  stake,
  setStake,
  targetMultiplier,
  setTargetMultiplier,
  customMultiplier,
  setCustomMultiplier,
  phase,
  currentMultiplier,
  crashPoint,
  multiplierHistory,
  placeBet,
  simulate,
  resetRound,
  effectiveTarget,
  canBet,
  canSimulate,
}: GameScreenProps) {
  const isIdle = phase === "idle";
  const isRunning = phase === "running";
  const isSimResult = phase === "sim_won" || phase === "sim_crashed";

  return (
    <View className="flex-1 px-4 pb-8">
      <View className="mb-4 flex-row items-center justify-between rounded-xl bg-slate-800 px-4 py-3">
        <Text className="text-slate-400">Balance</Text>
        <Text className="text-xl font-bold text-white">
          ${balance.toFixed(2)}
        </Text>
      </View>

      <Chart
        currentMultiplier={currentMultiplier}
        targetMultiplier={effectiveTarget}
        crashPoint={crashPoint}
        phase={phase}
        multiplierHistory={multiplierHistory}
      />

      {isIdle && (
        <>
          <Text className="mb-2 text-sm font-medium text-slate-300">
            Stake ($)
          </Text>
          <TextInput
            className="mb-4 rounded-xl border border-slate-600 bg-slate-800 px-4 py-3 text-lg text-white"
            placeholder="0.00"
            placeholderTextColor="#94a3b8"
            value={stake}
            onChangeText={setStake}
            keyboardType="decimal-pad"
          />

          <Text className="mb-2 text-sm font-medium text-slate-300">
            Cash out at (x)
          </Text>
          <View className="mb-2 flex-row flex-wrap gap-2">
            {PRESETS.map((n) => (
              <TouchableOpacity
                key={n}
                onPress={() => {
                  setTargetMultiplier(n);
                  setCustomMultiplier("");
                }}
                className={`rounded-lg px-4 py-2 ${targetMultiplier === n && customMultiplier === ""
                  ? "bg-blue-500"
                  : "bg-slate-700"
                  }`}
              >
                <Text
                  className={
                    targetMultiplier === n && customMultiplier === ""
                      ? "font-semibold text-white"
                      : "text-slate-300"
                  }
                >
                  {n}x
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <TextInput
            className="mb-4 rounded-xl border border-slate-600 bg-slate-800 px-4 py-3 text-white"
            placeholder="Or custom (e.g. 2.35)"
            placeholderTextColor="#94a3b8"
            value={customMultiplier}
            onChangeText={(t) => {
              setCustomMultiplier(t);
              const n = parseFloat(t.replace(/,/g, "."));
              if (!Number.isNaN(n) && n >= 1.01) setTargetMultiplier(n);
            }}
            keyboardType="decimal-pad"
          />

          <View className="flex-row gap-3">
            <TouchableOpacity
              onPress={placeBet}
              disabled={!canBet}
              className={`flex-1 rounded-xl py-4 ${canBet ? "bg-emerald-500" : "bg-slate-600"
                }`}
            >
              <Text
                className={`text-center text-lg font-bold ${canBet ? "text-white" : "text-slate-400"
                  }`}
              >
                Place bet
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={simulate}
              disabled={!canSimulate}
              className={`flex-1 rounded-xl py-4 ${canSimulate ? "bg-amber-500" : "bg-slate-600"
                }`}
            >
              <Text
                className={`text-center text-lg font-bold ${canSimulate ? "text-white" : "text-slate-400"
                  }`}
              >
                Simulate
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      {isRunning && (
        <Text className="text-center text-slate-400">
          Chart climbing… cash out at {effectiveTarget.toFixed(2)}x to win
        </Text>
      )}

      {(phase === "won" || phase === "crashed" || isSimResult) && (
        <View className="mt-4">
          <Text
            className={`mb-4 text-center text-xl font-bold ${phase === "won" || phase === "sim_won"
                ? "text-green-400"
                : "text-red-400"
              }`}
          >
            {phase === "won"
              ? `You won! +$${(effectiveTarget * parseFloat(stake || "0")).toFixed(2)}`
              : phase === "sim_won"
                ? `You would have won at ${effectiveTarget.toFixed(2)}x!`
                : phase === "sim_crashed"
                  ? "You would have lost. Dropped before your target."
                  : "Dropped. You lost this round."}
          </Text>
          <TouchableOpacity
            onPress={resetRound}
            className="rounded-xl bg-slate-600 py-4"
          >
            <Text className="text-center text-lg font-bold text-white">
              {isSimResult ? "Try again" : "Play again"}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
