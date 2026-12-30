/************************************************
* MfaVerification.jsx
* CJ 12/30/2026 
************************************************/

import { useState } from 'react'

function MfaVerification({ onVerify }) {
    const [code, setCode ] = useState('')
    const [error, setError] = useState('')

    function handleSubmit(event) {
        event.preventDefault()

        if (code === '123456') {
            setError('')
            onVerify()
        } else {
            setError('Invalid code. Try 123456.')
        }
    }

    return (
        
    )
}