import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { login } from '@/routes';
import { store } from '@/routes/register';

type Props = {
    passwordRules: string;
};

export default function Register({ passwordRules }: Props) {
    return (
        <>
            <Head title="Create Account | Fragments of Time" />

            <main className="grid min-h-screen w-full grid-cols-1 bg-[#211811] lg:grid-cols-[40%_60%]">
                {/* LEFT PANEL:ARTWORK*/}
                <section
                    className="relative hidden min-h-screen bg-cover bg-center lg:flex"
                    style={{
                        backgroundImage:
                            "linear-gradient(to top, rgba(25,17,12,0.95), rgba(25,17,12,0.15)), url('/MonaLisa.jpg')",
                    }}
                >
                    <header className="absolute inset-0 flex flex-col justify-center p-12 xl:p-16">
                        <p className="mb-5 text-sm tracking-[0.4em] text-[#D6B779]">
                            THE BEAUTY OF ART THROUGH AGES
                        </p>

                        <h1 className="font-serif text-6xl leading-tight text-[#F2E8D5] xl:text-7xl">
                            Fragments of
                            <br />
                            Time
                        </h1>

                        <p className="mt-6 max-w-md text-base leading-8 text-[#E5D7C1]">
                            Discover the stories, movements, and masterpieces
                            that shaped the history of art.
                        </p>

                        <p className="mt-10 text-xs tracking-[0.3em] text-[#D6B779]">
                            EXPLORE. DISCOVER. APPRECIATE.
                        </p>
                    </header>
                </section>

                {/*RGHT PANEL: REGISTRATION*/}
                <section className="flex min-h-screen min-w-0 w-full items-center justify-center bg-[#211811] px-6 py-12 sm:px-10 lg:px-12 xl:px-16">
                    <article className="w-full max-w-lg">
                        <header className="mb-10">
                            <p className="mb-4 text-xs tracking-[0.35em] text-[#D6B779] lg:hidden">
                                FRAGMENTS OF TIME
                            </p>

                            <p className="mb-3 text-sm tracking-[0.25em] text-[#D6B779]">
                                JOIN OUR COLLECTION
                            </p>

                            <h2 className="font-serif text-4xl leading-tight text-[#F2E8D5] sm:text-5xl">
                                Create Your Account
                            </h2>

                            <p className="mt-4 text-base leading-7 text-[#C9BBA5]">
                                Become part of a journey through art, history,
                                and timeless masterpieces.
                            </p>
                        </header>

                        <Form
                            {...store.form()}
                            resetOnSuccess={['password', 'password_confirmation']}
                            disableWhileProcessing
                            className="flex w-full flex-col gap-6"
                        >
                            {({ processing, errors }) => (
                                <>
                                    <fieldset className="grid w-full gap-6">
                                        <legend className="sr-only">
                                            Registration details
                                        </legend>

                                        <section className="grid w-full gap-2">
                                            <Label htmlFor="name" className="text-sm text-[#E8D8BC]">
                                                Full Name
                                            </Label>

                                            <Input
                                                id="name"
                                                type="text"
                                                required
                                                autoFocus
                                                tabIndex={1}
                                                autoComplete="name"
                                                name="name"
                                                placeholder="Enter your full name"
                                                className="h-12 w-full border-[#8A633B] bg-[#F2E8D5] text-[#211811] placeholder:text-[#806D57]"
                                            />

                                            <InputError message={errors.name} />
                                        </section>

                                        <section className="grid w-full gap-2">
                                            <Label htmlFor="email" className="text-sm text-[#E8D8BC]">
                                                Email Address
                                            </Label>

                                            <Input
                                                id="email"
                                                type="email"
                                                required
                                                tabIndex={2}
                                                autoComplete="email"
                                                name="email"
                                                placeholder="email@example.com"
                                                className="h-12 w-full border-[#8A633B] bg-[#F2E8D5] text-[#211811] placeholder:text-[#806D57]"
                                            />

                                            <InputError message={errors.email} />
                                        </section>

                                        <section className="grid w-full gap-2">
                                            <Label htmlFor="password" className="text-sm text-[#E8D8BC]">
                                                Password
                                            </Label>

                                            <PasswordInput
                                                id="password"
                                                required
                                                tabIndex={3}
                                                autoComplete="new-password"
                                                name="password"
                                                placeholder="Create a password"
                                                passwordrules={passwordRules}
                                            />

                                            <InputError message={errors.password} />
                                        </section>

                                        <section className="grid w-full gap-2">
                                            <Label
                                                htmlFor="password_confirmation"
                                                className="text-sm text-[#E8D8BC]"
                                            >
                                                Confirm Password
                                            </Label>

                                            <PasswordInput
                                                id="password_confirmation"
                                                required
                                                tabIndex={4}
                                                autoComplete="new-password"
                                                name="password_confirmation"
                                                placeholder="Confirm your password"
                                                passwordrules={passwordRules}
                                            />

                                            <InputError message={errors.password_confirmation} />
                                        </section>
                                    </fieldset>

                                    <Button
                                        type="submit"
                                        className="h-12 w-full border border-[#D6B779] bg-[#8A633B] text-base text-[#FFF8EA] transition hover:bg-[#A47A4B]"
                                        tabIndex={5}
                                        data-test="register-user-button"
                                    >
                                        {processing && <Spinner />}
                                        Create Account
                                    </Button>

                                    <p className="text-center text-sm text-[#C9BBA5]">
                                        Already have an account?{' '}
                                        <TextLink
                                            href={login()}
                                            tabIndex={6}
                                            className="font-semibold text-[#D6B779] underline-offset-4 hover:text-[#F2E8D5]"
                                        >
                                            Log In
                                        </TextLink>
                                    </p>
                                </>
                            )}
                        </Form>

                        <footer className="mt-10 border-t border-[#8A633B]/50 pt-6 text-center">
                            <p className="text-xs tracking-[0.2em] text-[#A9977D]">
                                EVERY MASTERPIECE HAS A STORY.
                            </p>
                        </footer>
                    </article>
                </section>
            </main>
        </>
    );
}