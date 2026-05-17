"use client";
import Image from "next/image";
import { useState } from "react";
import { Tab } from "./component/tab";
import { Container } from "./component/container";

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [currentfilter, setCurrentfilter] = useState("All");
  const [tasks, setTasks] = useState([]);

  const handleClick = () => {
    const newTasks = [
      { taskname: inputValue, isCompleted: false, id: Date.now() },
      ...tasks,
    ];
    setTasks(newTasks);
    setInputValue("");
  };

  const filterButton = [
    { text: "All", width: "39px" },
    { text: "Active", width: "60px" },
    { text: "Completed", width: "87px" },
  ];
  const handlefilterchange = (text) => {
    setCurrentfilter(text);
  };
  const filtered = tasks.filter((task) => {
    if (currentfilter === "Active") {
      return (task.isCompleted = false);
    } else if (currentfilter === "Completed") {
      return task.isCompleted === true;
    } else if (currentfilter == "All") {
      return true;
    }
  });

  return (
    <div className="h-screen bg-gray-200 flex justify-center items-center">
      <div className="flex flex-col items-center  bg-white w-96 rounded-md px-4 py-6 gap-10">
        <div className="flex flex-col items-center gap-5">
          <p className="text-5 font-semibold">To-Do List</p>
          <div className="flex gap-4">
            <input
              inputValue={inputValue}
              inputChanger={setInputValue}
              placeholder="Placeholder"
              className="outline-0 border rounded-md w-[280px] px-4 py-2 border-gray-100"
            />
            <button
              onClick={handleClick}
              className="bg-[#3C82F6] h-10 py-2 px-4 rounded-md font-normal text-[14px] text-white"
            >
              Add
            </button>
          </div>
          <div className="flex gap-2 justify-start w-full">
            {filterButton.map((btn, index) => {
              return (
                <Tab
                  handlefilterchange={handlefilterchange}
                  buttonName={btn.text}
                  width={btn.width}
                  key={index}
                  isActive={btn.text === currentfilter}
                />
              );
            })}
          </div>
        </div>
        <div>
          {tasks.length > 0 ? (
            filtered.map((task) => {
              return (
                <Container
                  key={task.id}
                  taskname={task.taskName}
                  isCompleted={task.isCompleted}
                  handleChecked={() => handlecheck(task.id)}
                  onDelete={() => deleteTask(task.id)}
                />
              );
            })
          ) : (
            <p className="text-[14px] text-gray-600 pt-3">
              No Tasks yet. Add one above
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
