import { Link } from 'gatsby'
import * as React from 'react'
import { globalHistory } from '@reach/router'
import { StaticQuery, graphql } from 'gatsby'
import useWindowSize from '../utils/useWindowSize'

const Header = ({ data, loc }) => {
  const { width } = useWindowSize();
  const [isOpen, setOpen] = React.useState(false);
  const [isFooterVisible, setIsFooterVisible] = React.useState(false);
  const [isScrolledPastHero, setIsScrolledPastHero] = React.useState(false);
  
  // Отслеживание видимости футера
  React.useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer) return;
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        setIsFooterVisible(entry.isIntersecting);
      });
    }, { threshold: 0.1 });
    
    observer.observe(footer);
    
    return () => observer.disconnect();
  }, []);
  
  // Отслеживание скролла для изменения фона хедера
  React.useEffect(() => {
    const handleScroll = () => {
      // Если прокручено более чем на высоту экрана (примерно где заканчивается hero блок)
      setIsScrolledPastHero(window.scrollY > window.innerHeight * 0.8);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  React.useEffect(() => {
    return globalHistory.listen(({ location, action }) => {
      if (action === 'PUSH' && loc.pathname !== location.pathname) { setOpen(false); }
    })
  }, [loc]);

  // Запретить скролл при открытом меню в мобильной версии
  React.useEffect(() => {
    if (width < 1024 && isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen, width]);

  // На десктопе закрываем меню при потере hover, на мобильных только при клике
  const handleMouseLeave = () => {
    if (width >= 1024) {
      setOpen(false);
    }
  };

  const handleMouseEnter = () => {
    if (width >= 1024) {
      setOpen(true);
    }
  };

  const handleMenuClick = () => {
  
    if (width < 1024) {
      setOpen(!isOpen);
    }
  };

  const handleLogoClick = () => {
    // Закрываем меню при клике на логотип
    if (isOpen) {
      setOpen(false);
    }
  };

  const links = [ { slug: ``, title: `Главная` }, ...data ];
  return (<>
    <header 
      className={`backdrop-blur-sm ${isScrolledPastHero ? 'bg-black' : 'bg-black lg:bg-black/60'} transition-colors duration-300 py-[13px] lg:py-5 fixed top-0 w-full z-50`}
      onMouseLeave={handleMouseLeave}
    >
      <div className={`lg:container lg:mx-auto px-5 flex flex-row items-center relative`}>
        <div className={`absolute right-5 top-0 bottom-0 flex items-center lg:static lg:top-auto lg:bottom-auto lg:w-2/5 lg:flex lg:justify-start`}>
          <button 
            id={`menu`} 
            className={`cursor-pointer h-[22px] w-[30px] rotate-0 ease-in-out duration-500 relative${isOpen ? ` open` : ``}`} 
            onClick={handleMenuClick}
            onMouseEnter={handleMouseEnter}
          >
            <span className={`${isOpen ? `top-[10px] w-0 left-1/2` : `top-0 w-full left-0`} bg-white opacity-100 h-[2px] rotate-0 ease-in-out duration-[250ms] absolute`}></span>
            <span className={`${isOpen ? `rotate-45` : `rotate-0`} bg-white left-0 top-[10px] opacity-100 w-full h-[2px] ease-in-out duration-[250ms] absolute`}></span>
            <span className={`${isOpen ? `-rotate-45` : `rotate-0`} bg-white left-0 top-[10px] opacity-100 w-full h-[2px] ease-in-out duration-[250ms] absolute`}></span>
            <span className={`${isOpen ? `top-[10px] w-0 left-1/2` : `top-[20px] w-full left-0`} bg-white opacity-100 h-[2px] rotate-0 ease-in-out duration-[250ms] absolute`}></span>
          </button>
        </div>
        <div className={`flex-1 lg:flex-none lg:w-1/5 flex justify-center`} onClick={handleLogoClick}>
          <Link to={`/`}><picture>
            <source media={`(max-width: 1023px)`} srcSet={`/images/logo-m_1x.png 1x, /images/logo-m_2x.png 2x`} type={`image/png`} />
            <source media={`(min-width: 1024px)`} srcSet={`/images/logo_2x.png 2x`} type={`image/png`} />
            <img alt={`Mustbefamily logo`} src={`/images/logo_1x.png`} type={`image/png`} />
          </picture></Link>
        </div>
        <div className={`lg:w-2/5 lg:justify-end transition-opacity duration-300 ${loc.pathname === '/contacts' ? 'hidden' : 'hidden lg:flex'} ${isFooterVisible ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}><Link to={`/contacts`} className={`text-white uppercase font-bold text-xs border border-white rounded-full pt-0.5 px-3`}>Запросить тест</Link>
        </div>
      </div>
      <nav className={`transition-all duration-500 lg:gap-y-0 lg:mx-auto px-5 flex ${isOpen ? `pt-5 pb-10 h-screen bg-black lg:container lg:pt-0 lg:pb-0 lg:h-[38px] lg:bg-transparent` : `h-0`} flex-col items-center justify-center lg:justify-end lg:flex-row lg:items-end`} style={isOpen && width < 1024 ? { gap: '6.5rem' } : {}}>
        <div className={`lg:flex-1 flex flex-col items-center justify-center gap-y-6 lg:flex-row lg:gap-y-0`}>
          {links.map((e) => (
            <Link to={`/${e.slug}`} activeClassName={`underline`} className={`text-white transition-all duration-500 uppercase lg:px-5 font-bold text-base lg:text-sm ${e.slug === '' ? 'lg:hidden' : ''} lg:hover:text-[rgb(240,226,158)] ${isOpen ? `opacity-100 pointer-events-auto` : `opacity-0 pointer-events-none`}`}>{e.title}</Link>
          ))}
        </div>
        <Link to={`/contacts`} className={`lg:hidden text-white uppercase font-bold text-base border border-white rounded-full pt-0.5 px-3 ${isOpen ? `opacity-100 pointer-events-auto` : `opacity-0 pointer-events-none`}`}>Запросить тест</Link>
      </nav>
    </header>
  </>
  )
}

export default function MyHeader(props) {
  return (
    <StaticQuery
      query={graphql`
        query {
          allCategoriesJson {
            nodes {
              slug
              title
            }
          }
        }`}
      render={query => <Header data={query.allCategoriesJson.nodes} {...props} />}
    />
  )
}
