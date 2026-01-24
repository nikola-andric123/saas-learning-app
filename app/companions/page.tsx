import CompanionCard from "@/components/companionCard";
import SearchInput from "@/components/searchInput";
import SubjectFilter from "@/components/subjectFilter";
import { getAllCompanions, getUserBookmarkedCompanions } from "@/lib/actions/companion.actions";
import { getSubjectColor } from "@/lib/utils";

const CompanionsLibrary = async ({searchParams}:SearchParams) => {
    const filters = await searchParams;
    const subject = filters.subject || '';
    const topic = filters.topic || '';

    const companions = await getAllCompanions({subject,topic});
    const bookmarks = await getUserBookmarkedCompanions();
  return (
    <main>
        <section className="flex justify-between gap-4 max-sm:flex-col">
            <h1>Companions Library</h1>
            <div className="flex gap-4">
                <SearchInput />
                <SubjectFilter />
            </div>
        </section>
        <section className="companions-grid">
            {companions.map((companion)=>(
                <CompanionCard key={companion.id} {...companion} 
                bookmarked={bookmarks.filter((val)=>val.companion_id===companion.id).length>0}
                color={getSubjectColor(companion.subject)}/>
            ))}
        </section>
    </main>
  )
}

export default CompanionsLibrary