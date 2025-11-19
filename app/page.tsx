import TopHeaderBar from '@/components/TopHeaderBar'
import LeftSidebar from '@/components/LeftSidebar'
import MainContentArea from '@/components/MainContentArea'

export default function Home() {
  return (
    <main className="h-screen bg-white flex overflow-hidden">
      {/* Left Sidebar */}
      <LeftSidebar />
      
      {/* Main Content Area with Header */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header Bar with Welcome Section */}
        <TopHeaderBar />
        
        {/* Section 3: Main Content Area (Informational Cards + Grids) */}
        <MainContentArea />
      </div>
    </main>
  )
}

