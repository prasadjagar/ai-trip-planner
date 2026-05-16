import Image from 'next/image'
import path from 'path'
import React from 'react'
import Link from 'next/link'
import { SignInButton } from '@clerk/nextjs'

const menuOptions=[
    {
        name: 'Home',
        path: '/',
    },
    {
        name: 'Pricing',
        path: '/pricing'
    },
    {
        name: 'Contact Us',
        path: '/contact-us'
    }
]

function Header() {
  return (
    <div className='flex items-center justify-between px-8 py-5 shadow-sm'>
      
      {/* Logo */}
      <div className='flex items-center gap-2'>
        <Image src={'/logo.svg'} alt='logo' width={35} height={35} />
        <h2 className='text-2xl font-bold'>
          AI <span className='text-orange-500'>Trip Planner</span>
        </h2>
      </div>

      {/* Menu */}
      <div className='hidden md:flex items-center gap-10'>
        {menuOptions.map((menu) => (
          <Link key={menu.path} href={menu.path}>
            <h2 className='text-[17px] font-medium text-gray-700 hover:text-orange-500 cursor-pointer transition-all duration-200'>
              {menu.name}
            </h2>
          </Link>
        ))}
      </div>

      {/* Button */}
      <SignInButton mode='modal'>
      <button className='bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 shadow-md'>
        Get Started
      </button>
      </SignInButton>
    </div>

  )
}

export default Header