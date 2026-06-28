import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { toast, Toaster } from "react-hot-toast";

const Register = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({

    name: "",

    email: "",

    password: ""

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.post("/auth/register", formData);

      toast.success("Registration Successful");

      setTimeout(() => {

        navigate("/");

      },1000);

    }

    catch(error){

      toast.error(

        error.response?.data?.message ||

        "Registration Failed"

      );

    }

  };

  return (

<>
<Toaster/>

<div className="min-h-screen flex justify-center items-center bg-gray-100">

<div className="bg-white p-8 rounded-xl shadow-lg w-[400px]">

<h2 className="text-3xl font-bold text-center mb-6">

Register

</h2>

<form onSubmit={handleSubmit}>

<input

type="text"

name="name"

placeholder="Name"

onChange={handleChange}

className="border w-full p-3 rounded mb-4"

/>

<input

type="email"

name="email"

placeholder="Email"

onChange={handleChange}

className="border w-full p-3 rounded mb-4"

/>

<input

type="password"

name="password"

placeholder="Password"

onChange={handleChange}

className="border w-full p-3 rounded mb-4"

/>

<button

className="bg-green-600 w-full text-white py-3 rounded"

>

Register

</button>

</form>

<p className="text-center mt-5">

Already have account?

<Link

to="/"

className="text-blue-600 ml-2"

>

Login

</Link>

</p>

</div>

</div>

</>

  );

};

export default Register;