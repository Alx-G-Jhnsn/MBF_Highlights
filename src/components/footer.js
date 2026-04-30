import { Link } from 'gatsby'
import * as React from 'react'
const Footer = ({ loc }) => {
  return (<>
    <footer className={`bg-white py-8 lg:py-2`}>
      {loc.pathname !== `/contacts` ? <div className={`lg:container pb-10 lg:mx-auto lg:py-10 text-center mb-4 md:mb-0`}>
        <Link to={`/contacts`} className={`text-black uppercase font-bold text-base border border-black rounded-full pt-0.5 px-3`}>Запросить тест</Link>
      </div> : <></>}
      <div className={`px-5`}>
        <div className={`lg:container lg:mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr] items-start lg:items-center`}>
        <div className={`pb-2 lg:hidden`}>
          <div className='flex flex-row items-center'>
{/*             <a href={'https://instagram.com/mustbefamily'} target={`_blank`} className={`h-[19px]`}>
              <img alt={`instagram`} src={`/images/instagram.jpg`} type={`image/jpg`} width={`19`} height={`19`} />
            </a>
 */}            <a href={'https://youtube.com/c/mustbefamily'} target={`_blank`} className={`h-[15px] ml-3 scale-110 hidden`}>
              <img alt={`youtube`} src={`/images/youtube.jpg`} type={`image/jpg`} width={`22`} height={`15`} />
            </a>
            <a href={'https://vk.com/mustbefamily'} target={`_blank`} className={`h-[15px] ml-3 mt-[3px] scale-[1.15] hidden`}>
              <img alt={`vk`} src={`/images/vk.jpg`} type={`image/jpg`} width={`22`} height={`15`} />
            </a>
          </div>
        </div>
        <div className={`text-center col-span-2 md:col-[1_/_3] pt-4 md:pt-0 row-start-2 md:row-auto lg:hidden`}>
          {new Date().getFullYear()} <span className={`relative -top-0.5`}>&copy;</span> Must Be Family. Все права защищены
        </div>
        <div className={`col-span-2 md:col-span-1 text-center md:text-right row-start-1 md:row-auto lg:hidden`}>
          <div>
            <a href={`/cookie-policy`} target={`_blank`} className={`uppercase text-sm`}>Мы используем куки</a>
            <br />
            <a href={`/privacy-policy`} target={`_blank`} className={`uppercase text-sm inline-block leading-3`}>Политика конфиденциальности</a>
          </div>
        </div>
      </div>
      </div>
      <div className={`px-5 hidden lg:block`}>
        <div className={`lg:container lg:mx-auto grid grid-cols-3 items-center pt-4`}>
          <div></div>
          <div className={`text-center`}>
            {new Date().getFullYear()} <span className={`relative -top-0.5`}>&copy;</span> Must Be Family. Все права защищены
          </div>
          <div className={`text-right`}>
            <div>
              <a href={`/cookie-policy`} target={`_blank`} className={`uppercase text-sm`}>Мы используем куки</a>
              <br />
              <a href={`/privacy-policy`} target={`_blank`} className={`uppercase text-sm inline-block leading-3`}>Политика конфиденциальности</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </>
  )
}
export default Footer
