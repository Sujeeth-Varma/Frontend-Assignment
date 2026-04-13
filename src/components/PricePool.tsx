import { useState } from "react";
import ModeName from "./ModeName";
import PricCard from "./PricCard";
import { TrophyIcon } from "lucide-react";
import Slug from "./Slug";

const PricePool = () => {
  const [selectedMode, setSelectedMode] = useState<string>("Robot Mini 110Kg");
  return (
    <div className="w-full mt-20">
      <div className="text-white flex flex-col">
        <span className="font-bold text-2xl text-red-500">2026 Season</span>
        <span className="font-3xl flex gap-1.5 font-bold text-5xl">
          PRIZE
          <span className="text-red-500">POOL</span>
        </span>
        <span className="h-1 w-20 bg-red-500 mt-6"></span>
      </div>
      <div className="mt-6">
        <span className="text-white">
          Compete for significant price funds across both championship
          categiries, <br />
          top team take home rewards, with the price amount mentioned in Russian
          Rubles (RUB)
        </span>
        <div>
          <div className="mt-6">
            <span className="flex gap-4">
              <ModeName modename="Robot Mini 110Kg" selected={selectedMode} />
              <ModeName
                modename="Mini Robot Battle 1.5Kg"
                selected={selectedMode}
              />
            </span>
            <div className="flex gap-2 flex-1">
              <PricCard
                position="1st"
                price="30,00,000"
                color="text-yellow-500"
              />
              <PricCard
                position="2nd"
                price="20,00,000"
                color="text-gray-500"
              />
              <PricCard
                position="3rd"
                price="10,00,000"
                color="text-orange-500"
              />
            </div>
          </div>
          <div className="border-l-2 border-l-red-500 flex justify-between p-6 items-center mt-6 bg-neutral-800">
            <div className="text-white font-bold">TOTAL PRIZE FUND</div>
            <div className="text-red-500 font-bold text-2xl">
              60,00,000 <span className="text-neutral-500">RUB</span>
            </div>
          </div>
          <div className="flex gap-2 items-center mt-4">
            <Slug title="Tropohies & Medals" />
            <Slug title="Global Recognition" />
            <Slug title="International Oppourtunities" />
            <Slug title="Certificates" />
          </div>
        </div>
      </div>
    </div>
  );
};
export default PricePool;
