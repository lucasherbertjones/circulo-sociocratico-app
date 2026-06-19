import { LoginForm } from "@/features/people/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-brand-700">
            Terramã
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Governança comunitária sociocrática
          </p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
