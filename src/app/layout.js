import './globals.css'
import { BookingProvider } from '../context/BookingContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'


export const metadata = {
  title: 'Car Rental System',
  description: 'Rental car booking system',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <BookingProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </BookingProvider>
      </body>
    </html>
  )
}
