/****************************************************
* App.jsx
* CJ 12/30/2026 
* imports styles from App.css
* imports LoginForm components
* imports MfaVerification component
* imports Dashboard component
* conditional rendering
* components will be displayed based on the state
***************************************************/

import { useState } from 'react'

import LoginForm from './components/LoginForm'
import MfaVerification from './components/MfaVerification'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  //application starts on the login screen
  const [step, setStep] = useState('login')

  return (
    //steps are conditional rendering
    //react will decide which component to display based on logic
    <main>
      <h1>MFA Module</h1>

      
     
      {step === 'login' && (
        <LoginForm
          //when LoginForm submitted, change state to mfa
          onLogin={() => setStep('mfa')}
        />
      )}

      {step === 'mfa' && (
        <MfaVerification
          //when verification form submitted change state to success
          onVerify={() => setStep('success')}
        />
      )}

      {step === 'success' && (
        <Dashboard />
      )}
    </main>
  )
}

export default App