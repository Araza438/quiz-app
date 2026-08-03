import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'


const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (user) =>
        user.username === username &&
        user.password === password
    );

    if (user) {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/quiz");
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div
      className='bg-white rounded-xl shadow p-6 mb-6'
    >
      <h1
        className='text-2xl font-bold text-center mb-4'
      >
        Login
      </h1>
      <form
        className='flex flex-col gap-4'
        onSubmit={handleLogin}
      >
        <label
          htmlFor="username"
        >
          Username:
        </label>
        <input
          className='border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500'
          type="text"
          id="username"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <label
          htmlFor="password"
        >
          Password:
        </label>
        <input
          className='border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500'
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <button
          className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md'
          type="submit"
        >
          Login
        </button>
      </form>
      <p
        className='text-center text-gray-500 text-sm mt-4'
      >
        Don't have an account?
        <Link
          to="/signup"
          className='text-blue-500 hover:underline'
        >
          Sign up here
        </Link>
      </p>
    </div>
  )
}

export default Login
