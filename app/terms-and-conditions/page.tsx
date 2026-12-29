import { PolicyPage } from "@/components/content/policy-page";
import { termsAndConditions } from "@/data/policies";
import { pageMetadata } from "@/lib/seo";

const path = "/terms-and-conditions";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "The terms that apply when you use the AL MEHAR LIFE CARE website and order our products.",
  path,
});

export default function Page() {
  return <PolicyPage policy={termsAndConditions} path={path} />;
}
