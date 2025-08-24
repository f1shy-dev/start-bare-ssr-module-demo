import { useClientMathData } from "~/lib/client-data-source";
import { useHydration } from "~/lib/use-hydration";
import { lazy } from "react";

console.log("[ssr]", import.meta.env.SSR);
const Markdown = import.meta.env.SSR
  ? (_: { children: string }) => null
  : lazy(() => import("./Markdown").then((m) => ({ default: m.Markdown })));

export const Chat = ({ isMaths }: { isMaths: boolean }) => {
  const { data, loading } = useClientMathData();
  const hydrated = useHydration();

  return (
    <div>
      {isMaths ? (
        hydrated && !loading ? (
          <Markdown>{data ?? ""}</Markdown>
        ) : (
          <div id="loader">Loading...</div>
        )
      ) : (
        <div>Not maths</div>
      )}
    </div>
  );
};
