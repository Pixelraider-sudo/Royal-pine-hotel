import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import { RiStarFill, RiDoubleQuotesL } from 'react-icons/ri'
import { REVIEWS, HOTEL } from '../data/hotel'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

export default function Reviews() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="reviews" ref={ref} className="py-24 bg-cream-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-gold-600 text-xs uppercase tracking-[0.3em] font-sans font-medium mb-3">
            Guest Reviews
          </div>
          <h2 className="section-title mb-4">
            What Our Guests<br />
            <span className="text-gradient-gold">Are Saying</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mb-3">
            {[...Array(5)].map((_, i) => (
              <RiStarFill key={i} className={`text-lg ${i < 4 ? 'text-gold-500' : 'text-gold-300'}`} />
            ))}
            <span className="font-serif text-pine-800 font-semibold ml-1">{HOTEL.rating}</span>
            <span className="text-earth-400 text-sm font-sans">· {HOTEL.reviewCount}+ Google Reviews</span>
          </div>
        </motion.div>

        {/* Swiper */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {REVIEWS.map((review, i) => (
              <SwiperSlide key={i}>
                <div className="bg-white rounded-2xl p-6 shadow-md border border-cream-200 h-full flex flex-col">
                  <RiDoubleQuotesL className="text-gold-400 text-3xl mb-4 shrink-0" />
                  <p className="text-earth-600 text-sm leading-relaxed font-sans flex-1 mb-6 italic">
                    "{review.text}"
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-cream-200">
                    <div className="w-10 h-10 rounded-full bg-pine-700 flex items-center justify-center text-white font-serif font-semibold text-sm shrink-0">
                      {review.avatar}
                    </div>
                    <div>
                      <div className="font-sans font-semibold text-pine-900 text-sm">{review.name}</div>
                      <div className="flex items-center gap-1 mt-0.5">
                        {[...Array(review.rating)].map((_, j) => (
                          <RiStarFill key={j} className="text-gold-400 text-xs" />
                        ))}
                        <span className="text-earth-400 text-[10px] font-sans ml-1">{review.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}
