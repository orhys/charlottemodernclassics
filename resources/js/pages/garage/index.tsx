import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import {route} from 'ziggy-js';

interface Vehicle {
    id: number;
    year: string | null;
    make: string;
    model: string;
    nickname: string | null;
    status: string;
    primary_photo_url: string | null;
}

interface PageProps {
    vehicles: Vehicle[];
}

export default function Index() {
    const { props } = usePage<PageProps>();
    const { vehicles } = props;

    return (
        <div className="min-h-screen bg-stone-900 text-orange-50">
            <Head title="My Garage" />

            <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-black tracking-tight">My Garage</h1>
                        <p className="text-sm text-stone-300">
                            Document your rides — owned, sold, or still hunting.
                        </p>
                    </div>

                    <Link
                        href={route('garage.create')}
                        className="inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold bg-orange-500 hover:bg-orange-400 transition"
                    >
                        + Add Vehicle
                    </Link>
                </div>

                {vehicles.length === 0 ? (
                    <div className="border border-dashed border-stone-700 rounded-2xl p-8 text-center text-stone-300">
                        <p className="font-medium mb-2">No vehicles yet.</p>
                        <p className="text-sm mb-4">
                            Start by adding your first ride — past, present, or future.
                        </p>
                        <Link
                            href={route('garage.create')}
                            className="inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold bg-orange-500 hover:bg-orange-400 transition"
                        >
                            Add your first vehicle
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {vehicles.map((v) => (
                            <Link
                                key={v.id}
                                href={route('garage.show', v.id)}
                                className="group rounded-2xl bg-stone-800/80 border border-stone-700/80 overflow-hidden hover:border-orange-400/70 hover:-translate-y-1 transition transform"
                            >
                                <div className="aspect-[4/3] bg-stone-900">
                                    {v.primary_photo_url ? (
                                        <img
                                            src={v.primary_photo_url}
                                            alt={`${v.make} ${v.model}`}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-stone-500 text-xs tracking-wide uppercase">
                                            No photo yet
                                        </div>
                                    )}
                                </div>

                                <div className="p-4 space-y-1">
                                    <div className="flex items-center justify-between gap-2">
                                        <h2 className="font-semibold text-sm">
                                            {v.year && <span>{v.year} </span>}
                                            {v.make} {v.model}
                                        </h2>
                                        <span className="text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full bg-stone-900 text-stone-300">
                      {v.status.replace('_', ' ')}
                    </span>
                                    </div>

                                    {v.nickname && (
                                        <p className="text-xs italic text-stone-400">“{v.nickname}”</p>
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
