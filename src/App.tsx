import PricePool from "./components/PricePool";
import BattleCategories from "./components/BattleCategories";

function App() {
  return (
    <div className="flex flex-col bg-black min-h-screen">
      <div className="max-w-6xl mx-auto container">
        <PricePool />
        <BattleCategories />
      </div>
    </div>
  );
}

export default App;
