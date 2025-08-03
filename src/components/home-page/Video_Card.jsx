import React, { useRef, useState } from 'react'
import login_video from '../../assets/video/login_video.mp4'
import { Pause, Play } from 'lucide-react';

const Video_Card = () => {

  // const videoRef = useRef(null);
  // const [isPlaying, setIsPlaying] = useState(true);

   // function to toggle video play/pause
  // const toggleVideoPlayback = () => {
  //   if (videoRef.current.paused) {
  //     videoRef.current.play();
  //     setIsPlaying(true);
  //   } else {
  //     videoRef.current.pause();
  //     setIsPlaying(false);
  //   }
  // };

  return (
    <>
      {/* Video side */}
      <div className="hidden lg:block relative w-full lg:flex-1">
        <video
          // ref={videoRef}
          className="absolute inset-0 h-full w-full object-top object-cover"
          src={login_video}
          autoPlay
          loop
          muted
        />
        {/* Decorative shapes and play/pause button */}
        {/* <div className="absolute inset-0 bg-gradient-to-l from-transparent to-white opacity-40"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div
            className="bg-[#FFD700] rounded-full p-4 cursor-pointer shadow-lg"
            onClick={toggleVideoPlayback}
          >
            {isPlaying ? (
              <Pause className="h-10 w-10 text-white" />
            ) : (
              <Play className="h-10 w-10 text-white" />
            )}
          </div> */}
        {/* </div> */}
        {/* Background decorative shapes */}
        {/* <div className="absolute inset-0 z-0">
          <div className="absolute w-[20vw] h-[40vh] bg-green-500 opacity-20 transform -rotate-45 left-[5vw] top-[10vh] rounded-full"></div>
          <div className="absolute w-[15vw] h-[30vh] bg-green-500 opacity-15 transform rotate-30 right-[5vw] bottom-[15vh] rounded-full"></div>
          <div className="absolute w-[25vw] h-[50vh] bg-green-500 opacity-10 transform rotate-15 left-[15vw] bottom-[20vh] rounded-full"></div>
        </div> */}
      </div>
    </>
  )
}

export default Video_Card
