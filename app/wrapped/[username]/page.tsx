import WrappedExperience from "@/components/wrapped-experience";
import { use } from "react";

export default function WrappedPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = use(params);
  return <WrappedExperience username={decodeURIComponent(username)} />;
}
