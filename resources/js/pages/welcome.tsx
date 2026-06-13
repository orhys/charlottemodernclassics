import React, { useEffect, useState, JSX } from 'react'
import { useForm, usePage } from '@inertiajs/react'

type FormData = {
    email: string
    consent: boolean
}

type PageProps = {
    flash?: {
        success?: string
        error?: string
    }
}

export default function Welcome(): JSX.Element {
    const { data, setData, post, processing, errors, reset } = useForm<FormData>({
        email: '',
        consent: false,
    })

    const { flash } = usePage<PageProps>().props
    const [visible, setVisible] = useState(false)

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!data.consent) {
            alert('Please agree to receive emails before signing up.')
            return
        }

        post('/', {
            preserveScroll: true,
            onSuccess: () => {
                reset('email', 'consent')
                setVisible(true) // trigger fade-in
            },
        })
    }

    // Trigger fade-in when success flash appears
    useEffect(() => {
        if (!flash?.success) return

        const raf = requestAnimationFrame(() => setVisible(true)) // defer so the fade-in transition runs
        const timer = setTimeout(() => setVisible(false), 4000) // fade-out after 4 s
        return () => {
            cancelAnimationFrame(raf)
            clearTimeout(timer)
        }
    }, [flash?.success])

    return (
        <div className="flex min-h-dvh items-center justify-center bg-linear-to-b from-stone-700 to-stone-900">
            <div className="mx-auto flex w-full max-w-md flex-col gap-8 px-4 sm:px-0 py-12 sm:py-16">
                <div className="flex justify-center">
                    <img
                        src="https://charlotte-modern-classics.s3.us-east-1.amazonaws.com/logo/cmc-logo-cream.png" // update path to your logo
                        alt="Charlotte Modern Classics Logo"
                        className="w-90"
                    />
                </div>
                <div className="space-y-3 text-center">
                    <p className="text-xl font-black text-orange-50">
                        Join Our Newsletter
                    </p>
                    <p className="text-sm font-normal text-orange-50/90 sm:text-base">
                        Be the first to hear about car meets, convoys, garage
                        nights, and track days. Plus handpicked listings and
                        build spotlights.
                    </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-stone-950/40 p-5 shadow-lg">
                    <div className="w-full text-center">
                        {flash?.success && visible ? (
                            // ✅ Animated success message
                            <div
                                className={`transition-opacity duration-700 ease-in-out ${
                                    visible ? 'opacity-100' : 'opacity-0'
                                } text-md rounded border border-green-300 bg-green-100 p-2 font-normal text-green-800`}
                            >
                                {flash.success}
                            </div>
                        ) : (
                            // 📨 Form shown only when not successful
                            <form
                                onSubmit={handleSubmit}
                                className={`flex flex-col justify-center gap-4 transition-opacity duration-700 ease-in-out ${
                                    visible
                                        ? 'pointer-events-none opacity-0'
                                        : 'opacity-100'
                                }`}
                            >
                                <div className="flex flex-col gap-3 sm:flex-row">
                                    <div className="flex-1">
                                        <label
                                            htmlFor="email-address"
                                            className="sr-only"
                                        >
                                            Email address
                                        </label>
                                        <input
                                            id="email-address"
                                            type="email"
                                            value={data.email}
                                            onChange={(e) =>
                                                setData('email', e.target.value)
                                            }
                                            className="w-full min-w-0 rounded-md bg-white/5 px-3.5 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-orange-50 focus:outline-2 focus:-outline-offset-2 focus:outline-stone-800 sm:text-sm/6"
                                            pattern="^[^\s@]+@[^\s@]+\.[^\s@]{2,}$" // rudimentary dot-TLD check
                                            title="Please enter a valid email like name@example.com"
                                            placeholder="you@example.com"
                                            autoComplete="email"
                                            required
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full flex-none rounded-md bg-stone-700 px-3.5 py-2.5 text-sm font-semibold text-orange-50 shadow-xs hover:bg-stone-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-60 sm:w-auto"
                                    >
                                        {processing ? 'Sending...' : 'Sign Up'}
                                    </button>
                                </div>

                                <div className="flex items-start gap-2 text-left">
                                    <input
                                        id="consent"
                                        type="checkbox"
                                        checked={data.consent}
                                        onChange={(e) =>
                                            setData('consent', e.target.checked)
                                        }
                                        className="h-4 w-4 rounded bg-stone-100 text-orange-50 border-stone-400 focus:ring-stone-500 focus:ring-2 dark:focus:ring-stone-600 dark:ring-offset-stone-800  dark:bg-stone-700 dark:border-stone-600"
                                        required
                                    />
                                    <label
                                        htmlFor="consent"
                                        className="text-xs text-orange-50 leading-snug"
                                    >
                                        I agree to receive emails from Charlotte Modern Classics.
                                    </label>
                                </div>

                                {errors.email && (
                                    <div className="mt-1 text-sm text-red-400">
                                        {errors.email}
                                    </div>
                                )}
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
