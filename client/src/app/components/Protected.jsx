import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import { useAuth } from '../../features/auth/hooks/useAuth'
import Loading from './Loading'

const Protected = ({ children }) => {

    const navigate = useNavigate()
    const { handleGetMe } = useAuth();

    useEffect(() => {
        async function userProtection() {
            const isAuthenticate = await handleGetMe();
            if (!isAuthenticate) navigate('/login')
        }
        userProtection()
    }, [])

    const { user } = useSelector((state) => state.auth);

    return (
        <>
            {
                user ? children : <Loading/>
            }
        </>
    )
}

export default Protected
