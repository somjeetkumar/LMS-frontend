import { useState } from 'react'
import './App.css'
import Home from './features/public/pages/Home.jsx'
import router from './routes/MainRoute.jsx'
import { RouterProvider } from 'react-router-dom'
import { AuthContextProvider } from './context/AuthContext.jsx'

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
    
    
      <AuthContextProvider>
        <RouterProvider router={router} />
      </AuthContextProvider>
      
    </>
  )
}

export default App



// https://chatgpt.com/s/t_69f95b2abd6c81919d35b1dc3b50a63d   task