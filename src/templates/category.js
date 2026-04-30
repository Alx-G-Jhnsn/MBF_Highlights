import * as React from 'react'
import * as Scroll from 'react-scroll'
import { GatsbySeo } from 'gatsby-plugin-next-seo';
import { Modal } from 'react-responsive-modal'
import 'react-responsive-modal/styles.css'
import useWindowSize from '../utils/useWindowSize'

const Product = ({ pageContext }) => {
  const { width } = useWindowSize();
  const [videoOpen, setVideoOpen] = React.useState(false);
  const [currentVideoFile, setCurrentVideoFile] = React.useState('');
  const contentGridRef = React.useRef(null);

  const onOpenVideo = (filepath) => {
    setCurrentVideoFile(filepath);
    setVideoOpen(true);
  };

  const onCloseVideo = () => {
    setVideoOpen(false);
  };

  const scrollToContent = () => {
    if (contentGridRef.current) {
      const elementPosition = contentGridRef.current.getBoundingClientRect().top + window.scrollY;
      const offset = width < 1024 ? 10 : 72;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  const calculateDynamicHeight = () => {
    if (typeof window === 'undefined') return '0rem';
    const heightValue = (window.innerHeight / 2 + window.innerWidth / 2) / 16 - 2;
    return `${heightValue.toFixed(2)}rem`;
  };

  // Стили для крестика: на мобильных (< 1024px) - по центру, на десктопе - справа
  const closeButtonStyles = width < 1024 
    ? { fill: '#fff', top: '10px', left: '50%', right: 'auto', transform: 'translateX(-50%)' }
    : { fill: '#fff', top: '10px', right: '10px' };

  const Item = ({ keyflag, filepath, styleObj, isImage }) => {
    if (isImage) {
      // Статичное изображение без кнопки
      return (
        <div className={`bg-black relative`}>
          <div className={`before:relative before:pt-[100%] before:inline-block before:content-[''] bg-cover before:w-1 before:h-0 relative`} style={styleObj}></div>
        </div>
      );
    }
    
    // Видео с кнопкой "Смотреть"
    return (
      <button className={`z-30 cursor-pointer bg-black relative`} onClick={() => {
        onOpenVideo(filepath);
      }}>
        {/* Видео кнопка с превью */}
        <div className={`before:relative before:pt-[100%] before:inline-block before:content-[''] bg-cover before:w-1 before:h-0 relative `} style={styleObj}>
          <div className={`absolute top-0 left-0 grid justify-center items-end text-center w-full h-full`}>
            <div className={`mb-[10%] lg:mb-[20%] flex flex-col justify-around items-center mix-blend-difference`}>
              <span className={`text-white font-bold tracking-[0.1em] border border-white rounded-full text-sm pt-0.5 px-3 uppercase`}>Смотреть</span>
            </div>
          </div>
        </div>
      </button>
    );
  }
  return (<>
    <GatsbySeo
      title={pageContext.title}
      description={pageContext.descr}
      canonical={`https://highlightsjewelry.ru/${pageContext.slug}`}
      openGraph={{
        url: `https://highlightsjewelry.ru/${pageContext.slug}`,
        images: [{
          url: `https://highlightsjewelry.ru/images/${pageContext.slug}.jpg`,
          width: 720,
          height: 720,
          alt: pageContext.descr,
        }],
      }} />
    
    {/* Modal с видеоплеером */}
    <Modal
      open={videoOpen}
      onClose={onCloseVideo}
      center
      closeOnOverlayClick={false}
      classNames={{
        overlay: 'react-responsive-modal-overlay',
        modalContainer: 'react-responsive-modal-container',
        modal: 'react-responsive-modal-modal',
        closeButton: 'react-responsive-modal-closeButton'
      }}
      styles={{
        overlay: { backgroundColor: 'rgba(0, 0, 0, 0.9)' },
        modal: { background: '#000', maxWidth: '100%', padding: 0, margin: 0, width: '100%' },
        closeButton: closeButtonStyles
      }}
    >
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <video
          style={{ width: '100%', height: '100%', maxHeight: '100vh', objectFit: 'contain', backgroundColor: '#000' }}
          controls
          autoPlay
          onEnded={onCloseVideo}
        >
          <source src={`${currentVideoFile}.mp4`} type="video/mp4" />
        </video>
      </div>
    </Modal>

    <div className={`bg-black w-full h-screen`}>
      <div className={`lg:container lg:mx-auto `}>
        <div className={`w-full px-5 h-screen flex flex-col justify-between items-center bg-contain bg-center bg-no-repeat`} style={{ backgroundImage: `url('/images/${pageContext.slug}.jpg')` }}>
          <div className={`flex-1 flex flex-col justify-center items-center gap-8`}>
            <div className={`mb-6 pt-[22rem] lg:pt-0`}>
              <h1 className={`py-[0px] font-black text-[2.5rem] text-center text-white lg:text-[2.7rem] lg:pt-[31rem] uppercase opacity-75`}>{pageContext.title}</h1>
            </div>
          </div>
          
          <div style={{ paddingBottom: width >= 1024 ? '2.3rem' : '4rem' }}>
            <button 
              onClick={scrollToContent}
              className={`text-white uppercase font-bold text-base border border-white rounded-full pt-0.5 px-3 hover:bg-white hover:text-black transition-colors duration-300`}
            >
              Смотреть контент
            </button>
          </div>
        </div>
      </div>
    </div>
    <div className={`bg-white`}>
      <div className={`lg:container py-12 lg:mx-auto lg:py-20`}>
        <p className={`lg:text-xl px-5 lg:max-w-[1040px] lg:mx-auto text-sm uppercase text-center`}>{pageContext.descr}</p>
{/*         <p>&nbsp;</p>
        <p className={`lg:text-xl px-5 lg:max-w-[1040px] lg:mx-auto text-sm uppercase text-center`}>{pageContext.price}</p>
 */}      </div>
    </div>
    <div className={`bg-white md:bg-black`}>
      <div ref={contentGridRef} className={`grid md:last:pb-5 md:px-0 grid-cols-1 gap-0 md:gap-0 md:grid-cols-2 scroll-mt-20`}>
        {pageContext.works && pageContext.works.map((work, index) => {
          // Определяем расширение файла
          let ext = 'jpg'; // по умолчанию изображение
          const mediaType = pageContext.mediaType;
          const workExtensions = pageContext.workExtensions;
          
          // Логирование для отладки
          if (index === 0) {
            console.log('mediaType:', mediaType);
            console.log('workExtensions:', workExtensions);
            console.log('workExtensions is Array:', Array.isArray(workExtensions));
          }
          
          // Если указан общий тип медиа (не mixed)
          if (mediaType && mediaType !== 'mixed') {
            ext = mediaType;
          } 
          // Если это mixed и есть массив расширений
          else if (mediaType === 'mixed') {
            if (Array.isArray(workExtensions) && workExtensions[index]) {
              ext = workExtensions[index];
            } else if (workExtensions && workExtensions[index]) {
              // На случай если это объект из JSON
              ext = workExtensions[index];
            }
          }
          
          const isImage = ext === 'jpg';
          const filepath = `https://storage.yandexcloud.net/mustbevideos/j3d/HLv2.0/${pageContext.filepath}/${work}`;
          const posterUrl = `https://storage.yandexcloud.net/mustbevideos/j3d/HLv2.0/${pageContext.filepath}/screenshots/${work}.jpg`;
          
          return (
            <Item key={work} keyflag={work} filepath={filepath} styleObj={{ backgroundImage: `url('${posterUrl}')` }} isImage={isImage}></Item>
          )
        })}
      </div>
    </div>
    <div className={`bg-black`}>
      <div className={`lg:container lg:mx-auto px-5 text-slate-100`}>
        <div className={`grid grid-cols-1 gap-0 lg:gap-5 lg:grid-cols-2 pb-6 lg:pb-10`}>
          <div>
            <h3 className={`uppercase text-xl lg:text-2xl font-bold py-8 text-center`}>Описание</h3>
            <p className={`leading-normal text-sm lg:text-base text-left`}>{pageContext.longDescription}</p>
          </div>
          <div>
            <h3 className={`uppercase text-xl lg:text-2xl font-bold py-8 text-center`}>Что входит</h3>
            <div className={`leading-normal text-sm lg:text-base text-left`} dangerouslySetInnerHTML={{ __html: pageContext.whatIncludes.split('</br>').join('<br/>').replace(/● /g, '● ') }}></div>
          </div>
        </div>
      </div>
    </div>
  </>
  )
}

export default Product
