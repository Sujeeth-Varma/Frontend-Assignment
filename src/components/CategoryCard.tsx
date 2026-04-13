const CategoryCard = ({
  categoryType,
  categoryName,
  teamSize,
  roboWeight,
  roboDimensions,
  description,
}: {
  categoryType?: string;
  categoryName?: string;
  teamSize?: string;
  roboWeight?: string;
  roboDimensions?: string;
  description?: string;
}) => {
  return (
    <div className="flex flex-col flex-1">
      <div className="flex gap-4 bg-red-500/20 px-4 py-6">
        <div>{/* logo */}</div>
        <div className="flex flex-col">
          <div className="text-sm text-red-500">{categoryType} CATEGORY</div>
          <div className="text-white font-bold">{categoryName}</div>
        </div>
      </div>
      <div>
        
      </div>
    </div>
  );
};
export default CategoryCard;
