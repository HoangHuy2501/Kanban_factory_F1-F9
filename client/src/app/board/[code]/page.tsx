import { notFound } from "next/navigation";
import { getGroup } from "@/data/lineGroups";
import BoardView from "@/components/BoardView";

export default async function BoardPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const group = getGroup(code);
  if (!group) notFound();
  return <BoardView key={group.code} group={group} />;
}
