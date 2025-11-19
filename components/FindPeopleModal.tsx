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

interface FindPeopleModalProps {
  isOpen: boolean
  onClose: () => void
}

const FindPeopleModal: React.FC<FindPeopleModalProps> = ({ isOpen, onClose }) => {
  const [peopleKeyword, setPeopleKeyword] = React.useState('')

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
              <h2 className="text-lg font-bold text-gray-900">Find People</h2>
              <button 
                onClick={() => alert('Functionality not added yet')}
                className="flex items-center gap-1.5 px-2.5 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors text-xs font-medium text-gray-700"
              >
                <span>Saved Search</span>
                <IoIosArrowDown className="text-gray-500" size={14} />
              </button>
            </div>
          </div>
          {/* Filters Section */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {/* People Keyword */}
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <TbUserSearch className="text-black" size={18} />
                <label className="text-sm font-bold text-black">People Keyword</label>
              </div>
              <div className="relative">
                <div className="absolute left-0 top-2.5 flex items-center">
                  <FiSearch className="text-gray-400" size={16} />
                </div>
                <input
                  type="text"
                  placeholder="Enter single keyword here..."
                  value={peopleKeyword}
                  onChange={(e) => setPeopleKeyword(e.target.value)}
                  className="w-full pl-6 pr-3 py-2.5 border-b-2 border-gray-300 rounded-none text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-0 focus:border-b-2 focus:border-purple-500"
                />
                <div className="w-full border-b border-gray-300 mt-3"></div>
              </div>
            </div>

            {/* Job Title */}
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <HiOutlineBriefcase className="text-black" size={18} />
                <label className="text-sm font-bold text-black">Job Title</label>
              </div>
              <button 
                onClick={() => alert('Functionality not added yet')}
                className="w-full flex items-center justify-between px-0 py-2.5 border-b border-gray-300 rounded-none hover:bg-transparent transition-colors text-left"
              >
                <span className="text-sm text-gray-500">E.g: Manager, Software Engineer</span>
                <IoIosArrowDown className="text-black" size={18} />
              </button>
            </div>

            {/* Company Website */}
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <HiOutlineGlobeAlt className="text-black" size={18} />
                <label className="text-sm font-bold text-black">Company Website</label>
              </div>
              <button 
                onClick={() => alert('Functionality not added yet')}
                className="w-full flex items-center justify-between px-0 py-2.5 border-b border-gray-300 rounded-none hover:bg-transparent transition-colors text-left"
              >
                <span className="text-sm text-gray-500">Eg: Google.com, LinkedIn.com</span>
                <IoIosArrowDown className="text-black" size={18} />
              </button>
            </div>

            {/* Person Location */}
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <MdShareLocation className="text-black" size={18} />
                <label className="text-sm font-bold text-black">Person Location</label>
              </div>
              <button 
                onClick={() => alert('Functionality not added yet')}
                className="w-full flex items-center justify-between px-0 py-2.5 border-b border-gray-300 rounded-none hover:bg-transparent transition-colors text-left"
              >
                <span className="text-sm text-gray-500">Eg: London, Great New York City</span>
                <IoIosArrowDown className="text-black" size={18} />
              </button>
            </div>

            {/* Company Location */}
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <HiOutlineLocationMarker className="text-black" size={18} />
                <label className="text-sm font-bold text-black">Company Location</label>
              </div>
              <button 
                onClick={() => alert('Functionality not added yet')}
                className="w-full flex items-center justify-between px-0 py-2.5 border-b border-gray-300 rounded-none hover:bg-transparent transition-colors text-left"
              >
                <span className="text-sm text-gray-500">E.g: United States, UAE</span>
                <IoIosArrowDown className="text-black" size={18} />
              </button>
            </div>

            {/* Company Headcount */}
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <HiOutlineUsers className="text-black" size={18} />
                <label className="text-sm font-bold text-black">Company Headcount</label>
              </div>
              <button 
                onClick={() => alert('Functionality not added yet')}
                className="w-full flex items-center justify-between px-0 py-2.5 border-b border-gray-300 rounded-none hover:bg-transparent transition-colors text-left"
              >
                <span className="text-sm text-gray-500">E.g: 11-50, 10000+</span>
                <IoIosArrowDown className="text-black" size={18} />
              </button>
            </div>

            {/* Management Level */}
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <HiOutlineCog className="text-black" size={18} />
                <label className="text-sm font-bold text-black">Management Level</label>
              </div>
              <button 
                onClick={() => alert('Functionality not added yet')}
                className="w-full flex items-center justify-between px-0 py-2.5 border-b border-gray-300 rounded-none hover:bg-transparent transition-colors text-left"
              >
                <span className="text-sm text-gray-500">E.g: Owner, Founder</span>
                <IoIosArrowDown className="text-black" size={18} />
              </button>
            </div>
          </div>

          {/* Bottom Action Buttons */}
          <div className="px-4 py-4 border-gray-200 flex items-center justify-between">
            <button 
              onClick={() => alert('Functionality not added yet')}
              className="flex items-center justify-center gap-2 px-5 py-1.5 h-9 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors text-sm font-medium text-gray-700 whitespace-nowrap"
            >
              <MdSave size={16} />
              <span>Save Search</span>
            </button>
            <button 
              onClick={() => alert('Functionality not added yet')}
              className="flex items-center justify-center gap-2 px-5 py-1.5 h-9 bg-black hover:bg-black/90 text-white rounded-md transition-colors text-sm font-medium whitespace-nowrap"
            >
              <FiEye size={16} />
              <span>Preview Result</span>
            </button>
          </div>
        </div>

        {/* Right Panel - Results */}
        <div className="flex-1 bg-white flex flex-col overflow-hidden">
          {/* Top Header */}
          <div className="px-6 py-4 border-gray-200">
            <div className="flex items-end justify-between">
              <p className="text-xs text-gray-500 mb-0 pb-0">Found 0 companies. Click preview to view results</p>
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 px-3 py-1 bg-orange-100 rounded-full">
                    <FiSearch className="text-orange-600" size={16} />
                    <span className="text-xs font-semibold text-orange-600 whitespace-nowrap">8000/50000</span>
                  </div>
                  
                </div>
                <div className="flex items-center gap-1 text-xs text-orange-600">
                  <FaLock className="text-orange-600" size={12} />
                  <span>Unlock 100,000 leads with Enterprise Plan*</span>
                </div>
              </div>
            </div>
          </div>

          {/* Table Headers */}
          <div className="shadow-md rounded-lg overflow-hidden pb-16 mx-5">
           <div className="px-6 py-3 bg-gray-100/60 ">
            <div className="grid grid-cols-7 gap-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
              <div>NAME</div>
              <div>TITLE</div>
              <div>HEADLINE</div>
              <div>LINKEDIN URL</div>
              <div>COMPANY</div>
              <div>COMPANY URL</div>
              <div>COMPANY LOCATION</div>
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
                  Start your Company search, preview, and import companies
                </p>
                <p className="text-sm">
                  for enrichment by applying any filter in the left panel.
                </p>
                <p className="text-sm font-semibold my-3">OR</p>
                <p className="text-sm">
                  Import companies from saved Search.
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
