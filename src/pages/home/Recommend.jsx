import React , {useEffect,useState} from 'react'

import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import BookCard from '../book/BookCard';
import { Pagination, Navigation } from 'swiper/modules';
import { useFetchAllBooksQuery } from '../../redux/features/books/booksApi';

const Recommend = () => {
   
    const {data :bookData = [] } = useFetchAllBooksQuery()
    //api is geted from the backend
    const filteredData = bookData.length > 0 ? bookData.filter(eachD =>  eachD.category === 'horror') : []
  return (
    <div>
        <h2>Recommend for you</h2>

        <Swiper
        slidesPerView={1}
        spaceBetween={30}
        navigation
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 10,
          },
          750: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1000: {
            slidesPerView: 2,
            spaceBetween: 40,
          },
          1500: {
            slidesPerView: 3,
            spaceBetween: 50,
          },
        }}
        modules={[Pagination, Navigation]}
        className="mySwiper"
      >
        {filteredData.length > 0 &&
          filteredData.map((item, index) => (
            <SwiperSlide key={index}>
              <BookCard book={item} />
            </SwiperSlide>
          ))}
      </Swiper>

    </div>
  )
}
export default Recommend