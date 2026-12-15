
import { Form, Head, Link } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    return (
        <>
            <Head title="Sign In | Fragments of Time" />

            <main
                className="flex min-h-screen items-center justify-center bg-cover bg-center px-6 py-16 text-[#F2E8D5]"
                style={{
                    backgroundImage: "linear-gradient(rgba(25, 17, 12, 0.82), rgba(25, 17, 12, 0.92)), url('https://upload.wikimedia.org/wikipedia/commons/6/6a/Mona_Lisa.jpg')"
                }}
            >
                <section className="w-full max-w-md">
                    <header className="mb-8 text-center">
                        <Link
                            href="/"
                            className="font-serif text-2xl tracking-[0.2em] text-[#D6B779]"
                        >
                            FRAGMENTS OF TIME
                        </Link>

                        <p className="mt-4 text-sm tracking-[0.3em] text-[#C5AA82]">
                            A JOURNEY THROUGH THE AGES
                        </p>
                    </header>

                    <article className="border border-[#D6B779]/40 bg-[#211811]/95 p-8 shadow-2xl sm:p-10">
                        <header className="mb-8 text-center">
                            <p className="text-xs tracking-[0.3em] text-[#D6B779]">
                                WELCOME BACK
                            </p>

                            <h1 className="mt-3 font-serif text-4xl text-[#F2E8D5]">
                                Sign In
                            </h1>

                            <p className="mt-3 text-sm leading-6 text-[#C8B89E]">
                                Continue your journey through the world of art.
                            </p>
                        </header>

                        {status && (
                            <p className="mb-5 text-center text-sm text-[#D6B779]">
                                {status}
                            </p>
                        )}

                        <Form
                            {...store.form()}
                            resetOnSuccess={['password']}
                            className="flex flex-col gap-6"
                        >
                            {({ processing, errors }) => (
                                <section className="grid gap-6">
                                    <fieldset className="grid gap-2">
                                        <Label htmlFor="email" className="text-[#E8D9C1]">
                                            Email Address
                                        </Label>

                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            autoFocus
                                            tabIndex={1}
                                            autoComplete="email"
                                            placeholder="email@example.com"
                                            className="border-[#A98A5B]/50 bg-[#302219] text-[#F2E8D5] placeholder:text-[#A99980]"
                                        />

                                        <InputError message={errors.email} />
                                    </fieldset>

                                    <fieldset className="grid gap-2">
                                        <header className="flex items-center justify-between">
                                            <Label htmlFor="password" className="text-[#E8D9C1]">
                                                Password
                                            </Label>

                                            {canResetPassword && (
                                                <TextLink
                                                    href={request()}
                                                    className="text-xs text-[#D6B779] hover:text-[#F2E8D5]"
                                                    tabIndex={5}
                                                >
                                                    Forgot password?
                                                </TextLink>
                                            )}
                                        </header>

                                        <PasswordInput
                                            id="password"
                                            name="password"
                                            required
                                            tabIndex={2}
                                            autoComplete="current-password"
                                            placeholder="Enter your password"
                                        />

                                        <InputError message={errors.password} />
                                    </fieldset>

                                    <label className="flex items-center gap-3 text-sm text-[#C8B89E]">
                                        <Checkbox
                                            id="remember"
                                            name="remember"
                                            tabIndex={3}
                                        />
                                        Remember me
                                    </label>

                                    <Button
                                        type="submit"
                                        className="mt-2 w-full border border-[#D6B779] bg-[#8A633B] py-6 tracking-[0.2em] text-[#FFF8EA] hover:bg-[#D6B779] hover:text-[#211811]"
                                        tabIndex={4}
                                        disabled={processing}
                                        data-test="login-button"
                                    >
                                        {processing && <Spinner />}
                                        SIGN IN
                                    </Button>
                                </section>
                            )}
                        </Form>

                        <footer className="mt-8 border-t border-[#A98A5B]/30 pt-6 text-center text-sm text-[#C8B89E]">
                            Don't have an account?{' '}
                            <TextLink
                                href={register()}
                                className="text-[#D6B779] hover:text-[#F2E8D5]"
                            >
                                Create an account
                            </TextLink>
                        </footer>
                    </article>

                    <footer className="mt-8 text-center">
                        <Link
                            href="/"
                            className="text-xs tracking-widest text-[#C8B89E] hover:text-[#D6B779]"
                        >
                            ← BACK TO HOME
                        </Link>
                    </footer>
                </section>
            </main>
        </>
    );
}

Login.layout = {
    title: 'Sign In',
    description: 'Enter your email and password to continue.',
};
