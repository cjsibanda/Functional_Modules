/************************************************
* MfaVerification.jsx
* CJ 12/30/2026 
* has state
* useState('') creates a state [code]
* setCode() updates the code when user types
************************************************/

import { useState } from 'react'

function MfaVerification({ onVerify }) {
    const [code, setCode ] = useState('')
    const [error, setError] = useState('')

    function handleSubmit(event) {
        event.preventDefault()
        //this code (123456) is just for demo/testing
        if (code === '123456') {
            setError('')
            onVerify()
        } else {
            setError('Invalid code. Try 123456')
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Verify Your Idendity</h2>

            <p>
                Enter the 6 digit verification code
            </p>

            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="Enter code"
              //connects the input to the react state
              value={code}
              //onchange responds to changes in the input
              onChange={(event) => 
                setCode(event.target.value)
              }
              required
            />

            {error && <p>{error}</p>}

            <button type="submit">
                Verify
            </button>
        </form>
    )
}

export default MfaVerification