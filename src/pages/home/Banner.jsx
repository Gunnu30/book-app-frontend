import React from 'react'
import bannerImg from '../../assets/banner.png'
const Banner = () => {
  return (
    <div className='flex flex-col md:flex-row md:flex-row-reverse justify-between items-center gap-2'>
        <div className='md:w-1/2 w-full flex items-center md:justify-end'>
            <img className='' src={bannerImg} alt="banner logo" />
        </div>
        <div className='md:w-1/2 w-full ml-3'>
            <h1 className='font-semibold text-3xl'>New Releases This Week</h1>
            <p className='text-md text-secondary'>It's time to update your reading list with some of the latest and greatest releases in the literary world. From heart-pumping thrillers to captivating memoirs, this week's new releases offer something for everyone</p>
            <button className='bg-primary py-1 px-10 rounded-sm'>Subscribe</button>
        </div>
    </div>
  )
}
export default Banner