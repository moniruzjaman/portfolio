import type { AnchorHTMLAttributes } from "react";
import { Link as RouterLink } from "wouter";
import { useI18n } from "@/lib/i18n";
import { joinLang } from "@/lib/lang-url";

/**
 * In-site link that stays in the language being read.
 *
 * Pages pass the clean route ("/works") and this adds the /bn prefix on Bangla
 * pages. Import it instead of wouter's own Link: that one knows nothing about
 * languages, so it silently drops Bangla readers onto the English page.
 */
type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };

export function Link({ href, ...rest }: Props) {
  const { lang } = useI18n();
  return <RouterLink href={joinLang(lang, href)} {...rest} />;
}
