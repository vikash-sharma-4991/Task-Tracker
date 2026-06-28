import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import API from "../services/api";

const Dashboard = () => {

  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data.tasks);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto mt-8">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-3xl font-bold">
            My Tasks
          </h2>

          <button
            onClick={() => {
              setSelectedTask(null);
              setShowModal(true);
            }}
            className="bg-green-600 text-white px-5 py-3 rounded"
          >
            + New Task
          </button>

        </div>

        <div className="grid md:grid-cols-3 gap-5">

          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              refresh={fetchTasks}
              onEdit={(task) => {
                setSelectedTask(task);
                setShowModal(true);
              }}
            />
          ))}

        </div>

      </div>

      {showModal && (

<div className="fixed inset-0 bg-black/50 flex justify-center items-center">

<div className="bg-white p-6 rounded-xl w-[450px]">

<h2 className="text-2xl font-bold mb-5">

{selectedTask ? "Edit Task" : "Create Task"}

</h2>

<TaskForm

selectedTask={selectedTask}

refresh={fetchTasks}

closeModal={() => setShowModal(false)}

/>

</div>

</div>

      )}

    </>
  );
};

export default Dashboard;