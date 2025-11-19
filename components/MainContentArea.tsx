'use client'

import React from 'react'
import { TbChecklist } from 'react-icons/tb'
import { FaArrowUp } from 'react-icons/fa6'
import { FaLinkedin } from 'react-icons/fa'
import { SiGooglemaps, SiGooglesearchconsole } from 'react-icons/si'

// Section 3.2: Informational Cards Components
interface LatestFromBitscaleCardProps {
  heading: string
  description: string
  postedDate: string
  activeDotIndex: number
  totalDots: number
  thumbnailUrl?: string
  activeColor?: string
}

// Helper function to convert hex to rgba with opacity
const hexToRgba = (hex: string, opacity: number): string => {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${opacity})`
}

const LatestFromBitscaleCard: React.FC<LatestFromBitscaleCardProps> = ({
  heading,
  description,
  postedDate,
  activeDotIndex,
  totalDots,
  thumbnailUrl,
  activeColor
}) => {
  // Create light version of active color for background (10% opacity)
  const lightBgColor = activeColor ? hexToRgba(activeColor, 0.1) : '#ffffff'
  
  return (
    <div 
      className="border border-gray-200 rounded-lg p-4 transition-colors duration-500"
      style={{ backgroundColor: lightBgColor }}
    >
    <div className="flex items-center justify-between mb-2">
      <h3 
        className="text-sm font-semibold transition-colors duration-500"
        style={{ color: activeColor || '#111827' }}
      >
        Latest from Bitscale
      </h3>
      {/* Carousel Dots */}
      <div className="flex items-center gap-1">
        {Array.from({ length: totalDots }).map((_, index) => {
          const isFirstOfPair = index === activeDotIndex
          const isSecondOfPair = index === (activeDotIndex + 1) % totalDots
          
          // Different colors for each connected pair - direct mapping
          const pairColors = [
            '#5C8BAF', // Blue - index 0
            '#EC4899', // Pink - index 1
            '#7FA88B', // Green - index 2
            '#8B7FA8', // Purple - index 3
            '#A67C7C', // Rose - index 4
          ]
          // Direct mapping: each index gets its corresponding color (with safety check)
          const pillColor = pairColors[activeDotIndex] || pairColors[0]
          
          // Show pill connecting the two active dots (spans width of 2 dots + gap)
          if (isFirstOfPair && totalDots > 1) {
            return (
              <div key={`pill-${activeDotIndex}-${index}`} className="flex items-center gap-1">
                <div 
                  className="h-1.5 w-6 rounded-full transition-all duration-700 ease-in-out animate-expand-line" 
                  style={{ backgroundColor: pillColor }}
                ></div>
              </div>
            )
          }
          
          // Skip second dot of the pair (it's part of the pill)
          if (isSecondOfPair) {
            return null
          }
          
          // Show inactive dots
          return (
            <div
              key={index}
              className="h-1.5 w-1.5 rounded-full bg-[#A7C2D9] transition-all duration-300"
            ></div>
          )
        })}
      </div>
    </div>
    
    {/* Content: Video Left, Text Right */}
    <div className="flex items-start gap-3">
      {/* Left Side - Video Thumbnail */}
      <div className="relative rounded-md overflow-hidden bg-gray-100 w-32 h-24 flex-shrink-0">
        {thumbnailUrl ? (
          <img src={thumbnailUrl} alt={heading} className="w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
            <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-black">
                <path d="M7.5 4.5L7.5 19.5L19.5 12L7.5 4.5Z" fill="currentColor" stroke="currentColor" strokeWidth="0.5" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        )}
        {/* Play button overlay */}
        {thumbnailUrl && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <button 
              onClick={() => alert('Functionality not added yet')}
              className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-black">
                <path d="M7.5 4.5L7.5 19.5L19.5 12L7.5 4.5Z" fill="currentColor" stroke="currentColor" strokeWidth="0.5" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        )}
      </div>
      
      {/* Right Side - Text Content */}
      <div className="flex-1">
        <h4 className="text-sm font-semibold text-gray-900 mb-1">{heading}</h4>
        <p className="text-xs text-gray-600 mb-1 line-clamp-3">
          {description}
        </p>
        <p className="text-xs text-gray-500">{postedDate}</p>
      </div>
    </div>
  </div>
  )
}



const ProductDemoCard = () => (
  <div className="bg-blue-300/10 border border-gray-200 rounded-lg p-4">
    <div className="flex items-center gap-2 mb-1.5">
      <div className=" bg-black/80 rounded-full p-1">
        <TbChecklist className="text-gray-100" size={22} />
      </div>
      <div className="flex flex-col">
      <h3 className="text-sm font-semibold text-gray-900">Complete product demo</h3>
      <p className="text-xs text-gray-600 mb-2">92% of users nailed BitScale after this walkthrough</p>
      </div>
      
    </div>
    
    
    
    {/* Progress Bar */}
    <div className="mb-2">
      <div className="flex items-center justify-between">
        <div className="h-1 bg-gray-300 rounded-full flex-1 mr-2">
          <div className="h-1 bg-green-800 rounded-full" style={{ width: '75%' }}></div>
        </div>
        <span className="text-xs font-medium text-gray-700">75%</span>
      </div>
    </div>
    
    {/* Checklist - Two Column Layout */}
    <div className="grid grid-cols-2 gap-x-4 gap-y-4">
      {/* First Column */}
      <div className="flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="7" fill="#357FA9" />
          <path d="M5 8L7 10L11 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-xs text-gray-700">Create your data list</span>
      </div>
      <div className="flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="7" fill="#357FA9" />
          <path d="M5 8L7 10L11 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-xs text-gray-700">Learn about BitAgent</span>
      </div>
      
      {/* Second Column */}
      <div className="flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="7" fill="#357FA9" />
          <path d="M5 8L7 10L11 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-xs text-gray-700">Connect an integration</span>
      </div>
      <div className="flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gray-400">
          <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
        <span className="text-xs text-gray-700">Customise waterfall providers</span>
      </div>
    </div>
  </div>
)

const InformationalCards = () => {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [touchStart, setTouchStart] = React.useState<number | null>(null)
  const [touchEnd, setTouchEnd] = React.useState<number | null>(null)

  const cardsData = [
    {
      heading: "How to Integrate 2 Way HubSpot",
      description: "Prerequisites for this Integration is that you should have a HubSpot account and Copy the API key. We simple aad our API key through the integrations pa...",
      postedDate: "Posted today",
      thumbnailUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop"
    },
    {
      heading: "Getting Started with BitScale Dashboard",
      description: "Learn how to navigate and use the BitScale dashboard effectively. This guide covers all the essential features and tools you need to get started with your data management...",
      postedDate: "Posted 2 days ago",
      thumbnailUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop"
    },
    {
      heading: "Advanced Data Integration Techniques",
      description: "Discover advanced techniques for integrating multiple data sources. This tutorial will help you connect various APIs and streamline your workflow for better productivity...",
      postedDate: "Posted 3 days ago",
      thumbnailUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop"
    },
    {
      heading: "Best Practices for Data Management",
      description: "Explore the best practices for managing and organizing your data efficiently. Learn how to maintain data quality and ensure your information is always up-to-date and accurate...",
      postedDate: "Posted 5 days ago",
      thumbnailUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=300&fit=crop"
    },
    {
      heading: "Understanding API Connections",
      description: "Master the art of connecting different APIs to your BitScale workspace. This comprehensive guide covers authentication, error handling, and best practices for seamless integration...",
      postedDate: "Posted 1 week ago",
      thumbnailUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop"
    }
  ]

  const totalCards = cardsData.length
  const minSwipeDistance = 50

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe) {
      // Swipe left - move to next card (circular)
      setCurrentIndex((prev) => (prev + 1) % totalCards)
    }
    if (isRightSwipe) {
      // Swipe right - move to previous card (circular)
      setCurrentIndex((prev) => (prev - 1 + totalCards) % totalCards)
    }
  }

  // Auto-advance carousel every 4 seconds
  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalCards)
    }, 4000)

    return () => clearInterval(interval)
  }, [totalCards])

  const currentCard = cardsData[currentIndex]
  
  // Calculate active color for the current pair - ensure unique color per index
  const pairColors = [
    '#5C8BAF', // Blue - index 0
    '#EC4899', // Pink - index 1
    '#7FA88B', // Green - index 2
    '#8B7FA8', // Purple - index 3
    '#A67C7C', // Rose - index 4
  ]
  // Direct mapping: each index gets its corresponding color (with safety check)
  const activeColor = pairColors[currentIndex] || pairColors[0]

  return (
    <div className="px-6 mb-6">
      <div
        className="grid grid-cols-1 md:grid-cols-2 gap-3"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Single carousel card on the left */}
        <div key={currentIndex}>
          <LatestFromBitscaleCard
            heading={currentCard.heading}
            description={currentCard.description}
            postedDate={currentCard.postedDate}
            activeDotIndex={currentIndex}
            totalDots={totalCards}
            thumbnailUrl={currentCard.thumbnailUrl}
            activeColor={activeColor}
          />
        </div>
        {/* ProductDemoCard on the right */}
        <ProductDemoCard />
      </div>
    </div>
  )
}

// Section 3.3: Grids/Workbooks Components
interface GridsTabsAndSearchProps {
  searchQuery: string
  onSearchChange: (query: string) => void
}

const GridsTabsAndSearch: React.FC<GridsTabsAndSearchProps> = ({ searchQuery, onSearchChange }) => (
  <div className="flex items-center justify-between px-6">
    {/* Left Side - Tabs */}
    <div className="flex items-center gap-16 border-b border-gray-200 pr-12">
      <button 
        onClick={() => alert('Functionality not added yet')}
        className="px-6 py-2 text-sm font-medium text-primary-blue border-b border-primary-blue"
      >
        My Grids
      </button>
      <button 
        onClick={() => alert('Functionality not added yet')}
        className=" py-2 text-sm font-medium text-gray-500 hover:text-gray-700"
      >
        Starred
      </button>
    </div>
    
    {/* Right Side - Search Bar and Filter Menu */}
    <div className="flex items-center gap-4">
      {/* Search Bar */}
      <div className="relative ">
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-gray-400">
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
            <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search grids and workbooks..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-96 pl-10 pr-3 py-2 bg-gray-200/60 rounded-lg text-sm text-gray-800 placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
        />
      </div>
      
      {/* Filter/Menu Button */}
      <button 
        onClick={() => alert('Functionality not added yet')}
        className="p-2.5 bg-gray-200/60 rounded-full hover:bg-gray-300 transition-colors"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-gray-900">
          {/* Dots on the left */}
          <circle cx="2.5" cy="6" r="2" fill="currentColor" />
          <circle cx="2.5" cy="12" r="2" fill="currentColor" />
          <circle cx="2.5" cy="18" r="2" fill="currentColor" />
          {/* Lines to the right of dots - increased gap */}
          <line x1="9" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="9" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="9" y1="18" x2="21" y2="18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  </div>
)

interface GridRowProps {
  name: string
  editedBy: string
  lastEdited: string
  icon: React.ReactNode
  isStarred?: boolean
  isExpanded?: boolean
  avatarUrl?: string
}

const GridRow: React.FC<GridRowProps> = ({ name, editedBy, lastEdited, icon, isStarred = false, isExpanded = false, avatarUrl }) => (
  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
    <td className="px-6 py-2">
      <div className="flex items-center gap-3">
        <div 
          onClick={() => alert('Functionality not added yet')}
          className="w-4 flex-shrink-0 cursor-pointer"
        >
          {isExpanded && (
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-gray-400">
              <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
        <button 
          onClick={() => alert('Functionality not added yet')}
          className="text-gray-400 hover:text-accent-yellow transition-colors flex-shrink-0 w-4 flex items-center justify-center"
        >
          {isStarred ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-accent-yellow">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          )}
        </button>
        <div className="flex-shrink-0 w-5 flex items-center justify-center">{icon}</div>
        <span className="text-xs text-gray-900">{name}</span>
      </div>
    </td>
    <td className="px-6 py-2">
      <div className="flex items-center gap-2">
        {avatarUrl ? (
          <img src={avatarUrl} alt={editedBy} className="w-5 h-5 rounded-full object-cover" />
        ) : (
          <div className="w-5 h-5 rounded-full bg-gray-300"></div>
        )}
        <span className="text-xs text-gray-700">{editedBy}</span>
      </div>
    </td>
    <td className="px-6 py-2">
      <span className="text-xs text-gray-700">{lastEdited}</span>
    </td>
    <td className="px-6 py-2">
      <button 
        onClick={() => alert('Functionality not added yet')}
        className="text-gray-400 hover:text-gray-600"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="5" r="1" />
          <circle cx="12" cy="12" r="1" />
          <circle cx="12" cy="19" r="1" />
        </svg>
      </button>
    </td>
  </tr>
)

interface GridsTableProps {
  searchQuery: string
}

const GridsTable: React.FC<GridsTableProps> = ({ searchQuery }) => {
  const WorkbookIcon = () => (
    <div className="flex items-center -space-x-8  space-y-0 relative">
      <div className ="rounded-full p-0.5 relative z-10 bg-white flex items-center justify-center">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-purple-600">
          <circle cx="12" cy="8" r="3" fill="currentColor" />
          <path d="M6 21C6 17.134 9.13401 14 13 14C16.866 14 20 17.134 20 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      <div className="rounded-full p-0.5 relative z-0 bg-white flex items-center justify-center w-5 h-5">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-teal-500">
          <rect x="4" y="4" width="16" height="16" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <line x1="4" y1="8" x2="20" y2="8" stroke="currentColor" strokeWidth="1.5" />
          <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="1.5" />
          <line x1="4" y1="16" x2="20" y2="16" stroke="currentColor" strokeWidth="1.5" />
          <line x1="8" y1="4" x2="8" y2="20" stroke="currentColor" strokeWidth="1.5" />
          <line x1="12" y1="4" x2="12" y2="20" stroke="currentColor" strokeWidth="1.5" />
          <line x1="16" y1="4" x2="16" y2="20" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  )

  const LinkedInIcon = () => (
    <div className="rounded-full bg-white p-0.5 flex items-center justify-center">
      <FaLinkedin className="text-blue-600" size={14} />
    </div>
  )

  const TargetIcon = () => (
    <div className="rounded-full bg-white p-0.5 flex items-center justify-center">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-blue-600">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
    </div>
  )

  const BuildingIcon = () => (
    <div className="rounded-full bg-white p-0.5 flex items-center justify-center">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-teal-500">
        <path d="M2 14H14V6H2V14ZM4 8H6V10H4V8ZM4 11H6V13H4V11ZM8 8H10V10H8V8ZM8 11H10V13H8V11ZM12 8H14V10H12V8ZM12 11H14V13H12V11ZM2 4H14V2H2V4Z" fill="currentColor" />
      </svg>
    </div>
  )

  const DocumentIcon = () => (
    <div className="rounded-full bg-white p-0.5 flex items-center justify-center">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-amber-600">
        <path d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M8 13H16M8 17H16M8 9H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  )

  const PeopleIcon = () => (
    <div className="rounded-full bg-white p-0.5 flex items-center justify-center">
      <div className="flex items-center -space-x-2.5 relative">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-purple-600 relative z-10">
          <circle cx="12" cy="8" r="3" fill="currentColor" />
          <path d="M6 21C6 17.134 9.13401 14 13 14C16.866 14 20 17.134 20 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-purple-600 relative z-0">
          <circle cx="12" cy="8" r="3" fill="currentColor" />
          <path d="M6 21C6 17.134 9.13401 14 13 14C16.866 14 20 17.134 20 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  )

  const MapsIcon = () => (
    <div className="rounded-full bg-white p-0.5 flex items-center justify-center">
      <SiGooglemaps size={14} />
    </div>
  )

  const SearchIcon = () => (
    <div className="rounded-full bg-white p-0.5 flex items-center justify-center">
      <SiGooglesearchconsole size={14} />
    </div>
  )

  const LightningIcon = () => (
    <div className="rounded-full bg-white p-0.5 flex items-center justify-center">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-red-600">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" />
      </svg>
    </div>
  )

  const HubSpotIcon = () => (
    <div className="rounded-full bg-white p-0.5 flex items-center justify-center">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-orange-600">
        <path d="M17.1 12.9C17.1 10.7 15.2 8.8 13 8.8C10.8 8.8 8.9 10.7 8.9 12.9C8.9 15.1 10.8 17 13 17C15.2 17 17.1 15.1 17.1 12.9ZM13 15.2C11.8 15.2 10.8 14.2 10.8 13C10.8 11.8 11.8 10.8 13 10.8C14.2 10.8 15.2 11.8 15.2 13C15.2 14.2 14.2 15.2 13 15.2Z" />
        <path d="M12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2ZM12 20.3C7.6 20.3 4 16.7 4 12.3C4 7.9 7.6 4.3 12 4.3C16.4 4.3 20 7.9 20 12.3C20 16.7 16.4 20.3 12 20.3Z" />
      </svg>
    </div>
  )

  const allGrids = [
    { name: "Workbook - Testing design Ideas for grid and workbook", editedBy: "Sam Taylor", lastEdited: "06 Aug, 2025", icon: <WorkbookIcon />, isExpanded: true, avatarUrl: "https://i.pravatar.cc/150?img=1" },
    { name: "LinkedIn", editedBy: "Chris Parker", lastEdited: "06 Aug, 2025", icon: <LinkedInIcon />, avatarUrl: "https://i.pravatar.cc/150?img=5" },
    { name: "Sales nav", editedBy: "Jone Doe", lastEdited: "06 Aug, 2025", icon: <TargetIcon />, avatarUrl: "https://i.pravatar.cc/150?img=12" },
    { name: "find company", editedBy: "Alex Morgan", lastEdited: "06 Aug, 2025", icon: <BuildingIcon />, isStarred: true, avatarUrl: "https://i.pravatar.cc/150?img=9" },
    { name: "import csv", editedBy: "Drew Wilson", lastEdited: "06 Aug, 2025", icon: <DocumentIcon />, isStarred: true, avatarUrl: "https://i.pravatar.cc/150?img=13" },
    { name: "Find people", editedBy: "Jone Doe", lastEdited: "06 Aug, 2025", icon: <PeopleIcon />, avatarUrl: "https://i.pravatar.cc/150?img=12" },
    { name: "Google maps", editedBy: "Jone Doe", lastEdited: "06 Aug, 2025", icon: <MapsIcon />, avatarUrl: "https://i.pravatar.cc/150?img=12" },
    { name: "google search results", editedBy: "Jone Doe", lastEdited: "06 Aug, 2025", icon: <SearchIcon />, avatarUrl: "https://i.pravatar.cc/150?img=12" },
    { name: "factors", editedBy: "Jone Doe", lastEdited: "06 Aug, 2025", icon: <LightningIcon />, avatarUrl: "https://i.pravatar.cc/150?img=12" },
    { name: "Hubspot List - 10 (05 Aug 25)", editedBy: "Jone Doe", lastEdited: "06 Aug, 2025", icon: <HubSpotIcon />, isStarred: true, avatarUrl: "https://i.pravatar.cc/150?img=12" },
  ]

  // Filter grids based on search query
  const grids = React.useMemo(() => {
    if (!searchQuery.trim()) {
      return allGrids
    }
    
    const query = searchQuery.toLowerCase().trim()
    return allGrids.filter((grid) => {
      return (
        grid.name.toLowerCase().includes(query) ||
        grid.editedBy.toLowerCase().includes(query) ||
        grid.lastEdited.toLowerCase().includes(query)
      )
    })
  }, [searchQuery])

  return (
    <div className="px-6 py-2 h-full overflow-y-auto">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="px-6 py-2 text-left text-[11px] font-semibold text-gray-700 uppercase tracking-wider">
                <div className="flex items-center gap-3">
                  <div className="w-4 flex-shrink-0"></div>
                  <div className="w-4 flex-shrink-0"></div>
                  <div className="w-5 flex-shrink-0"></div>
                  <div className="flex items-center gap-2">
                    Name
                    <FaArrowUp className="text-gray-400" size={10} />
                  </div>
                </div>
              </th>
              <th className="px-6 py-2 text-left  text-[11px] font-semibold text-gray-700 uppercase tracking-wider">Edited by</th>
              <th className="px-6 py-2 text-left  text-[11px] font-semibold text-gray-700 uppercase tracking-wider">Last edited</th>
              <th className="px-6 py-2 text-left  text-[11px] font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {grids.map((grid, index) => (
              <GridRow
                key={index}
                name={grid.name}
                editedBy={grid.editedBy}
                lastEdited={grid.lastEdited}
                icon={grid.icon}
                isStarred={grid.isStarred}
                isExpanded={grid.isExpanded}
                avatarUrl={grid.avatarUrl}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const GridsWorkbooksSection = () => {
  const [searchQuery, setSearchQuery] = React.useState('')

  return (
    <div className="bg-white flex-1 flex flex-col overflow-hidden">
      <GridsTabsAndSearch searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <div className="flex-1 overflow-hidden mt-4 bg-gray-50">
        <GridsTable searchQuery={searchQuery} />
      </div>
    </div>
  )
}

// Main Component
const MainContentArea: React.FC = () => {
  return (
    <div className="flex-1  flex flex-col overflow-hidden">
      {/* Section 3.2: Informational Cards */}
      <InformationalCards />
      
      {/* Section 3.3: Grids/Workbooks Section */}
      <div className="flex-1   flex flex-col overflow-hidden">
        <GridsWorkbooksSection />
      </div>
    </div>
  )
}

export default MainContentArea

