import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import Menubar1 from './components/Menubar1'
import Footer from './components/Footer'
import paths from './config/RouterConfig'
import ShowCart from './pages/ShowCart'
import CheckOut from './pages/CheckoutPage'
import BillPage from './pages/BillPage'
// import TextUtilityApp from './components/Textapp'

// Lazy-loaded pages
const Homepage = lazy(() => import('./pages/Homepage'))
const Login1 = lazy(() => import('./pages/Login1'))
const RegisterForm1 = lazy(() => import('./pages/RegisterForm1'))
const ShowProducts2 = lazy(() => import('./pages/ShowProducts2'))
const SinglePage2 = lazy(() => import('./pages/SinglePage2'))

const App = () => {
  return (
    <Router>
      <Menubar1 />
      <Suspense fallback={<h1>Loading page...</h1>}>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/login" element={<Login1 />} />
          <Route path="/register" element={<RegisterForm1 />} />
          <Route path="/shop" element={<ShowProducts2 />} />
          <Route path="/single/:prodid" element={<SinglePage2 />} />
          <Route path="/cart"  element={<ShowCart/>}/>
          <Route path="/checkout" element={<CheckOut />} />
          <Route path="/bill" element={<BillPage />} />
          {/* <Route path="/textapp" element={<TextUtilityApp />} /> */}
        </Routes>
      </Suspense>
      {/* <Footer /> */}
    </Router>
  )
}

export default App