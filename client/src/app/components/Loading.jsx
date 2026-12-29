import React, { useRef } from 'react'


const Loading = () => {

    return (
        <div className='absolute overflow-hidden z-10 bg-black h-screen w-screen flex flex-col justify-center items-center'>
            
            <div className='absolute p-5 rounded-2xl bg-black/10 backdrop-blur-2xl'>
                <h1 className='text-6xl font-bold font-serif  text-shadow-[2px_2px_20px_black]'>LOADING ...</h1>
            </div>
        </div>
    )
}

export default Loading
