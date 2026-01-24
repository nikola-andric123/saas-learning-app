'use client';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";
import { subjects } from "@/constants";
import { usePathname, useRouter, useSearchParams } from "next/navigation";


const SubjectFilter = () => {
    const [selectedSubject, setSelectedSubject] = useState('');
    const pathname = usePathname();
    const router = useRouter();
    const searchParams = useSearchParams();

    const { replace } = useRouter();

    useEffect(() => {
        const params = new URLSearchParams();
        console.log("Selected subject changed:", selectedSubject);
        if (selectedSubject !== 'all') {           
            params.set("subject", selectedSubject);           
        } else {
            params.delete("subject");
        }
        replace(`${pathname}?${params.toString()}`);
        }, [selectedSubject]);
    return (
        <div>
            <Select onValueChange={(value) => setSelectedSubject(value)}>
                <SelectTrigger className="w-full max-w-48">
                    <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Subject</SelectLabel>
                        <SelectItem value="all">All Subjects</SelectItem>
                        {subjects.map((subject) => (
                            <SelectItem key={subject} value={subject}>
                                {subject}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
    )
}

export default SubjectFilter