import { PolicyPage } from "@/components/content/policy-page";
import { shippingPolicy } from "@/data/policies";
import { pageMetadata } from "@/lib/seo";

const path = "/shipping-policy";

export const metadata = pageMetadata({
  title: "Shipping Policy",
  description: "Order processing, estimated delivery of 5–7 business days, tracking and delivery help from AL MEHAR LIFE CARE.",
  path,
});

export default function Page() {
  return <PolicyPage policy={shippingPolicy} path={path} />;
}
