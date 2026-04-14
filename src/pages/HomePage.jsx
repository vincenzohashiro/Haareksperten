import Hero         from '../components/Hero'
import PainPoints   from '../components/PainPoints'
import Method       from '../components/Method'
import CtaBanner    from '../components/CtaBanner'
import BeforeAfter  from '../components/BeforeAfter'
import Process      from '../components/Process'
import Expertise    from '../components/Expertise'
import Testimonials from '../components/Testimonials'
import ContactForm  from '../components/ContactForm'

function scrollTo(href) {
  const el = document.querySelector(href)
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' })
}

export default function HomePage() {
  return (
    <main>
      <Hero         onCtaClick={scrollTo} />
      <PainPoints   />
      <Method       />
      <CtaBanner    onCtaClick={scrollTo} />
      <BeforeAfter  />
      <Process      onCtaClick={scrollTo} />
      <Expertise    />
      <Testimonials />
      <ContactForm  />
    </main>
  )
}
