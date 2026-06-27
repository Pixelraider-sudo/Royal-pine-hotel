import { useState, useEffect } from 'react'
import { HelmetProvider, Helmet } from 'react-helmet-async'
import { AnimatePresence } from 'framer-motion'

import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Stats from './components/Stats'
import Amenities from './components/Amenities'
import Rooms from './components/Rooms'
import Gallery from './components/Gallery'
import WhyUs from './components/WhyUs'
import Reviews from './components/Reviews'
import Attractions from './components/Attractions'
import Booking from './components/Booking'
import FAQ from './components/FAQ'
import Newsletter from './components/Newsletter'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2600)
    return () => clearTimeout(timer)
  }, [])

  return (
    <HelmetProvider>
      <Helmet>
        <title>Royal Pine Cottage Hotel | Ruiru, Kenya — Your Peaceful Escape</title>
        <meta
          name="description"
          content="Royal Pine Cottage Hotel in Ruiru Sunrise Estate, Kenya. Comfortable accommodation, free breakfast, pool, secure parking. From KSh 2,589/night. Book direct."
        />
        <meta name="keywords" content="Royal Pine Cottage Hotel, hotels in Ruiru, accommodation Ruiru Kenya, affordable hotel Ruiru, bed and breakfast Ruiru, hotel near Nairobi, Ruiru Sunrise Estate hotel" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Royal Pine Cottage Hotel | Ruiru, Kenya" />
        <meta property="og:description" content="Experience warm Kenyan hospitality in Ruiru Sunrise Estate. Free breakfast, pool & parking. From KSh 2,589/night." />
        <meta property="og:url" content="https://royalpinecottage.co.ke" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Royal Pine Cottage Hotel | Ruiru, Kenya" />
        <meta name="twitter:description" content="Affordable luxury in Ruiru Sunrise Estate. Book direct from KSh 2,589/night." />

        {/* Structured Data */}
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Hotel",
          "name": "Royal Pine Cottage Hotel",
          "description": "Affordable luxury hotel in Ruiru Sunrise Estate with free breakfast, pool, and secure parking.",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Bamboo Street, Ruiru Sunrise Estate",
            "addressLocality": "Ruiru",
            "addressCountry": "KE",
          },
          "telephone": "+254720751195",
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.2",
            "reviewCount": "115",
          },
          "priceRange": "KSh 2,589 – KSh 6,900",
          "checkinTime": "14:00",
          "checkoutTime": "11:00",
          "amenityFeature": [
            { "@type": "LocationFeatureSpecification", "name": "Free WiFi", "value": true },
            { "@type": "LocationFeatureSpecification", "name": "Parking", "value": true },
            { "@type": "LocationFeatureSpecification", "name": "Swimming Pool", "value": true },
            { "@type": "LocationFeatureSpecification", "name": "Restaurant", "value": true },
            { "@type": "LocationFeatureSpecification", "name": "Breakfast included", "value": true },
          ],
        })}</script>

        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </Helmet>

      <AnimatePresence>
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {!loading && (
        <>
          <Navbar />
          <main>
            <Hero />
            <About />
            <Stats />
            <Amenities />
            <Rooms />
            <Gallery />
            <WhyUs />
            <Reviews />
            <Attractions />
            <Booking />
            <FAQ />
            <Newsletter />
            <Contact />
          </main>
          <Footer />
          <FloatingButtons />
        </>
      )}
    </HelmetProvider>
  )
}

export default App
