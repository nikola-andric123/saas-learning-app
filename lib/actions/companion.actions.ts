'use server';
import { auth } from "@clerk/nextjs/server";
import { createSupabaseClient } from "../supabase";
import { data } from "react-router-dom";

export const createCompanion = async (formData:CreateCompanion) => {
    const {userId: author} = await auth();
    const supabase = createSupabaseClient();

    const {data, error} = await supabase
        .from('companions')
        .insert({
            ...formData,
            author
        })
        .select();
    if (error) {
        throw new Error(error.message);
    }
    return data[0];
}