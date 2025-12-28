import { useState } from 'react'

import './App.css'
// import TestServices from './TestServices'
// import RoleSelectionPage from '../features/onboarding/pages/RoleSelectionPage'
import PersonalDetailsPage from '../features/onboarding/pages/PersonalDetailsPage'
import AppRouter from '../core/router/AppRouter'

function App() {
  const [count, setCount] = useState(0)

  return <AppRouter />;

  // return (
  //   <>
    
  //     {/* <RoleSelectionPage /> */}
  //     <PersonalDetailsPage />
  //     {/* <TestServices /> */}
  //   </>
  // )
}

export default App
