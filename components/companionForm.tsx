"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import * as z from "zod"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    InputGroup,
    InputGroupAddon,
    InputGroupText,
    InputGroupTextarea,
} from "@/components/ui/input-group"

import { Button } from "./ui/button"
import { constants } from "buffer"
import { subjects } from "@/constants"
import { Textarea } from "./ui/textarea"
import { createCompanion } from "@/lib/actions/companion.actions"
import { redirect } from "next/navigation"

const formSchema = z.object({
    name: z
        .string()
        .min(1, { message: "Companion is required." }),
    subject: z
        .string()
        .min(1, { message: "Subject is required." }),
    topic: z
        .string()
        .min(1, { message: "Topic is required." }),
    voice: z
        .string()
        .min(1, { message: "Voice is required." }),
    style: z
        .string()
        .min(1, { message: "Style is required." }),
    duration: z
        .coerce.number()
        .min(1, { message: "Duration is required." }),

})

const CompanionForm = () => {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            subject: '',
            topic: '',
            voice: '',
            style: '',
            duration: 15


        },
    })

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        console.log("Submitting form data:", data);
        const companion = await createCompanion(data);
        if(companion) {
            redirect(`/companions/${companion.id}`);
        }else{
            console.log("Error creating companion");
            redirect('/');
        }
    }
    return (
        <Card>
            
            <CardContent>
                <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <Controller
                            name="name"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="form-rhf-demo-title">
                                        Companion Name
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="form-rhf-demo-title"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Enter companion name"
                                        autoComplete="off"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="subject"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel htmlFor="form-country">Country</FieldLabel>
                                    <Select
                                        defaultValue={field.value}
                                        onValueChange={field.onChange}
                                        value={field.value}
                                    >
                                        <SelectTrigger className="input capitalize">
                                            <SelectValue placeholder="Select The Subject" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {subjects.map((subject) => (
                                                <SelectItem
                                                    key={subject} value={subject} className="capitalize">
                                                    {subject}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </Field>
                            )}
                        />
                        <Controller
                            name="topic"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="form-rhf-demo-title">
                                        What should the companion help with
                                    </FieldLabel>
                                    <Textarea
                                        {...field}
                                        id="form-rhf-demo-title"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Ex. derevatives, integrals"
                                        autoComplete="off"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="voice"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel htmlFor="form-country">Voice</FieldLabel>
                                    <Select
                                        defaultValue={field.value}
                                        onValueChange={field.onChange}
                                        value={field.value}
                                    >
                                        <SelectTrigger className="input">
                                            <SelectValue placeholder="Select The Voice" />
                                        </SelectTrigger>
                                        <SelectContent>

                                            <SelectItem
                                                value="male" className="capitalize">
                                                Male
                                            </SelectItem>
                                            <SelectItem
                                                value="female" className="capitalize">
                                                Female
                                            </SelectItem>

                                        </SelectContent>
                                    </Select>
                                </Field>
                            )}
                        />
                        <Controller
                            name="style"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel htmlFor="form-country">Style</FieldLabel>
                                    <Select
                                        defaultValue={field.value}
                                        onValueChange={field.onChange}
                                        value={field.value}
                                    >
                                        <SelectTrigger className="input">
                                            <SelectValue placeholder="Select The Style" />
                                        </SelectTrigger>
                                        <SelectContent>

                                            <SelectItem
                                                value="formal" className="capitalize">
                                                Formal
                                            </SelectItem>
                                            <SelectItem
                                                value="casual" className="capitalize">
                                                Casual
                                            </SelectItem>

                                        </SelectContent>
                                    </Select>
                                </Field>
                            )}
                        />
                        <Controller
                            name="duration"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="form-rhf-demo-title">
                                        Estimated session duration in minutes
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="form-rhf-demo-title"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="15"
                                        type="number"
                                        autoComplete="off"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                    </FieldGroup>
                </form>
            </CardContent>
            <CardFooter>
                <Field orientation="horizontal">
                    <Button type="submit" className="w-full cursor-pointer" form="form-rhf-demo">
                        Build Your Companion
                    </Button>
                </Field>
            </CardFooter>
        </Card>
    )
}

export default CompanionForm