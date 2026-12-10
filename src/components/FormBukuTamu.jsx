"use client";

import { useActionState } from "react";
import { toast } from "sonner";
import { kirimPesan } from "@/app/actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import TombolKirim from "@/components/TombolKirim";

export default function FormBukuTamu() {
    async function kirimDanBeriTahu(stateSebelum, formData) {
        const hasil = await kirimPesan(stateSebelum, formData);
        if (hasil.berhasil) {
            toast.success(hasil.berhasil);
        }
        return hasil;
    }

    const [state, formAction] = useActionState(kirimDanBeriTahu, {});

    return (
        <form action={formAction} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="nama">Nama</Label>
                <Input
                    id="nama"
                    name="nama"
                    defaultValue={state.nama}
                    placeholder="Contoh: Muhammad Aiko Anail Adi"
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="pesan">Pesan</Label>
                <Textarea
                    id="pesan"
                    name="pesan"
                    rows={4}
                    maxLength={300}
                    defaultValue={state.pesan}
                    placeholder="Tulis kesan atau sapaanmu"
                />
            </div>
            <TombolKirim teks="Kirim Pesan" />
            {state.error && <p className="text-sm text-aksen">{state.error}</p>}
            {state.berhasil && (
                <p className="text-sm font-medium text-primary">{state.berhasil}</p>
            )}
        </form>
    );
}
