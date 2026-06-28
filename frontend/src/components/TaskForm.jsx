import { useState, useEffect } from "react";
import API from "../services/api";

const TaskForm = ({ selectedTask, refresh, closeModal }) => {

  const [task, setTask] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
  });

  useEffect(() => {
    if (selectedTask) {
      setTask({
        title: selectedTask.title,
        description: selectedTask.description,
        priority: selectedTask.priority,
        status: selectedTask.status,
        dueDate: selectedTask.dueDate
          ? selectedTask.dueDate.substring(0, 10)
          : "",
      });
    }
  }, [selectedTask]);

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      if (selectedTask) {

        await API.put(
          `/tasks/${selectedTask._id}`,
          task
        );

      } else {

        await API.post("/tasks", task);

      }

      refresh();

      closeModal();

    } catch (error) {

      alert("Something went wrong");

    }

  };

  return (

<form onSubmit={handleSubmit} className="space-y-4">

<input

type="text"

name="title"

placeholder="Task Title"

value={task.title}

onChange={handleChange}

className="border w-full p-3 rounded"

required

/>

<textarea

name="description"

placeholder="Description"

value={task.description}

onChange={handleChange}

className="border w-full p-3 rounded"

/>

<select

name="priority"

value={task.priority}

onChange={handleChange}

className="border w-full p-3 rounded"

>

<option>Low</option>

<option>Medium</option>

<option>High</option>

</select>

<select

name="status"

value={task.status}

onChange={handleChange}

className="border w-full p-3 rounded"

>

<option>Pending</option>

<option>In Progress</option>

<option>Completed</option>

</select>

<input

type="date"

name="dueDate"

value={task.dueDate}

onChange={handleChange}

className="border w-full p-3 rounded"

/>

<button

className="bg-blue-600 text-white w-full py-3 rounded"

>

{selectedTask ? "Update Task" : "Create Task"}

</button>

</form>

  );

};

export default TaskForm;