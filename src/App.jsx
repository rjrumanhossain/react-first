import CarouselHomeBanner from './components/CarouselHomeBanner'
import HomeCategory from './components/HomeCategory'
import NetflixSeries, {Header, Footer} from './components/NetflixSeries'
import Products from './components/Products'
function App() {
  return(
    <>
        <Header/>
        <CarouselHomeBanner/>
        <HomeCategory />
        
        <Products title="Specials Products" />
        <Products title="Features Products" />
        <Products title="New Products" />
        <NetflixSeries />
        <Footer/>
    </>
  )
}

export default App

