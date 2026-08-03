import { Route, Routes, Navigate } from 'react-router-dom'
import Quiz from './pages/Quiz'
import Login from './components/Login'
import SignUp from './components/SignUp'


const App = () => {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  return (
    <Routes>
      <Route path="/"
        element={
          isLoggedIn ? <Navigate to="/quiz" /> : <Login />
        }
      />
      <Route path="/signup" element={<SignUp />} />

      <Route path="/quiz"
        element={isLoggedIn ? <Quiz /> : <Navigate to="/" />
        }
      />
    </Routes>
  )
}

export default App
