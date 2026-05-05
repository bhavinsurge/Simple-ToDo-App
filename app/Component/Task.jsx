function Task({index, item, setUserInput, editTask, deleteTask, handleTaskEdit}) {
    return (
      <div className="tasks tasks flex items-center gap-3 mb-4" key={item.id}>
        <div className="todo flex items-center justify-between h-11 w-full border p-2 text-lg">
          <div
            contentEditable
            suppressContentEditableWarning={true}
            onBlur={(e) => handleTaskEdit(index, e.target.innerText)}
            onFocus={() => setUserInput(item.task)} // Set the current task value when focused
          >
            {item.task}
          </div>
          <div className="flex gap-2">
            <button className="edit bg-green-300 text-black text-xs px-2 py-1 rounded cursor-pointer" onClick={() => editTask(index)}>
              Edit
            </button>
            <button className="delete bg-red-400 text-black text-xs px-2 py-1 rounded cursor-pointer" onClick={() => deleteTask(item)}>
              Delete
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  export default Task;
  