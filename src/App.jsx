import { Route, createBrowserRouter, RouterProvider, createRoutesFromElements } from "react-router-dom"
import MainLayout from "./layouts/MainLayout"
import HomePage from './pages/HomePage'
import Categories from "./pages/Categories"
import Blog from "./pages/Blog"
import AboutPage from "./pages/AboutPage"
import Contact from "./pages/Contact"
import ErrorPage from "./pages/ErrorPage"

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout/>}>
      <Route index element={<HomePage/>}/>
      <Route path="/categories" element={<Categories/>}/>
      <Route path="/blog" element={<Blog/>}/>
      <Route path="/about" element={<AboutPage/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="*" element={<ErrorPage />}/>
    </Route>
  )
);

const App = () => {
  return (
    <RouterProvider router={router}/>
  )
}
export default App