import type { ArticleBlock } from "@/lib/types";

export function Prose({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="space-y-5 text-[1.0625rem] leading-[1.75]">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            return (
              <h2 key={index} className="title-md pt-5 text-forest">
                {block.text}
              </h2>
            );
          case "list":
            return (
              <ul
                key={index}
                className="list-disc space-y-2.5 pl-5 marker:text-gold"
              >
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          default:
            return <p key={index}>{block.text}</p>;
        }
      })}
    </div>
  );
}
