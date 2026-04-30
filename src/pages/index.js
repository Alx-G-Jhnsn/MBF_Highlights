import * as React from "react"
import { Link } from "gatsby"
import useWindowSize from '../utils/useWindowSize'
import { graphql } from 'gatsby'
import { GatsbySeo } from 'gatsby-plugin-next-seo'

export const query = graphql`
query IndexPageQuery {
  allCategoriesJson {
    nodes {
      slug
      title
    }
  }
}`

const IndexPage = ({ data }) => {
  const { width, ar } = useWindowSize();
  const [isClient, setIsClient] = React.useState(false);
  const categoriesGridRef = React.useRef(null);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const scrollToCategories = () => {
    if (categoriesGridRef.current) {
      const elementPosition = categoriesGridRef.current.getBoundingClientRect().top + window.scrollY;
      const offset = width < 1024 ? 10 : 72;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  const Item = ({ to, label, styleObj }) => {
    /*Class as var tailwind restrictions*/
    return (<>
      <Link className={`md:px-0 cursor-pointer`} to={to}>
        <div className={`before:relative before:pt-[100%] before:inline-block before:content-[''] before:w-1 before:h-0 bg-cover relative`} style={styleObj}>
          <div className={`absolute top-0 left-0 flex flex-col justify-between items-center text-center w-full h-full p-[10%]`}>
            <div></div>
            <div className={`flex flex-col justify-center items-center gap-1`}>
              <span className={`text-white uppercase pb-2 lg:pb-[0.5rem] text-lg lg:text-2xl`}>{label}</span>
              <span className={`text-white font-bold border border-white rounded-full text-sm pt-0.5 px-3 uppercase`}>Смотреть</span>
            </div>
          </div>
        </div>
      </Link>
    </>)
  }
  return (<>
    <GatsbySeo
      title={`Highlightsjewelry by MUSTBEFAMILY`}
      titleTemplate={`%s`}
      description={`Мы создаём визуальный контент для ювелирных брендов:
студийные фото, креативные образы, украшения на модели, мини-истории, анимации и имиджевые съемки`}
      canonical={`https://highlightsjewelry.ru`}
      openGraph={{
        url: 'https://highlightsjewelry.ru/',
        images: [{
          url: `https://highlightsjewelry.ru/images/social_main.jpg`,
          width: 720,
          height: 720,
          alt: `Мы создаём визуальный контент для ювелирных брендов: 
студийные фото, креативные образы, украшения на модели, мини-истории, анимации и имиджевые съемки`,
        }],
      }} />
    {isClient && (
      <div className={`absolute top-0 -z-10 left-0 react-player-wrapper w-full h-screen`}>
        <video
          className={`w-full h-full object-cover`}
          autoPlay
          muted
          loop
          playsInline
          poster={(ar > 1) ? `/videos/horiz.png` : `/videos/vert.png`}
        >
          <source src={(ar > 1) ? `/videos/horiz.mp4` : `/videos/vert.mp4`} type="video/mp4" />
        </video>
      </div>
    )}
    <div className={``}>
      <div className={`lg:container lg:mx-auto`}>
        <div className={`w-full px-5 h-screen flex flex-col justify-end items-center`}>
          <div className={`flex-1 flex flex-col justify-center items-center gap-8`}>
            <div className={`mb-6 pt-[5.5rem] gap-8`}>
              <h1 className={`py-[0px] font-black text-[1.8rem] text-center text-white lg:text-[2.7rem] uppercase opacity-75`}>Контент для ювелирных брендов</h1>
              <h2 className={`mt-[2rem] lg:mt-0 pt-0 lg:pt-[10px] pb-[0px] font-bold text-[1.25rem] text-center text-white lg:text-xl lg:whitespace-nowrap uppercase opacity-80`}>Представим украшения<br className="lg:hidden" /> в лучшем свете</h2>
            </div>
          </div>
          <div style={{ paddingBottom: width >= 1024 ? '2.3rem' : '4rem' }}>
            <button 
              onClick={scrollToCategories}
              className={`text-white uppercase font-bold text-base border border-white rounded-full pt-0.5 px-3 hover:bg-white hover:text-black transition-colors duration-300`}
            >
              Смотреть контент
            </button>
          </div>
        </div>
      </div>
      <div className={`bg-white`}>
        <div className={`lg:container py-12 lg:mx-auto lg:py-20`}>
          <p className={`lg:text-xl px-5 lg:max-w-[1040px] lg:mx-auto text-sm uppercase text-center`}>Мы создаём визуальный контент для ювелирных брендов:<br />
студийные фото, креативные образы, украшения на модели, мини-истории, анимации и имиджевые съемки</p>
        </div>
      </div>
      <div className={`bg-white md:bg-black`}>
        <div ref={categoriesGridRef} className={`grid grid-cols-1 pb-0 md:pb-0 gap-0 md:gap-0 md:w-full md:grid-cols-3 scroll-mt-20`}>
          {data.allCategoriesJson.nodes.map((e) => {
            return (
              <Item to={`/${e.slug}`} label={e.title} styleObj={{ backgroundImage: `url('/images/${e.slug}.jpg')` }}></Item>
            )
          })}
        </div>
      </div>
      <div className={`bg-white`}>
        <div className={`lg:container lg:mx-auto px-5 text-black`}>
          <div className={`flex flex-col items-center justify-center`}>
            <div className={`w-full lg:w-2/3 text-center`}>
              <h2 className={`uppercase text-lg lg:text-3xl font-bold py-10 text-black lg:mt-4`}>Начните с теста</h2>
              <p className={`text-base lg:text-2xl text-black leading-normal`}>
                Сделаем для вас пробный контент с 1–2 украшениями. <br/>Мы покажем несколько вариантов подачи и поможем определить визуальное направление.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
  )
}


export default IndexPage