import { createFileRoute } from "@tanstack/react-router";
import { Chat } from "~/components/Chat";
import Counter from "~/components/Counter";

export const Route = createFileRoute("/maths")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main>
      <h1>Maths</h1>
      <Chat isMaths={true} />
    </main>
  );
}
