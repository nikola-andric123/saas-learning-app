'use client';
import Image from 'next/image';
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'


const SearchInput = () => {
    const pathname = usePathname();
    const router = useRouter();
    const searchParams = useSearchParams();
    const query = searchParams.get('topic') || '';
    const { replace } = useRouter();

    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            const params = new URLSearchParams();
            if (searchQuery) {
                params.set('topic', searchQuery);
            } else {
                params.delete('topic');
            }
            replace(`${pathname}?${params.toString()}`);
        }, 500);
        return () => clearTimeout(delayDebounceFn);
    }, [searchQuery, router, replace]);
    return (
        <div className='relative border border-black rounded-lg items-center flex gap-2 px-2 py-1 h-fit'>
            <Image src="/icons/search.svg" alt="Search Icon" width={15} height={15} />
            <input
                type="text"
                placeholder='Search companions...'
                className='outline-none'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
    )
}

export default SearchInput