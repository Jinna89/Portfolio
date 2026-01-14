"use client"
import React, { use } from 'react'
import Link from 'next/link'
import { useParams, usePathname } from 'next/navigation'

const NavLink = ({ link }) => {
    const pathName = usePathname()
    console.log(pathName)
  return (
    <Link className={`rounded p-1 ${pathName === link.href ? 'bg-black text-white' : ''}`} href={link.href}>{link.name}</Link>
  )
}

export default NavLink