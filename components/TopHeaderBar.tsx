'use client'

import React from 'react'
import { BiSolidSchool } from 'react-icons/bi'
import { FiUser } from 'react-icons/fi'
import FindPeopleModal from './FindPeopleModal'
import { PiCoinsDuotone } from "react-icons/pi";
// Internal Components for Top Header Bar
interface ProgressIndicatorProps {
  current: number
  total: number
}

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({ current, total }) => {
  const formatNumber = (num: number): string => num.toLocaleString()
  return (
    <div className="flex items-center gap-2 px-3 py-1 bg-green-800/10 rounded-full border border-green-200">
     <PiCoinsDuotone className="text-green-800" size={16} />
      <span className="text-xs font-medium text-gray-700">
        
        {formatNumber(current)}/{formatNumber(total)}
        
      </span>
      <BoosterPlanButton />
    </div>
  )
}

const BoosterPlanButton = () => (
  <button 
    onClick={() => alert('Functionality not added yet')}
    className="px-3 py-1 bg-green-800 text-white text-xs font-medium rounded-xl hover:bg-green-600 transition-colors"
  >
    Booster Plan
  </button>
)

interface UserProfileProps {
  imageUrl?: string
  alt?: string
}

const UserProfile: React.FC<UserProfileProps> = ({ imageUrl, alt = "User profile" }) => {
  const defaultImageUrl = "https://i.pravatar.cc/150?img=3"
  const finalImageUrl = imageUrl || defaultImageUrl
  
  return (
    <div className="flex items-center">
      <div 
        onClick={() => alert('Functionality not added yet')}
        className="w-8 h-8 rounded-full overflow-hidden border-2 border-gray-200 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
      >
        <img src={finalImageUrl} alt={alt} className="w-full h-full object-cover" />
      </div>
    </div>
  )
}

// Welcome Section Components
const FindCompaniesButton = () => (
  <button 
    onClick={() => alert('Functionality not added yet')}
    className="flex items-center gap-2 px-2 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
  >
    <BiSolidSchool className="text-green-800" size={16} />
    <span>Find Companies</span>
  </button>
)

interface FindPeopleButtonProps {
  onClick: () => void
}

const FindPeopleButton: React.FC<FindPeopleButtonProps> = ({ onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center gap-2 px-2 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
  >
    <FiUser className="text-purple-800" size={16} />
    <span>Find People</span>
  </button>
)

const NewGridButton = () => (
  <button 
    onClick={() => alert('Functionality not added yet')}
    className="flex items-center gap-2 px-2 py-1.5 text-sm font-semibold text-white bg-black/90 rounded-md hover:bg-black/60 transition-colors"
  >
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-white">
      <path d="M8 2V14M2 8H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
    <span>New Grid</span>
  </button>
)

interface WelcomeSectionProps {
  onFindPeopleClick: () => void
}

const WelcomeSection: React.FC<WelcomeSectionProps> = ({ onFindPeopleClick }) => (
  <div className="flex items-center justify-between px-6 py-4 border-gray-200">
    {/* Left Side - Welcome Message */}
    <div className="flex flex-col">
      <h1 className="text-xl font-semibold text-black mb-0.5">Welcome back, Tim!</h1>
      <p className="text-sm text-gray-500">Here's your daily scoop on Bitscale!</p>
    </div>

    {/* Right Side - Action Buttons */}
    <div className="flex items-center gap-3">
      <FindCompaniesButton />
      <FindPeopleButton onClick={onFindPeopleClick} />
      <NewGridButton />
    </div>
  </div>
)

// Main Component
const TopHeaderBar: React.FC = () => {
  const [isFindPeopleModalOpen, setIsFindPeopleModalOpen] = React.useState(false)

  return (
    <>
      <div className="w-full bg-white">
        {/* Main Top Header Bar */}
        <div className="flex items-center justify-end px-6 py-3 border-b border-gray-200">
          {/* Right Section - Progress, Booster Plan, Profile */}
          <div className="flex items-center gap-3">
            <ProgressIndicator current={450000} total={5500000} />
            <UserProfile />
          </div>
        </div>

        {/* Welcome Section with Action Buttons */}
        <WelcomeSection onFindPeopleClick={() => setIsFindPeopleModalOpen(true)} />
      </div>

      {/* Find People Modal */}
      <FindPeopleModal
        isOpen={isFindPeopleModalOpen}
        onClose={() => setIsFindPeopleModalOpen(false)}
      />
    </>
  )
}

export default TopHeaderBar

