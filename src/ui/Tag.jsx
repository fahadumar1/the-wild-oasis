const tagColors = {
  blue: "text-blue-700 bg-blue-100",
  green: "text-green-700 bg-green-100",
  silver: "text-red-100 bg-red-700 ",
};
const Tag = ({ children, type }) => {
  return (
    <span
      className={`w-fit rounded-full px-[1.2rem] py-[0.4rem] text-base font-semibold uppercase ${tagColors[type]}`}
    >
      {children}
    </span>
  );
};
export default Tag;
