'use client'
import { Button } from '@/components/ui/button'
import { HeroVideoDialog } from '@/components/ui/hero-video-dialog'
import { Textarea } from '@/components/ui/textarea'
import { useUser } from '@clerk/nextjs'
import { ArrowDown, Globe2, Landmark, Plane, Send } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React from 'react'

const suggestions = [
  {
    title: 'Create New Trip',
    icon: <Globe2 className='w-4 h-4 text-blue-500' />,
  },
  {
    title: 'Inspire me where to go',
    icon: <Plane className='w-4 h-4 text-green-500' />,
  },
  {
    title: 'Discover Hidden Gems',
    icon: <Landmark className='w-4 h-4 text-pink-500' />,
  },
  {
    title: 'Adventure Destination',
    icon: <Globe2 className='w-4 h-4 text-yellow-500' />,
  },
]

function Hero() {
    const {user} = useUser();
    const router = useRouter();
    const onSend = ()=>{
        if(!user){
            router.push('/sign-in');
            return;
        }
        // Navigate to Create Trip 

    }
  return (
    <div className='flex flex-col items-center justify-center mt-12 px-4 md:px-8'>

      {/* Heading */}
      <div className='text-center max-w-5xl'>
        <h1 className='text-4xl md:text-6xl font-extrabold leading-tight text-gray-900'>
          Hey, I&apos;m your personal{" "}
          <span className='text-orange-500'>trip planner</span>
        </h1>

        <p className='mt-4 text-sm md:text-base text-gray-500'>
          Tell me what you want, and I&apos;ll handle the rest:
          flights, hotels, itineraries — all in seconds.
        </p>
      </div>

      {/* Search Box */}
      <div className='w-full max-w-3xl mt-8 bg-white rounded-3xl border border-gray-200 p-5 shadow-sm hover:shadow-xl transition-all duration-300'>

        <div className='relative'>
          <Textarea
            placeholder='Create a trip for Paris from New York.'
            className='min-h-[110px] border-none resize-none shadow-none focus-visible:ring-0 placeholder:text-gray-400'
          />

          <Button onClick={()=>onSend()}
            size='icon'
            className='absolute right-4 bottom-3 rounded-full bg-orange-500 hover:bg-orange-600 hover:scale-110 hover:rotate-12 transition-all duration-300'
          >
            <Send className='w-4 h-4 text-white' />
          </Button>
        </div>

        {/* Suggestions */}
        <div className='mt-4 flex flex-wrap gap-3 border-t pt-4'>

          {suggestions.map((item,index)=>(

            <div
              key={index}
              className='flex items-center gap-2 px-3 py-2 rounded-full text-xs md:text-sm bg-gray-50 cursor-pointer border border-transparent hover:border-orange-200 hover:bg-orange-50 hover:-translate-y-1 transition-all duration-300'
            >
              {item.icon}

              <span className='text-gray-600 hover:text-orange-500'>
                {item.title}
              </span>
            </div>

          ))}

        </div>
      </div>

      {/* helper text */}
      <div className='mt-6 flex items-center gap-2 text-sm text-gray-500 hover:text-orange-500 cursor-pointer transition'>
        <span>Not sure where to start?</span>

        <span className='font-semibold'>
          See how it works
        </span>

        <ArrowDown className='w-4 h-4 animate-bounce'/>
      </div>

      {/* Video */}
      <div className='mt-8 w-full max-w-3xl overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-500'>
        <HeroVideoDialog
          className='block'
          animationStyle='from-center'
          videoSrc='https://www.example.com/dummy-video'
          thumbnailSrc='https://mma.prnewswire.com/media/2401528/1_MindtripProduct.jpg?p=facebook'
          thumbnailAlt='Video Thumbnail'
        />
      </div>

    </div>
  )
}

export default Hero