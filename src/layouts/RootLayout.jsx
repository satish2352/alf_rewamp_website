import { Outlet } from 'react-router-dom'
import AnnouncementBar from '@/components/layout/AnnouncementBar'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ScrollToTop from '@/components/layout/ScrollToTop'
import WhatsAppFab from '@/components/layout/WhatsAppFab'

export default function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <AnnouncementBar />
      <Header />
      <main className="flex-1">
        {/* Skip target for accessibility */}
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  )
}
