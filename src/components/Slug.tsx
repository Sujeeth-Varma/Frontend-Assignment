const Slug = ({ title }: { title: string }) => {
  return (
    <div className="text-white text-sm px-4 py-2 bg-red-500/50 border border-red-700 rounded-sm">
      {title}
    </div>
  );
};
export default Slug;
