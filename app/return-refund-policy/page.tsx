import { PolicyPage } from "@/components/content/policy-page";
import { returnRefundPolicy } from "@/data/policies";
import { pageMetadata } from "@/lib/seo";

const path = "/return-refund-policy";

export const metadata = pageMetadata({
  title: "Return & Refund Policy",
  description: "What to do if an AL MEHAR LIFE CARE product arrives damaged, defective or incorrect, and why opened packs can’t be returned.",
  path,
});

export default function Page() {
  return <PolicyPage policy={returnRefundPolicy} path={path} />;
}
