import React from 'react'
import Fb from "../assets/fb.png"
import Insta from "../assets/instagram.png"
import Yt from "../assets/youtube.png"

export default function Footer() {
  return (
    <div className='flex justify-center items-center bg-neutral-500 min-h-100 flex-wrap'>
        <a href="https://www.facebook.com/nika11keshelava"><img src={Fb} alt="" className='h-50'/></a>
       <a href="https://www.instagram.com/goal_oriented_academy__goa/?hl=en"><img src={Insta} alt="" className='h-50'/></a>
        <a href="https://www.youtube.com/@Goal_Oriented_Academy__GOA"><img src={Yt} alt="" className='h-50'/></a>
    </div>
  )
}
