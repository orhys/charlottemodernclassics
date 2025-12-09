import React, { FormEvent } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { route } from 'ziggy-js';

type Vehicle = {
    id: number;
    year: string | null;
    make: string;
    model: string;
    trim: string | null;
    nickname: string | null;
    status: string;
    mileage: number | null;
    purchase_date: string | null;
    primary_photo_url: string | null;
    notes: string | null;
};

type PageProps = {
    vehicle: Vehicle;
};

export default function Edit() {
    const { props } = usePage<PageProps>();
    const { vehicle } = props;

    const { data, setData, put, processing, errors } = useForm({
        year: vehicle.year ?? '',
        make: vehicle.make ?? '',
        model: vehicle.model ?? '',
        trim: vehicle.trim ?? '',
        nickname: vehicle.nickname ?? '',
        status: vehicle.status ?? 'owned',
        mileage: vehicle.mileage !== null ? vehicle.mileage.toString() : '',
        purchase_date: vehicle.purchase_date ?? '',
        primary_photo_url: vehicle.primary_photo_url ?? '',
        notes: vehicle.notes ?? '',
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        put(route('garage.update', vehicle.id));
    }

    return (
        <div className="min-h-screen bg-stone-900 text-orange-50">
            <Head title="Edit Vehicle" />

            <div className="max-w-3xl mx-auto px-4 py-10 space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-black tracking-tight">Edit Vehicle</h1>
                        <p className="text-xs text-stone-400 mt-1">
                            Update details for this garage entry.
                        </p>
                    </div>

                    <Link
                        href={route('garage.show', vehicle.id)}
                        className="text-sm text-stone-300 hover:text-orange-200"
                    >
                        Back to details
                    </Link>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                            <label className="block text-xs font-semibold mb-1">Year</label>
                            <input
                                type="text"
                                value={data.year}
                                onChange={(e) => setData('year', e.target.value)}
                                className="w-full rounded-lg bg-stone-800 border border-stone-700 px-3 py-2 text-sm"
                            />
                            {errors.year && (
                                <p className="text-xs text-red-400 mt-1">{errors.year}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-semibold mb-1">Make</label>
                            <input
                                type="text"
                                value={data.make}
                                onChange={(e) => setData('make', e.target.value)}
                                className="w-full rounded-lg bg-stone-800 border border-stone-700 px-3 py-2 text-sm"
                            />
                            {errors.make && (
                                <p className="text-xs text-red-400 mt-1">{errors.make}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-semibold mb-1">Model</label>
                            <input
                                type="text"
                                value={data.model}
                                onChange={(e) => setData('model', e.target.value)}
                                className="w-full rounded-lg bg-stone-800 border border-stone-700 px-3 py-2 text-sm"
                            />
                            {errors.model && (
                                <p className="text-xs text-red-400 mt-1">{errors.model}</p>
                            )}
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-xs font-semibold mb-1">Trim</label>
                            <input
                                type="text"
                                value={data.trim}
                                onChange={(e) => setData('trim', e.target.value)}
                                className="w-full rounded-lg bg-stone-800 border border-stone-700 px-3 py-2 text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold mb-1">Nickname</label>
                            <input
                                type="text"
                                value={data.nickname}
                                onChange={(e) => setData('nickname', e.target.value)}
                                className="w-full rounded-lg bg-stone-800 border border-stone-700 px-3 py-2 text-sm"
                            />
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                            <label className="block text-xs font-semibold mb-1">Status</label>
                            <select
                                value={data.status}
                                onChange={(e) => setData('status', e.target.value)}
                                className="w-full rounded-lg bg-stone-800 border border-stone-700 px-3 py-2 text-sm"
                            >
                                <option value="owned">Owned</option>
                                <option value="sold">Sold</option>
                                <option value="researching">Researching</option>
                                <option value="looking_to_buy">Looking to buy</option>
                            </select>
                            {errors.status && (
                                <p className="text-xs text-red-400 mt-1">{errors.status}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-semibold mb-1">Mileage</label>
                            <input
                                type="number"
                                value={data.mileage}
                                onChange={(e) => setData('mileage', e.target.value)}
                                className="w-full rounded-lg bg-stone-800 border border-stone-700 px-3 py-2 text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold mb-1">Purchase Date</label>
                            <input
                                type="date"
                                value={data.purchase_date}
                                onChange={(e) => setData('purchase_date', e.target.value)}
                                className="w-full rounded-lg bg-stone-800 border border-stone-700 px-3 py-2 text-sm"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold mb-1">Primary Photo URL</label>
                        <input
                            type="url"
                            value={data.primary_photo_url}
                            onChange={(e) => setData('primary_photo_url', e.target.value)}
                            className="w-full rounded-lg bg-stone-800 border border-stone-700 px-3 py-2 text-sm"
                            placeholder="https://…"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold mb-1">Notes</label>
                        <textarea
                            value={data.notes}
                            onChange={(e) => setData('notes', e.target.value)}
                            className="w-full rounded-lg bg-stone-800 border border-stone-700 px-3 py-2 text-sm min-h-[120px]"
                        />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-4">
                        <Link
                            href={route('garage.show', vehicle.id)}
                            className="text-sm text-stone-300 hover:text-orange-200"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center rounded-full px-5 py-2 text-sm font-semibold bg-orange-500 hover:bg-orange-400 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
