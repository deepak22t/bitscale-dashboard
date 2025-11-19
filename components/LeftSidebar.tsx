'use client'

import React from 'react'
import { IoIosArrowUp } from 'react-icons/io'
import { IoSettingsOutline } from 'react-icons/io5'
import { MdOutlineDashboard } from 'react-icons/md'
import { LuBook, LuRocket } from 'react-icons/lu'
import { GiLinkedRings } from 'react-icons/gi'
import { PiBookOpenLight } from "react-icons/pi";
import { RiExpandUpDownLine } from "react-icons/ri";

// Internal Icon Components - Matching Original Design
const DashboardIcon = ({ className = "w-5 h-5", isActive = false }: { className?: string, isActive?: boolean }) => (
  <MdOutlineDashboard className={className} size={18} />
)

const PlaybooksIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <LuBook className={className} size={18} />
)

const IntegrationsIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <GiLinkedRings className={className} size={17} />
)

const DocumentationIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <PiBookOpenLight className={className} size={18} />
)

const SettingsIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <IoSettingsOutline className={className} size={17} />
)

// Internal Components
const SidebarLogo = () => (
  <div className="flex items-center border-b border-gray-200 pb-3">
    <div className="px-4 pt-2">
      <img src="/bitscale-logo.png" alt="Bitscale" className="h-9 w-auto" />
    </div>
  </div>
)

interface UserAvatarProps {
  imageUrl?: string
  alt?: string
}

const UserAvatar: React.FC<UserAvatarProps> = ({ imageUrl, alt = "User avatar" }) => {
  const defaultImageUrl = "https://i.pravatar.cc/150?img=1"
  const finalImageUrl = imageUrl || defaultImageUrl
  
  return (
    <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200 bg-gray-100 flex items-center justify-center">
      <img src={finalImageUrl} alt={alt} className="w-full h-full object-cover" />
    </div>
  )
}

const GTMSpacesSelector = () => (
  <div 
    onClick={() => alert('Functionality not added yet')}
    className="flex items-center gap-2 px-4 rounded-md hover:bg-gray-50 cursor-pointer transition-colors"
  >
    <div className="flex items-center -space-x-5">
      <UserAvatar imageUrl="https://i.pravatar.cc/150?img=12" alt="GTM Spaces user" />
      <UserAvatar imageUrl="https://i.pravatar.cc/150?img=11" alt="GTM Spaces user" />
    </div>
    <span className="text-sm font-medium text-gray-700 flex-1">GTM Spaces</span>
    <RiExpandUpDownLine className="text-gray-400" size={16} />
  </div>
)

const SidebarTopSection = () => (
  <div className="border-b border-gray-200">
    <SidebarLogo />
    <div className="py-2">
      <GTMSpacesSelector />
    </div>
  </div>
)

const CategoryHeader = ({ label }: { label: string }) => (
  <div className="px-3 py-2">
    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</span>
  </div>
)

interface NavigationItemProps {
  icon: 'dashboard' | 'playbooks' | 'integrations' | 'documentation' | 'settings'
  label: string
  isActive: boolean
  showArrow?: boolean
  onClick?: () => void
}

const NavigationItem: React.FC<NavigationItemProps> = ({ icon, label, isActive, showArrow = false, onClick }) => {
  const renderIcon = () => {
    switch (icon) {
      case 'dashboard': return <DashboardIcon isActive={isActive} className={isActive ? "text-blue-500" : "text-gray-500/80"} />
      case 'playbooks': return <PlaybooksIcon className={isActive ? "text-blue-500" : "text-gray-400/90"} />
      case 'integrations': return <IntegrationsIcon className={isActive ? "text-blue-500" : "text-gray-500/80"} />
      case 'documentation': return <DocumentationIcon className={isActive ? "text-blue-500" : "text-gray-500/80"} />
      case 'settings': return <SettingsIcon className={isActive ? "text-blue-500" : "text-gray-500/80"} />
      default: return null
    }
  }

  return (
    <div 
      onClick={onClick}
      className={`
        flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-all duration-200
        ${isActive 
          ? 'text-blue-500 shadow-sm bg-gray-200/60' 
          : 'text-gray-600 hover:bg-gray-100'
        }
      `}
    >
      <div className="flex-shrink-0">
        {renderIcon()}
      </div>
      {icon === 'playbooks' ? (
        <div className="flex items-center justify-between flex-1">
          <span className={`text-sm font-medium ${isActive ? 'text-blue-500' : 'text-gray-500'}`}>
            {label}
          </span>
          <div className={` bg-yellow-400/30 rounded-full px-3 py-1.5`}>
            <LuRocket 
              className={isActive ? 'text-blue-500' : 'text-yellow-600 '} 
              size={13} 
            />
          </div>
        </div>
      ) : (
        <span className={`text-sm font-medium flex-1 ${isActive ? 'text-blue-500' : 'text-gray-500'}`}>
          {label}
        </span>
      )}
      {showArrow && (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={isActive ? 'text-blue-500' : 'text-gray-400'}>
          <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  )
}

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  tabName: string
  onCloseButtonClick?: () => void
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, tabName, onCloseButtonClick }) => {
  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Testing Tab</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <p className="text-gray-700 text-lg">
          This is Testing <span className="font-semibold text-primary-blue">{tabName}</span> tab
        </p>
        <div className="mt-6 flex justify-end">
          <button
            onClick={onCloseButtonClick || onClose}
            className="px-4 py-2 bg-primary-blue text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

const NavigationCategories = () => {
  const [activeTab, setActiveTab] = React.useState<string>('My Dashboard')
  const [isModalOpen, setIsModalOpen] = React.useState(false)
  const [modalTabName, setModalTabName] = React.useState<string>('')

  const handleItemClick = (label: string) => {
    // If clicking on the already active tab, don't show modal
    if (activeTab === label) {
      return
    }
    setActiveTab(label)
    setModalTabName(label)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleCloseAndNavigateToDashboard = () => {
    setActiveTab('My Dashboard')
    setIsModalOpen(false)
  }

  return (
    <>
      <div className="px-2 py-1">
        <CategoryHeader label="Home" />
        <div className="">
          <NavigationItem 
            icon="dashboard" 
            label="My Dashboard" 
            isActive={activeTab === 'My Dashboard'} 
            showArrow={activeTab === 'My Dashboard'}
            onClick={() => handleItemClick("My Dashboard")}
          />
          <NavigationItem 
            icon="playbooks" 
            label="Playbooks" 
            isActive={activeTab === 'Playbooks'}
            showArrow={activeTab === 'Playbooks'}
            onClick={() => handleItemClick("Playbooks")}
          />
          <NavigationItem 
            icon="integrations" 
            label="Integrations" 
            isActive={activeTab === 'Integrations'}
            showArrow={activeTab === 'Integrations'}
            onClick={() => handleItemClick("Integrations")}
          />
        </div>
        <div className="mt-1">
          <CategoryHeader label="Other" />
          <div className="">
            <NavigationItem 
              icon="documentation" 
              label="Documentation" 
              isActive={activeTab === 'Documentation'}
              showArrow={activeTab === 'Documentation'}
              onClick={() => handleItemClick("Documentation")}
            />
            <NavigationItem 
              icon="settings" 
              label="Settings" 
              isActive={activeTab === 'Settings'}
              showArrow={activeTab === 'Settings'}
              onClick={() => handleItemClick("Settings")}
            />
          </div>
        </div>
      </div>
      <Modal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        tabName={modalTabName}
        onCloseButtonClick={handleCloseAndNavigateToDashboard}
      />
    </>
  )
}

const SidebarBottomSection = () => (
  <div className="px-2 py-2 border-t border-gray-200">
    <div 
      onClick={() => alert('Functionality not added yet')}
      className="flex items-start gap-2 px-2 py-2 bg-gray-200/50 rounded-md hover:bg-gray-300 cursor-pointer transition-colors"
    >
      {/* Text elements on the left in column */}
      <div className="flex flex-col flex-1">
        <h2 className="text-base font-bold  font-sans text-black">Bitscale</h2>
        <p className="text-sm text-gray-600">Get Support at Bitscale</p>
      </div>
      {/* Arrow icon on the right */}
      <IoIosArrowUp className="text-gray-500 mt-0.5" size={16} />
    </div>
  </div>
)

// Main Component
const LeftSidebar: React.FC = () => {
  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
      <SidebarTopSection />
      <div className="flex-1 overflow-y-auto">
        <NavigationCategories />
      </div>
      <SidebarBottomSection />
    </div>
  )
}

export default LeftSidebar
