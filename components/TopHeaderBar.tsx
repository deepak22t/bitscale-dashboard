'use client'

import React from 'react'
import { BiSolidSchool } from 'react-icons/bi'
import { FiUser } from 'react-icons/fi'
import FindPeopleModal from './FindPeopleModal'
import { PiCoinsDuotone } from "react-icons/pi"
import { 
  getProgressData, 
  getButtonConfig, 
  getUserName, 
  getWelcomeMessage,
  getMessage,
  config 
} from '@/config/config'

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

const BoosterPlanButton = () => {
  const boosterPlanConfig = config.progress.boosterPlanButton
  const colorClass = boosterPlanConfig.color === 'green-800' ? 'bg-green-800 hover:bg-green-600' : 'bg-green-800 hover:bg-green-600'
  const handleClick = () => {
    const message = getMessage('functionalityNotAdded')
    if (typeof window !== 'undefined') {
      window.alert(message)
    }
  }
  return (
    <button 
      onClick={handleClick}
      className={`px-3 py-1 ${colorClass} text-white text-xs font-medium rounded-xl transition-colors`}
    >
      {boosterPlanConfig.label}
    </button>
  )
}

interface UserProfileProps {
  imageUrl?: string
  alt?: string
}

const UserProfile: React.FC<UserProfileProps> = ({ imageUrl, alt = "User profile" }) => {
  const defaultImageUrl = config.user.avatarUrl
  const finalImageUrl = imageUrl || defaultImageUrl
  
  return (
    <div className="flex items-center">
      <div 
        onClick={() => {
          const message = getMessage('functionalityNotAdded')
          if (typeof window !== 'undefined') {
            window.alert(message)
          }
        }}
        className="w-8 h-8 rounded-full overflow-hidden border-2 border-gray-200 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
      >
        <img src={finalImageUrl} alt={alt} className="w-full h-full object-cover" />
      </div>
    </div>
  )
}

// Welcome Section Components
const FindCompaniesButton = () => {
  const buttonConfig = getButtonConfig('findCompanies')
  const iconColorClass = buttonConfig.color === 'green-800' ? 'text-green-800' : 'text-green-800'
  return (
    <button 
      onClick={() => {
        const message = getMessage('functionalityNotAdded')
        if (typeof window !== 'undefined') {
          window.alert(message)
        }
      }}
      className="flex items-center gap-2 px-2 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
    >
      <BiSolidSchool className={iconColorClass} size={16} />
      <span>{buttonConfig.label}</span>
    </button>
  )
}

interface FindPeopleButtonProps {
  onClick: () => void
}

const FindPeopleButton: React.FC<FindPeopleButtonProps> = ({ onClick }) => {
  const buttonConfig = getButtonConfig('findPeople')
  const iconColorClass = buttonConfig.color === 'purple-800' ? 'text-purple-800' : 'text-purple-800'
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-2 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
    >
      <FiUser className={iconColorClass} size={16} />
      <span>{buttonConfig.label}</span>
    </button>
  )
}

const NewGridButton = () => {
  const buttonConfig = getButtonConfig('newGrid')
  return (
    <button 
      onClick={() => {
        const message = getMessage('functionalityNotAdded')
        if (typeof window !== 'undefined') {
          window.alert(message)
        }
      }}
      className="flex items-center gap-2 px-2 py-1.5 text-sm font-semibold text-white bg-black/90 rounded-md hover:bg-black/60 transition-colors"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-white">
        <path d="M8 2V14M2 8H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span>{buttonConfig.label}</span>
    </button>
  )
}

interface WelcomeSectionProps {
  onFindPeopleClick: () => void
}

const WelcomeSection: React.FC<WelcomeSectionProps> = ({ onFindPeopleClick }) => (
  <div className="flex items-center justify-between px-6 py-4 border-gray-200">
    {/* Left Side - Welcome Message */}
    <div className="flex flex-col">
      <h1 className="text-xl font-semibold text-black mb-0.5">{getWelcomeMessage()}</h1>
      <p className="text-sm text-gray-500">{config.user.subtitle}</p>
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
            <ProgressIndicator current={config.progress.current} total={config.progress.total} />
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

