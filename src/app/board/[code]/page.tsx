import { notFound } from "next/navigation";
import { getGroup } from "@/data/mock";
import BoardView from "@/components/BoardView";

export default async function BoardPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const group = getGroup(code);
  if (!group) notFound();
  return <BoardView group={group} />;
}
