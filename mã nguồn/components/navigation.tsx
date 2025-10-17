"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
              <span className="text-accent-foreground font-serif text-lg font-bold">A</span>
            </div>
            <span className="hidden sm:inline font-serif text-xl font-light tracking-widest text-foreground">
              ABC HOTEL
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-accent transition-colors text-sm tracking-wide">
              Trang Chủ
            </Link>
            <Link href="/rooms" className="text-foreground hover:text-accent transition-colors text-sm tracking-wide">
              Phòng
            </Link>
            <Link
              href="/services"
              className="text-foreground hover:text-accent transition-colors text-sm tracking-wide"
            >
              Dịch Vụ
            </Link>
            <Link href="/contact" className="text-foreground hover:text-accent transition-colors text-sm tracking-wide">
              Liên Hệ
            </Link>
            <Link
              href="/booking"
              className="px-6 py-2 bg-accent text-accent-foreground rounded-sm hover:bg-accent/90 transition-colors text-sm tracking-wide font-medium"
            >
              Đặt Phòng
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-4">
            <Link href="/" className="block text-foreground hover:text-accent transition-colors text-sm tracking-wide">
              Trang Chủ
            </Link>
            <Link
              href="/rooms"
              className="block text-foreground hover:text-accent transition-colors text-sm tracking-wide"
            >
              Phòng
            </Link>
            <Link
              href="/services"
              className="block text-foreground hover:text-accent transition-colors text-sm tracking-wide"
            >
              Dịch Vụ
            </Link>
            <Link
              href="/contact"
              className="block text-foreground hover:text-accent transition-colors text-sm tracking-wide"
            >
              Liên Hệ
            </Link>
            <Link
              href="/booking"
              className="block px-6 py-2 bg-accent text-accent-foreground rounded-sm hover:bg-accent/90 transition-colors text-sm tracking-wide font-medium text-center"
            >
              Đặt Phòng
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
