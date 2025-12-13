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

            <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
                <div className="space-y-1">
                    <h1 className="text-2xl font-black tracking-tight">
                        {owner.name}&rsquo;s Garage
                    </h1>
                    <p className="text-sm text-stone-400">
                        A collection of owned, sold, and future vehicles.
                    </p>
                </div>

                {vehicles.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-stone-700 p-8 text-center text-stone-400">
                        No vehicles yet.
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {vehicles.map((v) => (
                            <Link
                                key={v.id}
                                href={`/garage/${owner.garage_slug}/vehicles/${v.id}`}
                                className="group rounded-2xl overflow-hidden border border-stone-800 bg-stone-950/70 hover:border-orange-400/60 transition"
                            >
                                <div className="aspect-[4/3] bg-stone-900">
                                    {v.primary_photo_url ? (
                                        <img
                                            src={v.primary_photo_url}
                                            alt={`${v.make} ${v.model}`}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-xs uppercase tracking-widest text-stone-600">
                                            No image
                                        </div>
                                    )}
                                </div>

                                <div className="p-4">
                                    <h2 className="font-semibold text-sm">
                                        {v.year && <span>{v.year} </span>}
                                        {v.make} {v.model}
                                    </h2>
                                    {v.nickname && (
                                        <p className="text-xs italic text-stone-400 mt-1">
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
