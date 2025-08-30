import React from 'react'
import PrismaticBurst from './PrismaticBurst'
import { SiLegacygames } from "react-icons/si";


const Home = () => {
  return (
    <div className=' bg-neutral-950 h-screen relative w-full flex justify-center items-center'>



         

<div style={{ width: '100%', height: '100vh', position: 'relative' }}>
  <PrismaticBurst
    animationType="rotate3d"
    intensity={2}
    speed={0.5}
    distort={1.0}
    paused={false}
    offset={{ x: 0, y: 0 }}
    hoverDampness={0.25}
    rayCount={24}
    mixBlendMode="lighten"
    colors={['#ff007a', '#4d3dff', '#ffffff']}
  />

       
</div>


         <div className=' absolute'>
            <a className=' text-white text-[3vh] border-2 border-green-700 rounded-3xl p-3 hover:bg-blue-800 font-semibold font-sans bg-neutral-900' href='#'> Memory Game</a>
         </div>

         <div className=' absolute text-white mb-[80vh] text-[3vh] flex gap-[30vw] ml-[20vh] font-semibold font-sans'>
 
            
  
        <a href='#' className=' motion-safe:animate-pulse opacity-75'> <SiLegacygames className=' text-blue-700 text-[6vh] hover:text-green-600' /> </a>

            <div className=' text-[2vh] flex gap-[5vw]'>

            <a className='  border-b-2 border-green-700 rounded-3xl p-3 hover:bg-blue-800' href='#'>About Game</a>
            <a className='  border-b-2 border-green-700 rounded-3xl p-3 hover:bg-blue-800' href='#'>About Developer</a>

            </div>

            
            
         </div>

         <div className=' absolute text-neutral-400 mt-[60vh] ml-[50vw] text-[2vh] flex flex-col gap-[2vh]  '>
            <h1 className=' border-b-2 border-blue-800 rounded-3xl p-3'>Developed by: Ashwin Sharma</h1>
            <h1 className='  border-b-2 border-blue-800 rounded-3xl p-3'>For LSOYS Games & Apps</h1>
         </div>

     

    </div>
  )
}

export default Home