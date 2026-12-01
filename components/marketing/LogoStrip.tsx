import { getTranslations } from "next-intl/server";

const brands = ["NOVA", "ORBIT", "LATTICE", "RAMP", "PLAIN", "SIDEBOARD"];

async function LogoStrip() {
  const t = await getTranslations("home.logos");

  return (
    <section className="border-b border-hairline bg-canvas">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-10 sm:px-6">
        <p className="text-center font-mono text-[11px] tracking-[0.1em] text-mute uppercase">
          {t("label")}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 sm:gap-x-14">
          {brands.map((brand, index) => (
            <span
              key={brand}
              className="flex items-center gap-2 text-[13px] font-semibold tracking-[-0.01em] text-hairline-strong transition-colors hover:text-body"
            >
              <span
                aria-hidden="true"
                className="size-2.5 rounded-[2px] bg-current"
                style={{
                  transform: `rotate(${index * 15}deg)`,
                  borderRadius: index % 2 === 0 ? "2px" : "9999px",
                }}
              />
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LogoStrip;
