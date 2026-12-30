import { Suspense } from "react";

async function LoginError({ searchParams }: PageProps<"/login">) {
  return (await searchParams).error === "1" ? (
    <p role="alert" className="text-red-600">Invalid email or password.</p>
  ) : null;
}

export default function Login(props: PageProps<"/login">) {
  return (
    <main className="p-5">
      <h1 className="text-2xl font-bold">Login</h1>
      <form action="/api/login" method="post" className="flex flex-col gap-4 max-w-sm mt-5">
        <input className="border rounded-md p-2" placeholder="Email" aria-label="Email"
          type="email" name="email" autoComplete="username" required />
        <input className="border rounded-md p-2" placeholder="Password" aria-label="Password"
          type="password" name="password" autoComplete="current-password" required />
        <Suspense fallback={null}><LoginError {...props} /></Suspense>
        <button className="bg-blue-500 text-white p-2 rounded-md">Login</button>
      </form>
    </main>
  );
}
