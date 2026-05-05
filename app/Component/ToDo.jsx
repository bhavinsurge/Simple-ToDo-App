"use client";

import React, { useEffect, useState } from "react";
import Task from "./Task.jsx";

const ToDo = () => {
  const [userInput, setUserInput] = useState(""); // to catch the value of input
  const [taskList, setTaskList] = useState([]); // to catch and show all tasks in the list
  const [isEdit, setIsEdit] = useState(false); // to  track if we are in edit mode
  const [editTaskIndex, setEditTaskIndex] = useState(null); // to catch the edit task index
  //const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("AllTodos", JSON.stringify(taskList));
  }, [taskList]);

  const addTodos = () => {
    event.preventDefault(); // to prevent the from submittig form
    if (userInput.trim() === "") {
      alert("Add a task");
      return;
    }

    if (isEdit) {
      setTaskList((p) => {
        p[editTaskIndex] = {
          ...p[editTaskIndex],
          task: userInput,
        };
        return p;
      });
      setIsEdit(false);
    } else {
      const newTask = {
        id: Date.now() + "", // unique id for each task todo
        task: userInput,
        status: "pending",
      };
      //setTaskList([newTask, ...taskList]);
      setTaskList((prevState) => [...prevState, newTask]);
    }
    setUserInput("");
  };

  const deleteTask = (item) => {
    const confirmDelete = window.confirm(
      `Are You Sure want to delete ${item.task}? ok`
    );
    if (confirmDelete) {
      const updatedList = taskList.filter((task) => task.id !== item.id);
      setTaskList(updatedList);
    }
  };

  const editTask = (index) => {
    setIsEdit(true);
    setUserInput(taskList[index].task);
    setEditTaskIndex(index);
  };

  const handleTaskEdit = (index, newTask) => {
    const updatedList = taskList.map((item, i) => {
      return i === index ? { ...item, task: newTask } : item;
    });
    setTaskList(updatedList);
  };

  const onChangeTaskName = (e) => {
    setUserInput(e.target.value);
  };

  return (
    <div className="container mx-auto mt-16 max-w-lg p-6 border-2 rounded-lg bg-slate-700 border-black">
      <div className="text-center m-2.5">
        <h2>To Do App</h2>
      </div>
      <form
        className="text-center"
        //   form { text-align: center;
        onSubmit={addTodos}
      >
        <input
          className="h-9 p-2 w-full max-w-md text-lg mb-2 outline-none"
          type="text"
          value={userInput}
          onChange={onChangeTaskName}
        />
        <button className="h-8 px-2 text-lg ml-2 cursor-pointer" type="submit">
          {" "}
          {isEdit ? "Update Task" : "Add Task"}
        </button>
      </form>

      <div className="todoscontainer mt-8 max-h-[550px] overflow-y-auto overflow-x-hidden">
        {taskList.length > 0 ? (
          taskList.map((item, index) => (
            <Task
              key={item.id}
              item={item}
              index={index}
              deleteTask={deleteTask}
              editTask={editTask}
              handleTaskEdit={handleTaskEdit}
              setUserInput={setUserInput}
            />
          ))
        ) : (
          <p className="w-full p-4 text-center border text-lg">
            No Task Available Now
          </p>
        )}
      </div>
    </div>
  );
};

export default ToDo;
