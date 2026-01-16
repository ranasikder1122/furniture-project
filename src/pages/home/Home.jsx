
import Products from '../shop/Products'
import Expriences from './Expriences'
import Hero from './Hero'
import Materials from './Materials'
import Testimonials from './Testimonials'
import WhyChoose from './WhyChoose'

function Home() {
  return (
    <>
      <Hero />
      <WhyChoose />
      <Products headLine="Best Selling Product" />
      <Expriences />
      <Materials />
      <Testimonials/>
    </>
  )
}

export default Home