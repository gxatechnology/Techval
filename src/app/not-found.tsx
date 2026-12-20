import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24 bg-[#F4F8F7] min-h-[60vh] flex items-center">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center space-y-5">
        <div className="inline-flex items-center gap-2 rounded-md bg-white border border-[#DBE4E2] px-3 py-1 text-xs font-mono font-semibold text-[#075985]">
          <Compass className="h-4 w-4 text-[#0A9B65]" aria-hidden="true" />
          <span>404 • PAGE NOT FOUND</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#20282D]">
          The Requested Page Could Not Be Located
        </h1>
        <p className="text-sm sm:text-base text-[#46545D] leading-relaxed">
          Please check the URL or navigate directly to our pharmaceutical engineering services, equipment catalogue, or contact desk.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-5 py-3 text-sm font-semibold text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-md border border-[#123B4A] bg-white px-5 py-3 text-sm font-semibold text-[#123B4A]"
          >
            <span>Explore Services</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
