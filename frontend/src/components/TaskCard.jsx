import API from "../services/api";

const TaskCard = ({ task, refresh, onEdit }) => {

  const deleteTask = async () => {

    if (!window.confirm("Delete this task?")) return;

    try {

      await API.delete(`/tasks/${task._id}`);

      refresh();

    } catch (error) {

      alert("Delete Failed");

    }

  };

  return (

    <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white shadow-xl rounded-2xl p-6 hover:scale-105 hover:shadow-2xl transition duration-300">

      <h2 className="text-2xl font-bold">
        {task.title}
      </h2>

      <p className="mt-3 text-gray-100">
        {task.description}
      </p>

      <div className="mt-5 space-y-2">

        <p>
          <strong>Status:</strong> 
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              task.status === "Completed"
                ? "bg-green-500"
                : task.status === "In Progress"
                ? "bg-yellow-400 text-black"
                : "bg-red-500"
            }`}
          >
            {task.status}
          </span>
        </p>

        <p>
          <strong>Priority:</strong> 
           <span className="bg-blue-500 px-3 py-1 rounded-full text-sm">
            {task.priority}
          </span>
        </p>

        <p>
          <strong>Due:</strong>{" "}
          {task.dueDate
            ? new Date(task.dueDate).toLocaleDateString()
            : "-"}
        </p>

      </div>

      <div className="flex gap-3 mt-6">

        <button
          onClick={() => onEdit(task)}
          className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-lg transition"
        >
          Edit
        </button>

        <button
          onClick={deleteTask}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition"
        >
          Delete
        </button>

      </div>

    </div>

  );

};

export default TaskCard;