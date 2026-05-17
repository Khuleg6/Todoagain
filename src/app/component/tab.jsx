export const Tab = ({ buttonName, width, isActive, handlefilterchange }) => {
  return (
    <button
      onClick={() => {
        handlefilterchange(buttonName);
      }}
      className={`rounded-md  h-[32px] text-[12px] font-normal ${isActive ? "bg-[#3C82F6] text-white" : "bg-[#F3F4F6]"}`}
      style={{ width: width }}
    >
      {buttonName}
    </button>
  );
};
