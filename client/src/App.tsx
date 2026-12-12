import { Login } from './pages/Login'
import { Toaster } from 'react-hot-toast'
import { Routes, Route } from 'react-router-dom'
import { AppLayout } from './pages/AppLayout'
import { Home } from './pages/Home'
import { Products } from './pages/Products'
import { ProductPage } from './pages/ProductPage'
import { SearchResults } from './pages/SearchResults'
import { Checkout } from './pages/Checkout'
import { MyOrders } from './pages/MyOrders'
import { OrderTracking } from './pages/OrderTracking'
import { Addresses } from './pages/Addresses'
import { FlashDeals } from './pages/FlashDeals'
import { ProtectedRoute } from './components/ProtectedRoute'
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProducts from './pages/admin/AdminProducts'
import AdminProductForm from './pages/admin/AdminProductForm'
import AdminOrders from './pages/admin/AdminOrders'
import AdminDeliveryPartners from './pages/admin/AdminDeliveryPartners'
import DeliveryLogin from './pages/delivery/DeliveryLogin'
import DeliveryDashboard from './pages/delivery/DeliveryDashboard'
import DeliveryLayout from './pages/delivery/DeliveryLayout'
export const App = () => {
  return (
    <>
      <Toaster position="top-right" toastOptions={{
        duration: 3000,
        style: {
          background: "#1B3022", color: "#fff", borderRadius: "12px", fontSize: "14px"
        }
      }} />
      <Routes>
        {/* Auth pages - No navbar */}
        <Route path="/login" element={<Login />} />

        {/* main pages with Navbar /footer*/}
        <Route path="/" element={<AppLayout />}>

          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductPage />} />
          <Route path="search" element={<SearchResults />} />
          <Route path="deals" element={<FlashDeals />} />
          <Route element={<ProtectedRoute />} />


          
          <Route>
            <Route path="/checkout" element={<Checkout />} />
            <Route path="orders" element={<MyOrders />} />
            <Route path="orders/:id" element={<OrderTracking />} />
            <Route path="addresses" element={<Addresses />} />




          </Route>



        </Route>

        {/* Admin pages  */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path='products' element={<AdminProducts />} />
          <Route path="products/new" element={<AdminProductForm />} />
          <Route path="products/:id/new" element={<AdminProductForm />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="delivery-partners" element={<AdminDeliveryPartners />} />
        </Route>

          {/* Delivery Partner pages */}
          <Route path='/delivery/login' element={<DeliveryLogin />} />
        <Route path='/delivery' element={<DeliveryLayout />}>
          <Route index element={<DeliveryDashboard />} />
        </Route>
       
      </Routes>
</>
  )
}
