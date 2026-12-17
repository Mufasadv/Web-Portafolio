"use client";

import { usePathname, useRouter } from "next/navigation";
import { locales, localeCookie } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

// Persiste la elección para que el proxy la respete al volver a "/".
const rememberLocale = (next: string) => {
  document.cookie = `${localeCookie}=${next}; path=/; max-age=31536000; samesite=lax`;
};

export const LocaleSwitcher = ({ locale }: { locale: string }) => {
  const pathname = usePathname();
  const router = useRouter();
  const rest = pathname.split("/").slice(2).join("/");

  const change = (event: React.MouseEvent<HTMLAnchorElement>, next: string) => {
    event.preventDefault();
    rememberLocale(next);
    router.push(`/${next}${rest ? `/${rest}` : ""}${window.location.hash}`);
  };

  return (
    <div className="flex items-center gap-1">
      {locales.map((l) => (
        <a
          key={l}
          href={`/${l}${rest ? `/${rest}` : ""}`}
          onClick={(event) => change(event, l)}
          aria-current={l === locale ? "true" : undefined}
          className={cn(
            "rounded px-1.5 py-0.5 text-xs font-medium uppercase transition-colors",
            l === locale
              ? "text-accent"
              : "text-gray-500 hover:text-white"
          )}
        >
          {l}
        </a>
      ))}
    </div>
  );
};
