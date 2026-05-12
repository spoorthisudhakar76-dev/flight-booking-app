import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      // SAVE TOKEN
      localStorage.setItem(
        "token",
        res.data.token
      );

      // SAVE USER EMAIL
      localStorage.setItem(
        "userEmail",
        res.data.user.email
      );

      alert("Login Successful");

      navigate("/flights");
    } catch (error) {
      console.log(error);

      alert("Login Failed");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-600 to-indigo-800">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-3xl shadow-2xl w-[400px]"
      >

        <h1 className="text-4xl font-bold mb-8 text-center text-blue-600">
          Login
        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          className="border w-full p-4 mb-5 rounded-xl"
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="border w-full p-4 mb-5 rounded-xl"
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button className="bg-blue-600 hover:bg-blue-700 text-white w-full p-4 rounded-xl text-lg font-bold">
          Login
        </button>

      </form>
    </div>
  );
}

export default Login;