import React from 'react'

const Register = () => {
  return (
    <div className='relative h-screen w-screen overflow-hidden flex justify-center items-center'>
      <img className='h-100 w-100 lg:h-[80vh] lg:w-[80vh] rounded-full object-cover' src="https://i.pinimg.com/1200x/cc/71/bd/cc71bd65eb8036853a2d570e381619c6.jpg" alt="" />
      <div className='absolute bottom-[0%] right-[0%] h-1/3 md:h-fit lg:h-fit w-full bg-black/20 backdrop-blur-lg shadow-[inset_0px_0px_10px_white] flex justify-start p-4'>
        <div className='w-1/3 flex flex-col justify-center items-center text-center border-r border-white/10'>
          <h1 className='text-white font-semibold text-xl md:text-3xl lg:text-6xl uppercase tracking-widest'>Register <br /> Yourself</h1>
        </div>
        <form className='w-2/3 lg:w-1/2 flex flex-col justify-start items-start gap-2 p-4'>
          <input className='p-2 w-full border border-white text-white text-sm lg:text-base' type="text" placeholder='Enter Name' />
          <input className='p-2 w-full border border-white text-white text-sm lg:text-base' type="email" placeholder='Enter Email' />
          <button className='text-white bg-white/10 px-4 py-2 w-full rounded-xl text-sm lg:text-base' type="submit">Submit</button>
        </form>
      </div>
    </div>
  )
}

export default Register
