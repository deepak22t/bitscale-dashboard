'use client'

import React from 'react'
import { FiX, FiSearch, FiEye } from 'react-icons/fi'
import { MdSave } from 'react-icons/md'
import { 
  HiOutlineBriefcase, 
  HiOutlineGlobeAlt,
  HiOutlineLocationMarker,
  HiOutlineUsers,
  HiOutlineCog
} from 'react-icons/hi'
import { TbUserSearch } from 'react-icons/tb'
import { MdShareLocation } from 'react-icons/md'
import { IoIosArrowDown } from 'react-icons/io'
import { FaLock } from 'react-icons/fa'
import { 
  getModalConfig, 
  getMessage,
  config 
} from '@/config/config'

interface FindPeopleModalProps {
  isOpen: boolean
  onClose: () => void
}

const FindPeopleModal: React.FC<FindPeopleModalProps> = ({ isOpen, onClose }) => {
  const modalConfig = config.modals.findPeople
  const [peopleKeyword, setPeopleKeyword] = React.useState('')

  // Icon mapping
  const getIconComponent = (iconName: string, size: number = 18) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      TbUserSearch: <TbUserSearch className="text-black" size={size} />,
      HiOutlineBriefcase: <HiOutlineBriefcase className="text-black" size={size} />,
      HiOutlineGlobeAlt: <HiOutlineGlobeAlt className="text-black" size={size} />,
      MdShareLocation: <MdShareLocation className="text-black" size={size} />,
      HiOutlineLocationMarker: <HiOutlineLocationMarker className="text-black" size={size} />,
      HiOutlineUsers: <HiOutlineUsers className="text-black" size={size} />,
      HiOutlineCog: <HiOutlineCog className="text-black" size={size} />
    }
    return iconMap[iconName] || null
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-xl w-full max-w-7xl h-[90vh] flex overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button - Top Right Corner */}
        <button
          onClick={onClose}
          className="absolute top-0 right-0  z-10 text-gray-900 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-full"
        >
          <FiX size={16} />
        </button>

        {/* Left Panel - Filters */}
        <div className="w-96 bg-white border-r border-gray-200  pb-2 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="px-4 py-5 border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">{modalConfig.title}</h2>
              <button 
                onClick={() => {
                  const message = getMessage('functionalityNotAdded')
                  if (typeof window !== 'undefined') {
                    window.alert(message)
                  }
                }}
                className="flex items-center gap-1.5 px-2.5 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors text-xs font-medium text-gray-700"
              >
                <span>{modalConfig.savedSearchButton.label}</span>
                <IoIosArrowDown className="text-gray-500" size={14} />
              </button>
            </div>
          </div>
          {/* Filters Section */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {modalConfig.filters.map((filter) => (
              <div key={filter.id}>
                <div className="flex items-center gap-2 mb-0.5">
                  {getIconComponent(filter.icon)}
                  <label className="text-sm font-bold text-black">{filter.label}</label>
                </div>
                {filter.type === 'input' ? (
                  <div className="relative">
                    <div className="absolute left-0 top-2.5 flex items-center">
                      <FiSearch className="text-gray-400" size={16} />
                    </div>
                    <input
                      type="text"
                      placeholder={filter.placeholder}
                      value={peopleKeyword}
                      onChange={(e) => setPeopleKeyword(e.target.value)}
                      className="w-full pl-6 pr-3 py-2.5 border-b-2 border-gray-300 rounded-none text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-0 focus:border-b-2 focus:border-purple-500"
                    />
                    <div className="w-full border-b border-gray-300 mt-3"></div>
                  </div>
                ) : (
                  <button 
                    onClick={() => {
                  const message = getMessage('functionalityNotAdded')
                  if (typeof window !== 'undefined') {
                    window.alert(message)
                  }
                }}
                    className="w-full flex items-center justify-between px-0 py-2.5 border-b border-gray-300 rounded-none hover:bg-transparent transition-colors text-left"
                  >
                    <span className="text-sm text-gray-500">{filter.placeholder}</span>
                    <IoIosArrowDown className="text-black" size={18} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Bottom Action Buttons */}
          <div className="px-4 py-4 border-gray-200 flex items-center justify-between">
            <button 
                    onClick={() => {
                      const message = getMessage('functionalityNotAdded')
                      if (typeof window !== 'undefined') {
                        window.alert(message)
                      }
                    }}
              className="flex items-center justify-center gap-2 px-5 py-1.5 h-9 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors text-sm font-medium text-gray-700 whitespace-nowrap"
            >
              <MdSave size={16} />
              <span>{modalConfig.actions.saveSearch.label}</span>
            </button>
            <button 
                    onClick={() => {
                      const message = getMessage('functionalityNotAdded')
                      if (typeof window !== 'undefined') {
                        window.alert(message)
                      }
                    }}
              className="flex items-center justify-center gap-2 px-5 py-1.5 h-9 bg-black hover:bg-black/90 text-white rounded-md transition-colors text-sm font-medium whitespace-nowrap"
            >
              <FiEye size={16} />
              <span>{modalConfig.actions.previewResult.label}</span>
            </button>
          </div>
        </div>

        {/* Right Panel - Results */}
        <div className="flex-1 bg-white flex flex-col overflow-hidden">
          {/* Top Header */}
          <div className="px-6 py-4 border-gray-200">
            <div className="flex items-end justify-between">
              <p className="text-xs text-gray-500 mb-0 pb-0">{modalConfig.results.emptyMessage}</p>
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 px-3 py-1 bg-orange-100 rounded-full">
                    <FiSearch className="text-orange-600" size={16} />
                    <span className="text-xs font-semibold text-orange-600 whitespace-nowrap">
                      {modalConfig.results.badge.label.replace('{current}', modalConfig.results.badge.current.toString()).replace('{total}', modalConfig.results.badge.total.toString())}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-orange-600">
                  <FaLock className="text-orange-600" size={12} />
                  <span>{modalConfig.results.unlockMessage}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Table Headers */}
          <div className="shadow-md rounded-lg overflow-hidden pb-16 mx-5">
           <div className="px-6 py-3 bg-gray-100/60 ">
            <div className="grid grid-cols-7 gap-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
              {modalConfig.results.tableHeaders.map((header, index) => (
                <div key={index}>{header}</div>
              ))}
            </div>
           </div>

          {/* Empty State */}
          <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
            <div className="max-w-md text-center">
              {/* Illustration Placeholder - You can replace this with an actual SVG illustration */}
              <div className="mb-6 flex items-center justify-center">
                <div className="relative">
                  {/* Person Illustration */}
                  <div className="w-32 h-48 bg-gray-100 rounded-lg flex items-end justify-center pb-4">
                    <div className="w-16 h-20 bg-purple-200 rounded-t-full"></div>
                  </div>
                  {/* Clipboard */}
                  <div className="absolute -right-8 top-4 w-24 h-32 bg-blue-100 rounded-lg border-2 border-blue-300">
                    <div className="p-2 space-y-1">
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 border border-orange-500 rounded bg-orange-200"></div>
                        <div className="h-1 bg-gray-300 rounded flex-1"></div>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 border border-orange-500 rounded bg-orange-200"></div>
                        <div className="h-1 bg-gray-300 rounded flex-1"></div>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 border border-gray-400 rounded"></div>
                        <div className="h-1 bg-gray-300 rounded flex-1"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Instructions */}
              <div className="space-y-2 text-gray-400">
                <p className="text-sm font-medium">
                  {modalConfig.results.emptyState.title}
                </p>
                <p className="text-sm">
                  {modalConfig.results.emptyState.description}
                </p>
                <p className="text-sm font-semibold my-3">{modalConfig.results.emptyState.or}</p>
                <p className="text-sm">
                  {modalConfig.results.emptyState.alternative}
                </p>
              </div>
            </div>
           </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FindPeopleModal
