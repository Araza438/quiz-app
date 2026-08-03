import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const SignUp = () => {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!username || !email || !password || !confirmPassword) {
            alert('Please fill in all fields')
            return
        }

        if (password !== confirmPassword) {
            alert('Passwords do not match')
            return
        }

        const existingUsers = JSON.parse(localStorage.getItem('users')) || []
        const userExists = existingUsers.some((user) => user.username === username || user.email === email)

        if (userExists) {
            alert('User already exists')
            return
        }

        // Add new user to localStorage
        const newUser = { username, email, password }
        existingUsers.push(newUser)
        localStorage.setItem('users', JSON.stringify(existingUsers))


        alert("Account created successfully!");

        setUsername("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");

        navigate("/ ");
    }

    return (
        <div
            className='bg-white rounded-xl shadow p-6 mb-6'
        >
            <h1
                className='text-2xl font-bold text-center mb-4'
            >
                Sign Up
            </h1>
            <form
                className='flex flex-col gap-4'
                onSubmit={handleSubmit}
            >
                <label
                    htmlFor="username"
                >
                    Username:
                </label>
                <input className='border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500'
                    type="text"
                    id="username"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />


                <label
                    htmlFor="email"
                >
                    Email:
                </label>
                <input
                    className='border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500'
                    type="email"
                    id="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <label
                    htmlFor="confirmPassword"
                >
                    Confirm Password:
                </label>
                <input
                    className='border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500'
                    type="password"
                    id="confirmPassword"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <button
                    className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md'
                    type="submit"
                >
                    Sign Up
                </button>
            </form>
            <p
                className='text-center text-gray-500 text-sm mt-4'>
                Already have an account?
                <Link
                    to="/ "
                    className='text-blue-500 hover:underline'
                >
                    Login here
                </Link>
            </p>
        </div>
    )
}

export default SignUp
