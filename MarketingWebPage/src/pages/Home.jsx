import CtaBand from '../components/CtaBand'
import GrowPresence from '../components/GrowPresence'
import Hero from '../components/Hero'
import ServicesPreview from '../components/ServicesPreview'
import usePageTitle from '../hooks/usePageTitle'

export default function Home() {
  usePageTitle()
  return (
    // hero + "Grow your presence." read as one continuous hero block
    <div className="animate-fade bg-navy-950">
      <Hero />
      <GrowPresence />
      <ServicesPreview />
      <div className="container-x pb-[90px] pt-12">
        <CtaBand text="Tell us about your project and we'll get back to you with a plan and a quote." />
      </div>
    </div>
  )
}
