"use client"

import { useActionState } from "react"
import { masukKelola } from "@/app/Kelola/actions"
import TombolKirim from "./TombolKirim"
import { Input } from "@base-ui/react"
import { Label } from "./ui/label"


export default function FormPin() {
    const [state, formAction] = useActionState(masukKelola, {});
    return(
        <form action={formAction} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="pin">PIN</Label>
                <Input id="pin" name="pin" type="password" placeholder="Masukkan PIN"/>
            </div>
            <TombolKirim teks="Masuk" />
            {state.error && <p className="text-sm text-aksen">{state.error}</p>}
        </form>
    );
}