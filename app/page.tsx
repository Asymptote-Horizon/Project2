import {
  Categories,
  Features,
  FinalCta,
  Footer,
  Hero,
  HowItWorks,
  Intro,
  LandingHeader,
} from '@/components/landing/landing-sections'

export default function HomePage() {
  return (
    <>
      <LandingHeader />
      <main>
        <Hero />
        <Intro />
        <Features />
        <HowItWorks />
        <Categories />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
