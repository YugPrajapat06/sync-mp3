import React from 'react'
import { Play, User } from "lucide-react"


const Home = () => {
  return (
    <div className='flex h-screen w-screen text-white '>

      {/* First Part */}
      {/* When room not created */}
      {/* <div className='h-full w-2/5 border-r border-white/20 flex flex-col items-center justify-center gap-8 px-10 py-5'>
        <div className='flex flex-col items-center justify-center gap-2'>
          <User className='w-16 h-16' />
          <h1>Yugvendra Prajapat</h1>
        </div>
        <div className='flex flex-col gap-5'>
          <div className='flex items-center justify-center gap-5 text-[12px] lg:text-sm'>
            <button className='px-4 py-2 border rounded-2xl active:scale-95 bg-emerald-500'>
              CREATE ROOM
            </button>
            <form className='flex gap-4' action="">
              <input className='px-4 py-1' type="text" placeholder='Enter Room Id' />
              <button className='px-4 py-2 border rounded-2xl active:scale-95 '>
                JOIN ROOM
              </button>
            </form>
          </div>
          <div className='flex flex-col justify-center items-center gap-10'>
            <p>To play song you have to first create or join room.</p>
            <h1 className='text-4xl font-bold text-center text-transparent bg-linear-90 from-emerald-500 to-white bg-clip-text' >Sync-MP3</h1>
          </div>
        </div>
      </div> */}

      {/* When room created */}
      <div className="h-full w-2/5 border-r border-white/20 flex flex-col items-center justify-start">
        <div className='w-full h-1/4 max-h-fit px-5 py-4 flex flex-col justify-center items-center gap-2 border-b border-white/20'>
          <User className='h-16 w-16' />
          <h1 className='text-xl font-semibold'>Yugvendra Prajapat</h1>
          <p>Room ID: 123456</p>
        </div>
        <div className='w-full h-3/4 flex flex-col justify-start items-start p-8'>
          
          <div className='w-full h-1/4 flex  justify-start items-start gap-2'>
            <div className='w-1/2 h-full flex flex-col justify-start items-start ga-2'>
              <p>Host : Yugvendra Prajapat</p>
              <p>Song : Song Name is Here</p>

            </div>
            <div className='w-1/2 h-full flex flex-col justify-start items-start gap-2'>
              <p>Listeners : 12</p>
            </div>
          </div>

          <div className='w-full h-1/2 flex justify-start items-center gap-10 mt-1'>
            <p>State : Playing</p>
            <button className='h-12 w-12 rounded-full bg-emerald-400 flex justify-center items-center active:scale-95'>
              <Play />
            </button>
            <button className='h-10 w-40 rounded-xl border active:scale-95'>Change Song</button>
          </div>

          <div className='flex flex-wrap overflow-y-scroll remove_scrollbar h-2/4 w-full  mt-2'>
            {
              Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className='h-6 w-1/2  border border-white/20'></div>
              ))
            }
          </div>
        </div>
      </div>

      {/* Second Part */}
      <div className='relative h-full w-3/5 flex flex-col items-center justify-center '>
        <img className='h-full w-full object-cover' src="https://i.pinimg.com/736x/f3/eb/f2/f3ebf21e5b270bcade40b65f3c66b6ef.jpg" alt="" />
        <div className='absolute top-1/2 left-1/2 bg-mist-900 -translate-x-1/2 -translate-y-1/2 aspect-square w-[70%] flex justify-center items-center  rounded-full'>
          <div className='relative h-[95%] w-[95%] rounded-full bg-white/20 overflow-hidden '>
            <img className='cd_animation h-full w-full object-cover' src="https://i.pinimg.com/1200x/1f/98/c9/1f98c973b7ccc26e500afa273775797c.jpg" alt="" />
            <div className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-mist-900 h-[15%] w-[15%] rounded-full'></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
