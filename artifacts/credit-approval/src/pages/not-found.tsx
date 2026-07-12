import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[50vh] p-4 text-center">
      <h1 className="text-6xl font-bold text-foreground mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-muted-foreground mb-8">Page Not Found</h2>
      <Link href="/">
        <a className="text-primary hover:underline">Return to Home</a>
      </Link>
    </div>
  );
}
