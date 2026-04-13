const PricCard = ({
  logo,
  position,
  price,
  color,
}: {
  logo?: any;
  position: string;
  price: string;
  color: string;
}) => {
  return (
    <div
      className={`flex flex-col flex-1 bg-neutral-800 items-center mt-10 gap-2 py-5 ${color} border-t-2 border-t-${color}`}
    >
      <div>{logo}</div>
      <div>{position} Place</div>
      <div className="font-bold text-2xl">{price}</div>
      <div className="">RUSSIAN RUBLES</div>
    </div>
  );
};
export default PricCard;
