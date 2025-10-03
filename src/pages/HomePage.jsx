import Hero from '../components/Hero'
import Services from '../components/Services'
import Banner from '../components/Banner'
import BannerText from '../components/BannerText'
import BlogsSection from '../components/BlogsSection'
import Footer from '../components/Footer'
import { UpdateFollower } from 'react-mouse-follower'

const HomePage = () => {
  return (
    <main className='overflow-x-hidden'>
      <UpdateFollower mouseOptions={{backgroundColor: "white", zIndex: 999, followSpeed: 1.5}}>
      <Hero />
      </UpdateFollower>
      <UpdateFollower mouseOptions={{backgroundColor: "black", zIndex: 999, followSpeed: 1.5}}>
      <Services />
      <Banner />
      <BannerText />
      <BlogsSection />
      <Footer />
      </UpdateFollower>
    </main>
  )
}
export default HomePage