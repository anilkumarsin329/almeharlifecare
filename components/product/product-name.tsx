/** Keeps hyphenated names such as AL-MAJOON-E-JOSH from breaking mid-word. */
export function ProductName({ children }: { children: string }) {
  return children.split(" ").map((word, index) => (
    <span key={index}>
      {index > 0 && " "}
      <span className="whitespace-nowrap">{word}</span>
    </span>
  ));
}
