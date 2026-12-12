import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { LabProvider } from "@/lib/lab-state";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <LabProvider>
      <Shell />
    </LabProvider>
  );
}
