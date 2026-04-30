import * as React from "react"
import { GatsbySeo } from "gatsby-plugin-next-seo"

const ContactsPage = () => {
  return (<>
    <GatsbySeo
      title={`Контакты`}
      description={`todo: description`}
      canonical={`https://3djew.mustbefamily.com/contacts`}
      openGraph={{
        url: 'https://3djew.mustbefamily.com/contacts',
      }} />
    <div className={`bg-black text-white px-5 w-full min-h-screen flex flex-col justify-center items-center py-20`}>
      <div className={`w-full lg:pl-[2.2rem]`}>
        <div className={`uppercase text-center lg:text-left`}>
          <h1 className={`text-2xl lg:text-4xl font-bold mb-4 lg:mb-5`}>Напишите нам</h1>
          <hr className={`hidden lg:block my-5 w-48 border-none h-px text-gray-400 bg-gray-400`} />
          <p className={`uppercase font-thin text-lg lg:text-2xl mb-16`}>Чтобы увидеть как могут выглядеть ваши украшения</p>
          <div className={`space-y-6 text-lg lg:text-2xl font-thin text-left`}>
            <p className={`uppercase`}>
              <span className={`font-bold block lg:inline lg:pr-8`}>EMAIL</span>
              <a target={`_blank`} className={`underline`} href={`mailto:highlightsjewelry@yandex.com`}>highlightsjewelry@yandex.com</a>
            </p>
            <p className={`uppercase`}>
              <span className={`font-bold block lg:inline lg:pr-8`}>TELEGRAM</span>
              <a target={`_blank`} className={`underline`} href={`https://t.me/highlightsjewelry`}>@highlightsjewelry</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </>)
}

export default ContactsPage
