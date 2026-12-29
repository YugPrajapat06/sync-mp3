import React, { useEffect, useState } from 'react'
import sync_bg from '../../../assets/sync_bg.jpg'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { setError } from '../slices/auth.slice.js'


const Register = () => {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [validationError, setValidationError] = useState(null)

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleRegister } = useAuth();
  const { error, loading} = useSelector((state) => state.auth);

  useEffect(()=>{
    dispatch(setError(null))
    setValidationError('')
  },[dispatch])

  const handleSubmit = async(e) => {
    e.preventDefault();
    setValidationError('')

    if(!name || !email){
      setValidationError('Name and Email both are required')
      return
    }

    const success = await handleRegister({ name, email })

    if(success){
      setValidationError('')
      dispatch(setError(null))
      setName('')
      setEmail('')
      navigate('/')
    }

  }

  return (
    <div className='relative h-screen w-screen overflow-hidden flex justify-center items-center'>
      <img className='h-full w-full object-cover' src={sync_bg} alt="" />
      <div className='absolute h-120 w-100 flex flex-col justify-start items-center gap-8 bg-white/10 backdrop-blur-2xl rounded-2xl p-4'>
        <div className='w-full flex flex-col justify-center items-center'>
          <h1 className='text-2xl font-semibold [text-shadow:2px_2px_8px_#9333ea]'>Register Yourself</h1>
          <p className='text-white/80 text-center mt-2'>
            Welcome! Please enter your details to create an account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className='w-full h-full flex flex-col justify-start items-center gap-4 px-4' action="">
          <input onChange={(e)=> setName(e.target.value)} type="text" placeholder='Name' className='bg-white/20 text-white w-full placeholder:text-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500 p-2 rounded-md' />
          <input onChange={(e)=> setEmail(e.target.value)} type="email" placeholder='Email' className='bg-white/20 text-white w-full placeholder:text-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500 p-2 rounded-md' />
          <button disabled={loading} className='bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-8 rounded-md active:scale-95' type="submit">
            {loading ? 'Processing ..' : 'Register'}
          </button>
          <div className='text-red-500 w-full h-fit text-sm text-center mt-4'>
            {
              (validationError || error) && <div className='h-fit w-full px-4 py-2 bg-red-500/20 rounded-md'>
                {validationError || error}
              </div>
            }
          </div>

          <div className='absolute bottom-[10%] text-white/80 text-center mt-2'>
            Already have an account? <a href="/login" className='text-red-500 hover:underline'>Login here</a>
          </div>
        </form>

      </div>
    </div>
  )
}

export default Register
