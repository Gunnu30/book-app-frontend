import React from 'react';
import { useParams } from 'react-router-dom';
import { useFetchBookByIdQuery } from '../../redux/features/books/booksApi';
import getImgUrl from '../../utils/getImgUrl';
import { FiShoppingCart } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import {addToCart} from '../../redux/features/cart/cartSlice'

const SingleBook = () => {
  const { id } = useParams(); // Get `id` from route
  const { data, isLoading, isError } = useFetchBookByIdQuery(id);

  const book = data?.book; // Use optional chaining to avoid errors if `data` is undefined
  const dispatch = useDispatch();
  const handleAddToCart = (product) =>{
    dispatch(addToCart(product))
  }
  if (isLoading) return <div>Loading...</div>;
  if (isError || !data) return <div>Error occurred or no book data available</div>; // Add extra check for `!data`

  return (
    <div className="max-w-lg shadow-md p-5">
      <h1 className="text-2xl font-bold mb-6">{book?.title || "No Title Available"}</h1>
      <img
        src={book?.coverImage ? getImgUrl(book.coverImage) : 'default-image-url.jpg'}
        alt={book?.title || "Book Cover"}
        className="mb-8"
      />
      <div className="mb-5">
        <p className="text-gray-700 mb-2"><strong>Author:</strong> {book?.author || "Unknown Author"}</p>
        <p className="text-gray-700 mb-4">
          <strong>Published:</strong> {book?.createdAt ? new Date(book.createdAt).toLocaleDateString() : "Unknown"}
        </p>
        <p className="text-gray-700 mb-4 capitalize"><strong>Category:</strong> {book?.category || "Uncategorized"}</p>
        <p className="text-gray-700"><strong>Description:</strong> {book?.description || "No description available."}</p>
      </div>
      <button onClick={() => handleAddToCart(book)} className="btn-primary px-6 flex items-center gap-1">
        <FiShoppingCart />
        <span>Add to Cart</span>
      </button>
    </div>
  );
};

export default SingleBook;