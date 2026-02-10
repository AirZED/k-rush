import { useCallback, useRef, useState } from "react";

const INITIAL_BALANCE = 1000;
const TICK_MS = 50;
const GROWTH_BASE = 0.012;
const GROWTH_VARIANCE = 0.008;

export type GamePhase = "idle" | "running" | "won" | "crashed" | "sim_won" | "sim_crashed";

export function useGame() {
  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [stake, setStake] = useState("");
  const [targetMultiplier, setTargetMultiplier] = useState(2);
  const [customMultiplier, setCustomMultiplier] = useState("");
  const [phase, setPhase] = useState<GamePhase>("idle");
  const [currentMultiplier, setCurrentMultiplier] = useState(1);
  const [crashPoint, setCrashPoint] = useState(0);
  const [multiplierHistory, setMultiplierHistory] = useState<number[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const crashPointRef = useRef(0);
  const targetRef = useRef(2);
  const stakeRef = useRef(0);

  const stopRound = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const placeBet = useCallback(() => {
    const amount = parseFloat(stake.replace(/,/g, ".")) || 0;
    const target =
      customMultiplier !== ""
        ? parseFloat(customMultiplier.replace(/,/g, ".")) || 0
        : targetMultiplier;

    if (phase !== "idle" || amount <= 0 || amount > balance || target < 1.01) {
      return;
    }

    // Pick random crash point (1.01 to 20)
    const crash = 1.01 + Math.random() * 18.99;
    crashPointRef.current = crash;
    targetRef.current = target;
    stakeRef.current = amount;

    setBalance((b) => b - amount);
    setCrashPoint(crash);
    setCurrentMultiplier(1);
    setMultiplierHistory([1]);
    setPhase("running");

    let current = 1;
    intervalRef.current = setInterval(() => {
      current =
        current *
        (1 + GROWTH_BASE + Math.random() * GROWTH_VARIANCE);
      setCurrentMultiplier(current);
      setMultiplierHistory((h) => [...h, current]);

      if (current >= crash) {
        stopRound();
        setPhase("crashed");
        setCurrentMultiplier(crash);
      } else if (current >= target) {
        stopRound();
        const winAmount = amount * target;
        setBalance((b) => b + winAmount);
        setPhase("won");
        setCurrentMultiplier(target);
      }
    }, TICK_MS);
  }, [
    phase,
    balance,
    stake,
    targetMultiplier,
    customMultiplier,
    stopRound,
  ]);

  const simulate = useCallback(() => {
    const target =
      customMultiplier !== ""
        ? parseFloat(customMultiplier.replace(/,/g, ".")) || 0
        : targetMultiplier;

    if (phase !== "idle" || target < 1.01) {
      return;
    }

    const crash = 1.01 + Math.random() * 18.99;
    crashPointRef.current = crash;
    targetRef.current = target;

    setCrashPoint(crash);
    setCurrentMultiplier(1);
    setMultiplierHistory([1]);
    setPhase("running");

    let current = 1;
    intervalRef.current = setInterval(() => {
      current =
        current *
        (1 + GROWTH_BASE + Math.random() * GROWTH_VARIANCE);
      setCurrentMultiplier(current);
      setMultiplierHistory((h) => [...h, current]);

      if (current >= crash) {
        stopRound();
        setPhase("sim_crashed");
        setCurrentMultiplier(crash);
      } else if (current >= target) {
        stopRound();
        setPhase("sim_won");
        setCurrentMultiplier(target);
      }
    }, TICK_MS);
  }, [phase, targetMultiplier, customMultiplier, stopRound]);

  const resetRound = useCallback(() => {
    stopRound();
    setPhase("idle");
    setCurrentMultiplier(1);
    setCrashPoint(0);
    setMultiplierHistory([]);
  }, [stopRound]);

  const displayMultiplier =
    phase === "crashed" || phase === "sim_crashed" ? crashPoint : currentMultiplier;
  const effectiveTarget =
    customMultiplier !== ""
      ? parseFloat(customMultiplier.replace(/,/g, ".")) || targetMultiplier
      : targetMultiplier;

  return {
    balance,
    stake,
    setStake,
    targetMultiplier,
    setTargetMultiplier,
    customMultiplier,
    setCustomMultiplier,
    phase,
    currentMultiplier: displayMultiplier,
    crashPoint,
    multiplierHistory,
    placeBet,
    simulate,
    resetRound,
    effectiveTarget,
    canBet:
      phase === "idle" &&
      balance > 0 &&
      (parseFloat(stake.replace(/,/g, ".")) || 0) > 0 &&
      (parseFloat(stake.replace(/,/g, ".")) || 0) <= balance,
    canSimulate:
      phase === "idle" && effectiveTarget >= 1.01,
  };
}
