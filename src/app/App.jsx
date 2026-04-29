import { useState } from 'react'

import './App.css'
// import TestServices from './TestServices'
// import RoleSelectionPage from '../features/onboarding/pages/RoleSelectionPage'
import PersonalDetailsPage from '../features/onboarding/pages/PersonalDetailsPage'
import AppRouter from '../core/router/AppRouter'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { APIProvider } from '@vis.gl/react-google-maps';
function App() {
  const [count, setCount] = useState(0)

  return(
    <APIProvider apiKey={import.meta.env.VITE_GOOGLE_API_KEY}> 
      <AppRouter />
      <ToastContainer position="top-right" autoClose={4000} hideProgressBar={false} newestOnTop closeOnClick pauseOnFocusLoss draggable pauseOnHover />
    </APIProvider>
  );

  // return (
  //   <>
    
  //     {/* <RoleSelectionPage /> */}
  //     <PersonalDetailsPage />
  //     {/* <TestServices /> */}
  //   </>
  // )
}

export default App
