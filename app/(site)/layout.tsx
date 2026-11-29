import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getSettings } from "@/lib/data";
import { currentProfile, homeFor } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [st, me] = await Promise.all([getSettings(), currentProfile()]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Navbar orgName={st.org_name} signedInHref={me ? homeFor(me.role) : null} />
      <main id="main">{children}</main>
      <Footer st={st} />
    </>
  );
}
