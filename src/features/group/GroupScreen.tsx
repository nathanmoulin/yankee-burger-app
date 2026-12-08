import { useDemo } from "@/store/demo-store";
import { GroupIntro } from "./GroupIntro";
import { GroupLive } from "./GroupLive";

/** La Tournée (F6) : explication tant qu'il n'y a pas de groupe, puis la bande en direct. */
export default function GroupScreen() {
  const group = useDemo((s) => s.group);
  return group ? <GroupLive group={group} /> : <GroupIntro />;
}
