import { PolicyPage } from "@/components/content/policy-page";
import { privacyPolicy } from "@/data/policies";
import { pageMetadata } from "@/lib/seo";

const path = "/privacy-policy";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How AL MEHAR LIFE CARE collects, uses and shares your personal information, and the choices you have.",
  path,
});

export default function Page() {
  return <PolicyPage policy={privacyPolicy} path={path} />;
}
