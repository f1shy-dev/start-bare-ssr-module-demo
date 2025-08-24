import { createFileRoute } from "@tanstack/react-router";
import { Chat } from "~/components/Chat";
export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main>
      <h1>Hello world!</h1>
      <Chat isMaths={false} />
    </main>
  );
}
