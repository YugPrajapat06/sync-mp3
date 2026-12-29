import React, { useEffect, useRef, useState } from 'react'
import { EighthNote, Pause, Play, SixteenthNotes, User } from "lucide-react"
import { useSelector } from 'react-redux'
import Loading from '../../../app/components/Loading'
import { useRoom } from '../hooks/useRoom.js'
import socket from '../../socket/socket.js'

const Home = () => {

  const audioInput = useRef(null)
  const audioRef = useRef(null)

  const [audio, setAudio] = useState(null)
  const [audioUrl, setAudioUrl] = useState(null)
  const [roomId, setRoomId] = useState('')
  const [joined, setJoined] = useState(false)
  const [connected, setConnected] = useState(false)
  const [playState, setPlayState] = useState(false)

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
  }

  const handleAudioFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    

    console.log("Room id check  for add Song:: ", currentRoom.roomId);

    currentRoom.roomId && await handleAddSong(file, currentRoom.roomId)

    getState()
    
  }

  useEffect(() => {}, [audio])


  useEffect(() => {


    const handleConnect = () => {
      setConnected(true)
    }
    const handleDisconnect = () => {
      setConnected(false)
      setJoined(false)
    }

    const handleAudioState = (state) => {
      console.log("Audio State:", state);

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
      setPlayState(state.isPlaying);

      const audioElement = audioRef.current;

      if (!audioElement) return;

      audioElement.src = audioUrl;

      audioElement.onloadedmetadata = async () => {

        const elapsed = state.isPlaying
          ? (Date.now() - state.serverTime) / 1000
          : 0;

        const targetPosition = state.position + elapsed;

        audioElement.currentTime = targetPosition;

        if (state.isPlaying) {
          try {
            await audioElement.play();
          } catch (error) {
            console.error("Audio playback failed:", error);
          }
        } else {
          audioElement.pause();
        }
      };

      audioElement.load();
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("audio-state", handleAudioState);

    socket.connect()
    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("audio-state", handleAudioState);
      socket.disconnect();
    }
  }, [])

  const getState = async () => {
    if(!audio) return;

    socket.emit("get-state");
    
  }

  const playAudio = async () => {

    if (!audio ) return;

    try {
      const audioElement = audioRef.current
      await audioElement.play();

      socket.emit("play-audio", audioElement.currentTime);
      setPlayState(true);

    } catch (error) {
      console.error("Unable to play audio:", error);
    }
  };


  const pauseAudio = () => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.pause();

    socket.emit("pause-audio", audio.currentTime);
    setPlayState(false);
  };

  return (
    <div className='flex h-screen w-screen text-white '>
      {
        currentRoom ?
          <div className="h-full w-2/5 border-r border-white/20 flex flex-col items-center justify-start">
            <div className='relative w-full h-1/4 max-h-fit px-5 py-4 flex flex-col justify-center items-center gap-2 border-b border-white/20'>
              <User className='h-16 w-16' />
              <h1 className='text-xl font-semibold'>{user.name}</h1>
              <p>{currentRoom.roomId}</p>
              <div className='h-fit w-fit absolute bottom-0 right-0 p-4'>
                <button className='bg-red-300/20 rounded-xl px-4 py-2 active:scale-95'>Exit room</button>
              </div>
            </div>

            <div className='w-full h-3/4 flex flex-col justify-start items-start p-8'>

              <div className='w-full h-1/4 flex  justify-start items-start gap-2'>
                <div className='w-1/2 h-full flex flex-col justify-start items-start ga-2'>
                  <p>Host : {currentRoom.host?.name || currentRoom.name}</p>
                  <p>Song : {audio ? audio.originalname : "No file"}</p>

                </div>
                <div className='w-1/2 h-full flex flex-col justify-start items-start gap-2'>
                  <p>Listeners : 12</p>
                </div>
              </div>

              <div className='h-30 w-full bg-white/10 rounded-2xl p-2'>
                <button onClick={() => audioInput.current.click()} className='h-full w-full font-semibold  border flex justify-center items-center gap-2 bg-black/30 border-white/20 rounded-2xl active:scale-95'>
                  <SixteenthNotes className='text-red-500' /> Upload Song
                </button>
                <input type="file"
                  className='hidden'
                  ref={audioInput}
                  accept="audio/*"
                  onChange={handleAudioFileChange}
                />
              </div>

              <div className='w-full h-1/2 flex justify-between items-center gap-10 mt-1'>
                <p>State : Playing</p>
                <div className='h-12 w-full overflow-hidden flex flex-col gap-1 justify-center items-center text-center'>
                  <p>{audio ? audio.originalname : "No file"}</p>
                  <div className='relative h-1 w-full bg-white/10 rounded-2xl'>
                    <div className='absolute left-0 slide-animation h-full w-20 bg-blue-700 rounded-2xl'></div>
                  </div>
                </div>
                <button onClick={() => {
                  if (!playState) {
                    playAudio()
                    setPlayState(true)
                  } else {
                    pauseAudio()
                    setPlayState(false)
                  }
                }} className='h-16 w-16 shrink-0 rounded-full bg-emerald-400 flex justify-center items-center active:scale-95'>
                  {playState ? <Pause /> : <Play />}
                </button>

              </div>
              <audio className='hidden' ref={audioRef} controls={false} src={audioUrl || undefined} />
              <div className='flex flex-wrap overflow-y-scroll remove_scrollbar h-2/4 w-full  mt-2'>
                {
                  Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className='h-6 w-1/2  border border-white/20'></div>
                  ))
                }
              </div>
            </div>
          </div> : <div className='h-full w-2/5 border-r border-white/20 flex flex-col items-center justify-center gap-8 px-10 py-5'>
            <div className='flex flex-col items-center justify-center gap-2'>
              <User className='w-16 h-16' />
              <h1>{user.name}</h1>
            </div>
            <div className='flex flex-col gap-5'>
              <div className='flex items-center justify-center gap-5 text-[12px] lg:text-sm'>
                <button onClick={() => {
                  HandleCreateRoomFnc()
                }} className='px-4 py-2 border rounded-2xl active:scale-95 bg-emerald-500'>
                  CREATE ROOM
                </button>
                <form onSubmit={(e) => {
                  e.preventDefault()
                  roomId ? HandleJoinRoomFnc(roomId) : null
                }} className='flex gap-4' action="">
                  <input onChange={(e) => {
                    setRoomId(e.target.value)
                  }} className='px-4 py-1' type="text" placeholder='Enter Room Id' />
                  <button type='submit' className='px-4 py-2 border rounded-2xl active:scale-95 '>
                    JOIN ROOM
                  </button>
                </form>
              </div>
              <div className='flex flex-col justify-center items-center gap-10'>
                <p>To play song you have to first create or join room.</p>
                <h1 className='text-4xl font-bold text-center text-transparent bg-linear-90 from-emerald-500 to-white bg-clip-text' >Sync-MP3</h1>
              </div>
            </div>
          </div>
      }



      {/* When room created */}


      {/* Second Part */}
      <div className='relative h-full w-3/5 flex flex-col items-center justify-center '>
        <img className='h-full w-full object-cover' src="https://i.pinimg.com/736x/f3/eb/f2/f3ebf21e5b270bcade40b65f3c66b6ef.jpg" alt="" />
        <div className='absolute top-1/2 left-1/2 bg-mist-900 -translate-x-1/2 -translate-y-1/2 aspect-square w-[70%] flex justify-center items-center  rounded-full'>
          <div className='relative h-[95%] w-[95%] rounded-full bg-white/20 overflow-hidden '>
            <img className='cd_animation h-full w-full object-cover' src="https://i.pinimg.com/1200x/1f/98/c9/1f98c973b7ccc26e500afa273775797c.jpg" alt="" />
            <div className='absolute  left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-mist-900 h-[15%] w-[15%] rounded-full flex justify-center items-center text-white/50'>
              <Play />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
