export const Container = ({
  taskname,
  onDelete,
  isCompleted = true,
  handleChecked,
}) => {
  return (
    <div className="hover:bg-gray-200 rounded-md h-[62px] w-[345px] flex items-center justify-between p-4">
      <div className="flex items-center">
        <input
          className="w-5 h-5"
          type="checkbox"
          checked={isCompleted}
          onChange={handleChecked}
        />
        <p
          className="text-[15px] text-gray-800"
          style={{ textDecoration: isCompleted ? "line-through" : "" }}
        >
          {taskname}
        </p>
      </div>
      <button
        onClick={onDelete}
        className="bg-[#FEF2F2] rounded-[6px] px-[12px] py-[6px] text-[#EF4444] text-sm font-normal"
      >
        Delete
      </button>
    </div>
  );
};
