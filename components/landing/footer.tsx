import { Suspense } from "react";
import dynamic from "next/dynamic";
import { VisitorCounter } from "@/components/landing/visitor-counter";
import { VisitorCounterSkeleton } from "@/components/skeletons/visitor-counter-skeleton";

const deploymentCreatedAt = process.env.VERCEL_DEPLOYMENT_CREATED_AT;
const deploymentTimestamp = deploymentCreatedAt && /^\d+$/.test(deploymentCreatedAt)
  ? Number(deploymentCreatedAt)
  : deploymentCreatedAt ?? Date.now();
const deploymentDate = new Date(deploymentTimestamp);
const lastUpdated = Number.isNaN(deploymentDate.getTime())
  ? null
  : new Intl.DateTimeFormat("en-US", {
      dateStyle: "medium",
      timeStyle: "medium",
      timeZone: "Asia/Kolkata",
    }).format(deploymentDate);

const FooterScene = dynamic(() =>
  import("@/components/landing/footer-scene").then((mod) => mod.FooterScene),
);

export function Footer() {
  return (
    <FooterScene lastUpdated={lastUpdated}>
      <Suspense fallback={<VisitorCounterSkeleton />}>
        <VisitorCounter />
      </Suspense>
    </FooterScene>
  );
}
