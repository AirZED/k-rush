import "./global.css";
import { SafeAreaView, ScrollView, Text, View } from "react-native";
import { useGame } from "./hooks/useGame";
import { GameScreen } from "./components/GameScreen";

export default function App() {
  const game = useGame();

  return (
    <SafeAreaView className="flex-1 bg-slate-900">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="items-center pt-4 pb-2">
          <Text className="text-2xl font-bold text-white">K-Rush</Text>
          <Text className="text-slate-400">
            Stake. Pick your target. Cash out before it drops.
          </Text>
        </View>
        <GameScreen
          balance={game.balance}
          stake={game.stake}
          setStake={game.setStake}
          targetMultiplier={game.targetMultiplier}
          setTargetMultiplier={game.setTargetMultiplier}
          customMultiplier={game.customMultiplier}
          setCustomMultiplier={game.setCustomMultiplier}
          phase={game.phase}
          currentMultiplier={game.currentMultiplier}
          crashPoint={game.crashPoint}
          multiplierHistory={game.multiplierHistory}
          placeBet={game.placeBet}
          simulate={game.simulate}
          resetRound={game.resetRound}
          effectiveTarget={game.effectiveTarget}
          canBet={game.canBet}
          canSimulate={game.canSimulate}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
