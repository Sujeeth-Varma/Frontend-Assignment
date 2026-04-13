import CategoryCard from "./CategoryCard";

const BattleCategories = () => {
  return (
    <div className="mt-10">
      <div className="flex flex-col items-center">
        <span className="text-red-500 font-bold text-2xl">
          COMPLETION PROGRAM
        </span>
        <span className="font-bold text-5xl text-white">
          Battle <span className="text-red-500">Categories</span>
        </span>
      </div>
      <div className="flex gap-2 mt-10">
        <CategoryCard categoryType="MAIN" categoryName="ROBOT BATTLE" />
        <CategoryCard categoryType="JUNIOR" categoryName="MINI ROBOT BATTLE" />
      </div>
    </div>
  );
};
export default BattleCategories;
