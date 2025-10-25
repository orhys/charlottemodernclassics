import React, { useEffect, useState, JSX } from 'react'
import { useForm, usePage } from '@inertiajs/react'

type FormData = {
    email: string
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
    })

    const { flash } = usePage<PageProps>().props
    const [visible, setVisible] = useState(false)

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        post('/', {
            preserveScroll: true,
            onSuccess: () => {
                reset('email')
                setVisible(true) // trigger fade-in
            },
        })
    }

    // Trigger fade-in when success flash appears
    useEffect(() => {
        if (flash?.success) {
            setVisible(true)
            const timer = setTimeout(() => setVisible(false), 4000) // fade-out after 4 s
            return () => clearTimeout(timer)
        }
    }, [flash?.success])

    return (
        <div className="flex h-screen items-center justify-center bg-gray-800 px-4">
            <div className="w-full max-w-lg text-center">
                {flash?.success && visible ? (
                    // ✅ Animated success message
                    <div
                        className={`transition-opacity duration-700 ease-in-out ${
                            visible ? 'opacity-100' : 'opacity-0'
                        } rounded border border-green-300 bg-green-100 p-2 text-green-800 text-md font-normal`}
                    >
                        {flash.success}
                    </div>
                ) : (
                    // 📨 Form shown only when not successful
                    <form
                        onSubmit={handleSubmit}
                        className={`flex gap-x-4 justify-center transition-opacity duration-700 ease-in-out ${
                            visible ? 'opacity-0 pointer-events-none' : 'opacity-100'
                        }`}
                    >
                        <div className="flex-1 max-w-xs">
                            <label htmlFor="email-address" className="sr-only">
                                Email address
                            </label>
                            <input
                                id="email-address"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="min-w-0 w-full rounded-md bg-white/5 px-3.5 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                                pattern="^[^\s@]+@[^\s@]+\.[^\s@]{2,}$"  // rudimentary dot-TLD check
                                title="Please enter a valid email like name@example.com"
                                placeholder="you@example.com"
                                autoComplete="email"
                                required
                            />
                            {errors.email && (
                                <div className="mt-1 text-sm text-red-400">{errors.email}</div>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="flex-none rounded-md bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-60"
                        >
                            {processing ? 'Sending...' : 'Submit'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    )
}
