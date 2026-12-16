import { BrandLogo } from "@/components/BrandLogo";

export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12"
    >
      <div className="space-y-6 animate-pulse">
        <div className="flex items-center gap-3">
          <BrandLogo width={28} height={24} />
          <div className="h-5 w-40 bg-[#F4F4F2] border border-[#E4E4E2]" />
        </div>
        <div className="h-14 w-3/4 bg-[#F4F4F2] border border-[#E4E4E2]" />
        <div className="h-24 w-full max-w-2xl bg-[#F4F4F2] border border-[#E4E4E2]" />
        <div className="grid grid-cols-1 gap-6 pt-6 md:grid-cols-2">
          <div className="h-56 bg-[#F4F4F2] border border-[#E4E4E2]" />
          <div className="h-56 bg-[#F4F4F2] border border-[#E4E4E2]" />
        </div>
      </div>
    </div>
  );
}
