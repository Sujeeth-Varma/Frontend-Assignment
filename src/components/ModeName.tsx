const ModeName = ({
  modename,
  selected,
}: {
  modename: string;
  selected: string;
}) => {
  return (
    <span
      className={`${selected == modename ? "text-red-500 border-b-2 border-red-500" : "text-slate-500"} + " font-bold text-2cl pb-4"`}
    >
      {modename}
    </span>
  );
};
export default ModeName;
