/**
 * Shared button class tokens matching the signature soft-blue rounded-xl CTA style.
 */
export const buttonStyles = {
  primary:
    "inline-flex h-14 items-center justify-center gap-2.5 rounded-xl bg-[#70A0F5] px-6 text-sm font-semibold text-[#171717] shadow-sm transition hover:bg-[#5A8DEE] disabled:opacity-60 disabled:cursor-not-allowed",
  primaryCompact:
    "inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#70A0F5] px-5 text-sm font-semibold text-[#171717] shadow-sm transition hover:bg-[#5A8DEE] disabled:opacity-60 disabled:cursor-not-allowed",
  secondary:
    "inline-flex h-14 items-center justify-center gap-2.5 rounded-xl border border-[#E4E4E2] bg-[#FFFFFF] px-6 text-sm font-semibold text-[#171717] shadow-sm transition hover:bg-[#F4F4F2]",
  secondaryCompact:
    "inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#E4E4E2] bg-[#FFFFFF] px-4 text-sm font-semibold text-[#171717] shadow-sm transition hover:bg-[#F4F4F2]",
} as const;
