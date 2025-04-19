import React, { useEffect, useState } from 'react';
// Import required modules
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Pagination, Navigation } from 'swiper/modules';

import BookCard from '../book/BookCard';
import { useFetchAllBooksQuery } from '../../redux/features/books/booksApi';
const categories = ['Choose a genre', 'Business', 'Fiction', 'Horror', 'Adventure'];

const TopSellers = () => {
  const [selectedCategory, setSelectedCategory] = useState('Choose a genre');

  const {data : books = []} = useFetchAllBooksQuery();
  //useFetchAllBooksQuery() is developer created api function


  const filterBooks =
    selectedCategory === 'Choose a genre'
      ? books
      : books.filter(
          (eachBook) => eachBook.category.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <div className='mt-8'>
      <h1 className='font-semibold text-3xl mb-4'>Top Sellers</h1>
      <div className="mb-8 flex items-center">
        <select
          onChange={(e) => setSelectedCategory(e.target.value)}
          name="category"
          id="category"
          className="border py-2 px-3 cursor-pointer bg-[#EAEAEA] rounded-sm focus:outline-none"
        >
          {categories.map((each, index) => (
            <option key={index} value={each}>
              {each}
            </option>
          ))}
        </select>
      </div>

      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        navigation
        breakpoints={{
          0: {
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
        {filterBooks.length > 0 &&
          filterBooks.map((item, index) => (
            <SwiperSlide key={index}>
              <BookCard book={item} />
            </SwiperSlide>
          ))}
      </Swiper>
    </div>
  );
};

export default TopSellers;