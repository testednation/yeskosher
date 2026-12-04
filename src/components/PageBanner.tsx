interface PageBannerProps {
  kicker: string;
  title: string;
  subtitle: string;
  meta?: string;
}

export function PageBanner({ kicker, title, subtitle, meta }: PageBannerProps) {
  return (
    <section className="bg-[#F2EFE9] border-b border-[#181A20]/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-widest uppercase text-[#8C6829]">{kicker}</p>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#181A20] leading-[1.12]">
            {title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#3E434E] leading-[1.75] max-w-2xl">
            {subtitle}
          </p>
          {meta && (
            <p className="mt-6 pt-4 border-t border-[#181A20]/10 text-xs sm:text-sm text-[#646A76]">
              {meta}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
