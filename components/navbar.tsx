"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingBag, Menu, X, Search } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { useCart } from "@/context/cart-context"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { items } = useCart()
  const router = useRouter()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    if (searchOpen) {
      const q = searchQuery.trim()
      if (q.length > 0) {
        router.push(`/products?search=${encodeURIComponent(q)}`)
      }
    }
  }, [searchQuery, searchOpen, router])

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm backdrop-blur-sm bg-white/90">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center transition-transform duration-300 hover:scale-[1.02]">
            <Image src="https://drive.google.com/uc?export=view&id=1c4dlaXxbXkTMstmRtTBEpdDhMGwLKK2S" alt="accesoires twins" width={150} height={60} className="h-10 w-auto translate-y-[2px]" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-16">
            <Link
              href="/"
              className={`text-gray-600 hover:text-black/90 transition-all duration-200 font-medium text-sm relative normal-case ${router.pathname === '/' ? 'text-black' : ''}`}
            >
              HOME
              <span className={`absolute bottom-0 left-0 w-full h-[1px] bg-black ${router.pathname === '/' ? 'block' : 'hidden'}`}></span>
            </Link>
            <Link
              href="/products"
              className={`text-gray-600 hover:text-black/90 transition-all duration-200 font-medium text-sm relative normal-case ${router.pathname === '/products' ? 'text-black' : ''}`}
            >
              ACCESSOIRES
              <span className={`absolute bottom-0 left-0 w-full h-[1px] bg-black ${router.pathname === '/products' ? 'block' : 'hidden'}`}></span>
            </Link>
            <Link
              href="/packs"
              className={`text-gray-600 hover:text-black/90 transition-all duration-200 font-medium text-sm relative normal-case ${router.pathname === '/packs' ? 'text-black' : ''}`}
            >
              PACKS
              <span className={`absolute bottom-0 left-0 w-full h-[1px] bg-black ${router.pathname === '/packs' ? 'block' : 'hidden'}`}></span>
            </Link>


          </div>

          {/* Cart & Search */}
          <div className="flex items-center space-x-4 relative">
            {/* Search Button */}
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-gray-50/50 transition-colors duration-300"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search className="h-5 w-5" />
             </Button>
            {searchOpen && (
              <div className="absolute right-14 md:right-16 top-1/2 -translate-y-1/2">
                <div className="search-group">
                  <svg className="search-icon" aria-hidden="true" viewBox="0 0 24 24">
                    <g>
                      <path d="M21.53 20.47l-3.66-3.66C19.195 15.24 20 13.214 20 11c0-4.97-4.03-9-9-9s-9 4.03-9 9 4.03 9 9 9c2.215 0 4.24-.804 5.808-2.13l3.66 3.66c.147.146.34.22.53.22s.385-.073.53-.22c.295-.293.295-.767.002-1.06zM3.5 11c0-4.135 3.365-7.5 7.5-7.5s7.5 3.365 7.5 7.5-3.365 7.5-7.5 7.5-7.5-3.365-7.5-7.5z"></path>
                    </g>
                  </svg>
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search"
                    className="search-input"
                    autoFocus
                  />
                </div>
              </div>
            )}

            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative hover:bg-gray-50/50 transition-colors duration-300">
                <ShoppingBag className="h-5 w-5 text-gray-800" />
                {itemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-black text-white shadow-sm">
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="icon" className="md:hidden hover:bg-gray-50/50 transition-colors duration-300" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5 text-gray-800" /> : <Menu className="h-5 w-5 text-gray-800" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-gray-100 animate-in fade-in duration-200">
            <div className="flex flex-col space-y-6">
              <Link href="/" className="text-gray-700 hover:text-black transition-colors font-light tracking-wider">
                Home
              </Link>
              <Link href="/products" className="text-gray-700 hover:text-black transition-colors font-light tracking-wider">
                Collection
              </Link>
              <Link href="/packs" className="text-gray-700 hover:text-black transition-colors font-light tracking-wider">
                Luxury Packs
              </Link>

            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
