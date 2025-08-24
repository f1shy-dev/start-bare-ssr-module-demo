import "katex/dist/katex.min.css";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";
import ReactMarkdown from "react-markdown";

const rehypePlugins = [rehypeKatex];
const remarkPlugins = [remarkMath];

export const Markdown = ({ children }: { children: string }) => {
  return (
    <ReactMarkdown rehypePlugins={rehypePlugins} remarkPlugins={remarkPlugins}>
      {children}
    </ReactMarkdown>
  );
};
