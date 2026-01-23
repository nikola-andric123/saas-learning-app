import CompanionCard from '@/components/companionCard'
import CompanionsList from '@/components/companionsList'
import Cta from '@/components/cta'
import { Button } from '@/components/ui/button'
import { recentSessions } from '@/constants'
import React from 'react'

const Page = () => {
  return (
    <div>
      <h1>Popular Companions</h1>
      <section className="home-section">
        <CompanionCard 
          id="123"
          name="Math Tutor"
          topic="Mathematics"
          subject="Algebra"
          duration={45}
          color="#ffda6e"
        />
        <CompanionCard 
          id="456"
          name="Countsy the Number Wizard"
          topic="Topic: Derivatives & Integrals"
          subject="science"
          duration={45}
          color="#e5d0ff"
        />
        <CompanionCard 
          id="789"
          name="Verba the Vocabulary Builder"
          topic="Topic: English Literature "
          subject="English Literature"
          duration={30}
          color="#BDE7FF"
        />
      
      </section>
      <section className="home-section">
        <CompanionsList 
          title="Recently completed lessons"
          companions={recentSessions}
          classNames="w-2/3 max-lg:w-full"
        />
        <Cta />
      </section>
    </div>
  )
}

export default Page