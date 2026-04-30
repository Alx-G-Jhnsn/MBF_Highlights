import * as React from 'react'
import useWindowSize from '../utils/useWindowSize'

const ScrollToTop = () => {
  const { width } = useWindowSize();
  const [isVisible, setIsVisible] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const [isScrolling, setIsScrolling] = React.useState(false);

  const checkVisibility = React.useCallback(() => {
    if (typeof window !== 'undefined') {
      setIsVisible(window.scrollY > 300);
      if (window.scrollY === 0) {
        setIsScrolling(false);
      }
    }
  }, []);

  const handleScroll = React.useCallback(() => {
    checkVisibility();
  }, [checkVisibility]);

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      setIsScrolling(true);
      const startY = window.scrollY;
      const startTime = Date.now();
      const duration = 1000; // 1 секунда

      const easeInOutQuad = (t) => {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      };

      const scroll = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = easeInOutQuad(progress);
        
        window.scrollTo(0, startY * (1 - easeProgress));

        if (progress < 1) {
          requestAnimationFrame(scroll);
        } else {
          // Убеждаемся что скролл завершен и проверяем видимость
          window.scrollTo(0, 0);
          setTimeout(() => {
            checkVisibility();
          }, 50);
        }
      };

      requestAnimationFrame(scroll);
    }
  };

  React.useEffect(() => {
    // Проверяем видимость при монтировании
    checkVisibility();
    
    window.addEventListener('scroll', handleScroll);
    // Также проверяем периодически, чтобы убедиться состояние актуально
    const interval = setInterval(checkVisibility, 500);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, [handleScroll, checkVisibility]);

  if (!isVisible) {
    return null;
  }

  const isDesktop = width >= 1024;
  const isMobile = width < 1024;

  // Определяем прозрачность в зависимости от версии и состояния
  let opacityClass = '';
  if (isDesktop) {
    opacityClass = isHovered ? 'opacity-100' : 'opacity-20';
  } else if (isMobile) {
    opacityClass = isScrolling ? 'opacity-100' : 'opacity-20';
  }

  return (
    <button
      onClick={scrollToTop}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`fixed rounded-lg bg-black border-0 cursor-pointer transition-opacity duration-300 z-40 flex items-center justify-center ${
        isDesktop
          ? `w-10 h-10 bottom-[65px] right-[35px] ${opacityClass}`
          : `w-[52px] h-[52px] bottom-[9.5rem] right-5 ${opacityClass}`
      }`}
      aria-label="Scroll to top"
    >
      <svg
        width="31"
        height="31"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    </button>
  );
};

export default ScrollToTop;
