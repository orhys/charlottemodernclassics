import React from "react";
import { Head, Link, usePage } from "@inertiajs/react";

type Vehicle = {
    id: number;
    year: string | null;
    make: string;
    model: string;
    nickname?: string | null;
    primary_photo_url?: string | null;
};

type PageProps = {
    owner: {
        name: string;
        garage_slug: string;
    };
    vehicles: Vehicle[];
};

export default function PublicGarageIndex() {
    const { owner, vehicles } = usePage<PageProps>().props;

    return (
        <div className="min-h-screen bg-stone-900 text-orange-50">
            <Head title={`${owner.name}'s Garage`} />

            <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:py-12">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="space-y-2">
                        <p className="text-[11px] uppercase tracking-[0.3em] text-stone-500">
                            Public Garage
                        </p>
                        <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
                            {owner.name}&rsquo;s Garage
                        </h1>
                        <p className="text-sm text-stone-400">
                            A collection of owned, sold, and future vehicles.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="rounded-full border border-stone-700 bg-stone-950/60 px-3 py-1 text-xs text-stone-300">
                            {vehicles.length} vehicle{vehicles.length === 1 ? "" : "s"}
                        </div>
                        <div className="rounded-full border border-stone-700 bg-stone-950/60 px-3 py-1 text-xs text-stone-300">
                            Updated live
                        </div>
                    </div>
                </div>

                {vehicles.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-stone-700 bg-stone-950/40 p-8 text-center text-stone-400">
                        No vehicles yet.
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {vehicles.map((v) => (
                            <Link
                                key={v.id}
                                href={`/garage/${owner.garage_slug}/vehicles/${v.id}`}
                                className="group overflow-hidden rounded-2xl border border-stone-800 bg-stone-950/70 transition hover:border-orange-400/60"
                            >
                                <div className="relative aspect-[4/3] bg-stone-900">
                                    {v.primary_photo_url ? (
                                        <img
                                            src={v.primary_photo_url}
                                            alt={`${v.make} ${v.model}`}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-xs uppercase tracking-widest text-stone-600">
                                            No image
                                        </div>
                                    )}
                                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-stone-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                                </div>

                                <div className="p-4">
                                    <h2 className="text-sm font-semibold">
                                        {v.year && <span>{v.year} </span>}
                                        {v.make} {v.model}
                                    </h2>
                                    {v.nickname && (
                                        <p className="mt-1 text-xs italic text-stone-400">
                                            “{v.nickname}”
                                        </p>
                                    )}
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
