import {createBrowserRouter } from 'react-router-dom'
import App from '../App'
import Home from '../pages/home/Home'
import Login from '../comonents/Login'
import Register from '../comonents/Register'
import CartPage from '../pages/book/CartPage'
import CheckoutPage from '../pages/book/CheckoutPage'
import SingleBook from '/src/pages/book/SingleBook.jsx';
import PrivateRoute from './PrivateRoute'
import OrderPage from '../pages/book/OrderPage'
import AdminRoute from './AdminRoute'
import AdminLogin from '../comonents/AdminLogin'
import DashboardLayout from '../pages/dashboard/DashboardLayout'
import Dashboard from '../pages/dashboard/Dashboard.jsx'
import ManageBooks from '../pages/dashboard/manageBooks/ManageBooks.jsx'
import AddBook from '../pages/dashboard/addBook/AddBook.jsx'
import UpdateBook from '../pages/dashboard/EditBook/UpdateBook.jsx'
const router = createBrowserRouter([
    {
        path : "/",
        element : <App /> ,
        children : [
            {
                path : '/' ,
                element: <Home/>
            },{
                path :'/orders',
                element : <OrderPage/>
            },{
                path :'/login',
                element : <Login/>
            },{
                path : '/register',
                element : <Register />
            },{
                path:'/cart',
                element : <CartPage />
            },{
                path : '/checkout',
                element : <PrivateRoute><CheckoutPage/></PrivateRoute>
            },{
                path :'/books/:id',
                element : <SingleBook />
            }
        ]
    },
    {
        path : '/admin',
        element : <AdminLogin/>,
    },
    {
        path:"/dashboard",
        element:<AdminRoute><DashboardLayout/></AdminRoute>,
        children:[
            {
                path:'',
                element : <AdminRoute><Dashboard/></AdminRoute>
            },{
                path:"add-new-book",
                element:<AdminRoute><AddBook/></AdminRoute>
            },{
                path:"edit-book/:id",
                element:<AdminRoute><UpdateBook/></AdminRoute>
            },
            {
                path:"manage-books",
                element:<AdminRoute><ManageBooks/></AdminRoute>
            }
        ]
    }
])
export default router