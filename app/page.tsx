import CompanionCard from '@/components/companionCard'
import CompanionsList from '@/components/companionsList'
import Cta from '@/components/cta'
import { Button } from '@/components/ui/button'
import { recentSessions } from '@/constants'
import { getAllCompanions, getRecentSessions, getUserBookmarkedCompanions } from '@/lib/actions/companion.actions'
import { getSubjectColor } from '@/lib/utils'
import React from 'react'

const Page = async () => {
  const companions = await getAllCompanions({limit: 3});
  const recentSessionCompanions = await getRecentSessions(10);
  const bookmarks = await getUserBookmarkedCompanions();
  return (
    <div>
      <h1>Popular Companions</h1>
      <section className="home-section">
        {companions.map((companion)=>(
          <CompanionCard 
          key={companion.id}
          {...companion}
          bookmarked={bookmarks.filter((val)=>val.companion_id===companion.id).length>0}
          color={getSubjectColor(companion.subject)}
        />
        ))}
        
        
      
      </section>
      <section className="home-section">
        <CompanionsList 
          title="Recently completed lessons"
          companions={recentSessionCompanions}
          classNames="w-2/3 max-lg:w-full"
        />
        <Cta />
      </section>
    </div>
  )
}

export default Page