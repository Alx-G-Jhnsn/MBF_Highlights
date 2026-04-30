import * as React from 'react'
import Footer from '../components/footer';
import Header from '../components/header';
import ScrollToTop from '../components/scrolltotop';
const Layout = ({ location, children }) => {
  return (<>
    <div className={``}>
      <Header loc={location}/>
      {children}
      <Footer loc={location}/>
      <ScrollToTop />
    </div>
  </>
  )
}
export default Layout
