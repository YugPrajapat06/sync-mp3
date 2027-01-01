import React, { useEffect, useRef, useState } from 'react'
import { EighthNote, Pause, Play, SixteenthNotes, User } from "lucide-react"
import { useSelector } from 'react-redux'
import Loading from '../../../app/components/Loading'
import { useRoom } from '../hooks/useRoom.js'
import socket from '../../socket/socket.js'

const Home = () => {

  const CdArray = [
    'https://i.pinimg.com/1200x/a6/ab/0f/a6ab0f70dcaebcb0c4a83569cc6619d6.jpg',
    'https://i.pinimg.com/1200x/3a/f2/97/3af2976a8ae68a8439339016e10d36f3.jpg',
    'https://i.pinimg.com/736x/f2/f6/69/f2f669969f253c9f7472c989928fea3d.jpg',
    'https://i.pinimg.com/1200x/55/46/2c/55462ca9e599c06ac213bc98fda2cfdf.jpg',
    'https://i.pinimg.com/1200x/c2/17/69/c21769e1134b98d4815cd6374ceafdf5.jpg',
    'https://i.pinimg.com/736x/ec/4e/c3/ec4ec3d9de821c7d610d42bb5def4720.jpg',
    'https://i.pinimg.com/736x/0d/e0/9c/0de09cbe8f42ee2e2846af97525a1a17.jpg',
    'https://i.pinimg.com/736x/c3/79/a4/c379a484ad2a6d38ac294608830a7144.jpg',
    'https://i.pinimg.com/1200x/1f/98/c9/1f98c973b7ccc26e500afa273775797c.jpg'
  ]

  const audioInput = useRef(null)
  const audioRef = useRef(null)
  const playTimeoutRef = useRef(null);

  const [cdIndex, setCdIndex] = useState(0)
  const [listeners, setListeners] = useState(1)
  const [audio, setAudio] = useState(null)
  const [audioUrl, setAudioUrl] = useState(null)
  const [delay, setDelay] = useState(0)
  const [roomId, setRoomId] = useState('')
  const [joined, setJoined] = useState(false)
  const [connected, setConnected] = useState(false)
  const [playState, setPlayState] = useState(false)
  const [state, setState] = useState(null)

  const { user } = useSelector((state) => state.auth)
  const { currentRoom } = useSelector((state) => state.room)

  const { handleCreateRoom, handleGetRoom, handleJoinRoom, handleAddSong } = useRoom()

  const HandleCreateRoomFnc = async () => {
    const room = await handleCreateRoom({ name: user.name })
    await handleGetRoom(room._id)


    if (!room.roomId || !connected) return;

    socket.emit("join-room", room.roomId, (response) => {
      if (response.success) {
        setJoined(true);
        console.log("Joined:", response.roomId);
      } else {
        console.log(response.message);
      }
    })
  }


  const HandleJoinRoomFnc = async (roomId) => {

    if (!roomId.trim() || !connected) {
      console.log("Room Id not present");
      return
    };

    socket.emit("join-room", roomId.trim(), (response) => {
      if (response.success) {
        setJoined(true);
        console.log("Joined:", response.roomId);
      } else {
        console.log(response.message);
      }
    })

    await handleJoinRoom(roomId)
    getListeners()
  }

  const handleAudioFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;


    currentRoom.roomId && await handleAddSong(file, currentRoom.roomId)

    getState()

    setCdIndex(Math.floor(Math.random() * 4))

  }

  useEffect(() => { }, [audio, listeners])


  useEffect(() => {


    const handleConnect = () => {
      setConnected(true)
    }
    const handleDisconnect = () => {
      setConnected(false)
      setJoined(false)
    }

    const handleAudioState = (state) => {
      // console.log("Audio State:", state);
      setState(state)
      setPlayState(state.isPlaying);
      setListeners(state.listeners)
      setDelay(state.delay)
      const song = state.song;

      if (!song) return;

      // Convert received ArrayBuffer into Blob
      const audioBlob = new Blob(
        [song.buffer],
        { type: song.mimetype }
      );

      const audioUrl = URL.createObjectURL(audioBlob);

      setAudioUrl(audioUrl);
      setAudio(song);


      const audioElement = audioRef.current;

      if (!audioElement) return;

      audioElement.src = audioUrl;

      audioElement.onloadedmetadata = async () => {

        const elapsed = state.isPlaying
          ? (Date.now() - state.serverTime) / 1000
          : 0;

        const targetPosition = state.position + elapsed;

        audioElement.currentTime = targetPosition;

        
      };

      audioElement.load();
    };

    const handleStart = (delay) => {
      const audioElement = audioRef.current;
      if(!audioElement) return;

      clearTimeout(playTimeoutRef.current)
      
      const remainingTime = Math.max(0, delay - Date.now())

      playTimeoutRef.current = setTimeout(async ()=>{
        try {
          await audioElement.play();
          
        } catch (error) {
          console.error("Audio playback failed:", error);
        }
      },remainingTime)
    }

    const handleStop = (delay) => {
      const audioElement = audioRef.current;
      if(!audioElement) return;

      clearTimeout(playTimeoutRef.current)

      const remainingTime = Math.max(0, delay - Date.now())

      playTimeoutRef.current = setTimeout(async ()=>{
        try {
          audioElement.pause();
          
        } catch (error) {
          console.error("Audio pause failed:", error);
        }
      }, remainingTime)
    }

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("audio-state", handleAudioState);
    socket.on("start", handleStart)
    socket.on("stop", handleStop)

    socket.connect()
    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("audio-state", handleAudioState);
      socket.off("start", handleStart);
      socket.off("stop", handleStop);
      socket.disconnect();
    }
  }, [])

  const getState = () => {


    socket.emit("get-state");

  }

  const playAudio = async () => {

    const audioElement = audioRef.current;

    if (!audioElement || !audio) return;

    socket.emit("play-audio", audioElement.currentTime);
  };


  const pauseAudio = () => {
    const audioElement = audioRef.current;

    if (!audioElement) return;

    socket.emit("pause-audio", audioElement.currentTime);
  };

  const getListeners = () => {
    socket.emit("get-listeners")
  }

  return (
    <main className='flex min-h-screen w-full flex-col overflow-x-hidden bg-[#080b12] text-white lg:h-screen lg:flex-row lg:overflow-hidden'>
      {currentRoom ? (
        <section className='relative z-10 flex w-full flex-col border-b border-white/10 bg-[#0b1019]/95 lg:h-full lg:w-[42%] lg:border-b-0 lg:border-r'>
          <header className='flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8 lg:min-h-[22%] lg:justify-center lg:px-6'>
            <div className='flex min-w-0 items-center gap-3 lg:flex-col lg:gap-2'>
              <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 sm:h-14 sm:w-14'>
                <User className='h-7 w-7 text-emerald-300 sm:h-8 sm:w-8' />
              </div>
              <div className='min-w-0 lg:text-center'>
                <h1 className='truncate text-lg font-semibold sm:text-xl'>{user.name}</h1>
                <p className='truncate text-sm text-white/50'>Room {currentRoom.roomId}</p>
              </div>
            </div>
            <button className='shrink-0 rounded-xl border border-red-300/20 bg-red-400/10 px-3 py-2 text-sm text-red-200 transition hover:bg-red-400/20 active:scale-95 sm:px-4'>
              Exit room
            </button>
          </header>

          <div className='flex w-full flex-1 flex-col gap-5 px-5 py-5 sm:px-8 lg:gap-6 lg:overflow-y-auto lg:px-8 lg:py-7'>
            <div className='grid grid-cols-2 gap-3'>
              <div className='min-w-0 rounded-2xl border border-white/10 bg-white/4 p-4'>
                <p className='text-xs uppercase tracking-wider text-white/40'>Host</p>
                <p className='mt-1 truncate font-medium'>{currentRoom.host?.name || currentRoom.name}</p>
              </div>
              <div className='min-w-0 rounded-2xl border border-white/10 bg-white/4 p-4'>
                <p className='text-xs uppercase tracking-wider text-white/40'>Listeners</p>
                <p className='mt-1 font-medium'>{listeners || 1}</p>
              </div>
              <div className='col-span-2 min-w-0 rounded-2xl border border-white/10 bg-white/4 p-4'>
                <p className='text-xs uppercase tracking-wider text-white/40'>Now playing</p>
                <p className='mt-1 truncate font-medium'>{audio ? audio.originalname : "No song uploaded"}</p>
              </div>
            </div>

            <div className='rounded-2xl border border-white/10 bg-white/4 p-2'>
              <button onClick={() => audioInput.current.click()} className='flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 font-semibold text-[#07110e] transition hover:bg-emerald-300 active:scale-[0.99]'>
                <SixteenthNotes className='h-5 w-5' /> Upload Song
              </button>
              <input type="file"
                className='hidden'
                ref={audioInput}
                accept="audio/*"
                onChange={handleAudioFileChange}
              />
            </div>

            <div className='flex items-center gap-4 rounded-2xl border border-white/10 bg-white/4 p-4 sm:gap-5'>
              <div className='min-w-0 flex-1 overflow-hidden'>
                <p className='text-xs uppercase tracking-wider text-white/40'>{playState ? 'Playing' : 'Paused'}</p>
                <p className='mt-1 truncate font-medium'>{audio ? audio.originalname : "No file selected"}</p>
                <div className='relative mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10'>
                  <div className='slide-animation absolute left-0 h-full w-20 rounded-full bg-emerald-400'></div>
                </div>
              </div>
              <button aria-label={playState ? 'Pause song' : 'Play song'} onClick={() => {
                if (!playState) {
                  playAudio()
                  setPlayState(true)
                } else {
                  pauseAudio()
                  setPlayState(false)
                }
              }} className='flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[#07110e] shadow-lg shadow-emerald-950/30 transition hover:scale-105 hover:bg-emerald-300 active:scale-95 sm:h-14 sm:w-14'>
                {playState ? <Pause className='h-5 w-5' /> : <Play className='h-5 w-5' />}
              </button>
            </div>
            <audio className='hidden' ref={audioRef} controls={false} src={audioUrl || undefined} />
            <div className='remove_scrollbar min-h-8 flex-1 overflow-y-auto'></div>
          </div>
        </section>
      ) : (
        <section className='relative z-10 flex w-full flex-col justify-center border-b border-white/10 bg-[#0b1019]/95 px-5 py-8 sm:px-8 lg:h-full lg:w-[42%] lg:border-b-0 lg:border-r lg:px-10'>
          <div className='mx-auto flex w-full max-w-lg flex-col gap-8'>
            <div className='flex items-center gap-4'>
              <div className='flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-300/10'>
                <User className='h-7 w-7 text-emerald-300' />
              </div>
              <div className='min-w-0'>
                <p className='text-sm text-white/50'>Welcome back</p>
                <h1 className='truncate text-xl font-semibold'>{user.name}</h1>
              </div>
            </div>

            <div>
              <p className='text-sm font-medium uppercase tracking-[0.2em] text-emerald-300'>Listen together</p>
              <h2 className='mt-2 text-4xl font-bold tracking-tight sm:text-5xl'>Sync<span className='text-emerald-300'>-MP3</span></h2>
              <p className='mt-3 max-w-md text-sm leading-6 text-white/55 sm:text-base'>Create a listening room or join your friends to enjoy music in sync.</p>
            </div>

            <div className='flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/4 p-4 sm:p-5'>
              <button onClick={() => {
                HandleCreateRoomFnc()
              }} className='min-h-12 w-full rounded-xl bg-emerald-400 px-4 py-3 font-semibold text-[#07110e] transition hover:bg-emerald-300 active:scale-[0.99]'>
                CREATE ROOM
              </button>
              <form onSubmit={(e) => {
                e.preventDefault()
                roomId ? HandleJoinRoomFnc(roomId) : null
              }} className='flex flex-col gap-3 sm:flex-row' action="">
                <input onChange={(e) => {
                  setRoomId(e.target.value)
                }} className='min-h-12 min-w-0 flex-1 rounded-xl border border-white/10 bg-[#080b12] px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-emerald-300/60 focus:ring-2 focus:ring-emerald-300/10' type="text" placeholder='Enter Room ID' />
                <button type='submit' className='min-h-12 rounded-xl border border-white/15 px-5 py-3 font-semibold transition hover:border-emerald-300/50 hover:bg-white/5 active:scale-[0.99]'>
                  JOIN ROOM
                </button>
              </form>
            </div>
            <p className='text-center text-xs text-white/35 sm:text-left'>Your room, your music, perfectly in sync.</p>
          </div>
        </section>
      )}

      <section aria-label='Music artwork' className='relative flex min-h-75 w-full flex-1 items-center justify-center overflow-hidden bg-[#101721] sm:min-h-95 lg:h-full lg:min-h-0 lg:w-[58%]'>
        <img className='absolute inset-0 h-full w-full object-cover opacity-60' src="https://i.pinimg.com/736x/f3/eb/f2/f3ebf21e5b270bcade40b65f3c66b6ef.jpg" alt="" />
        <div className='absolute inset-0 bg-linear-to-b from-[#080b12]/50 via-transparent to-[#080b12]/80 lg:bg-linear-to-r lg:from-[#080b12]/40 lg:via-transparent lg:to-transparent'></div>
        <div className='relative z-10 flex aspect-square w-[min(68vw,340px)] items-center justify-center rounded-full bg-black/25 p-[3%] shadow-2xl shadow-black/50 sm:w-[min(62vw,430px)] lg:w-[min(76%,620px)]'>
          <div className='relative h-full w-full overflow-hidden rounded-full border border-white/20 bg-white/10 shadow-[inset_0_0_50px_rgba(0,0,0,0.5)]'>
            <img className={`${audio ? 'cd_animation' : ''} h-full w-full object-cover`} src={CdArray[cdIndex] || 'https://i.pinimg.com/736x/3f/e3/46/3fe346a222dc8a9deb1cc43c95f7e6bc.jpg'} alt="" />
            <div className='absolute left-1/2 top-1/2 flex h-[15%] w-[15%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#080b12]/80 text-white/70 shadow-lg'>
              <Play className='h-1/3 w-1/3 fill-current' />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
