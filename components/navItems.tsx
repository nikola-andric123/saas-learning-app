'use client'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import { href } from 'react-router-dom'

const navItems = [
    {label: 'Home', href: '/'},
    {label: 'Companions', href: '/companions'},
    {label: 'My Journey', href: '/my-journey'}
]
const NavItems = () => {
    const pathname = usePathname();
  return (
    <nav className='flex items-center gap-4'>
        {navItems.map((item) => (
            <Link className={cn(pathname === item.href && 'text-primary font-semibold')} key={item.label} href={item.href}>{item.label}</Link>
        ))}
    </nav>
  )
}

export default NavItems