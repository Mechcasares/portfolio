import { Fragment } from "react";

/** Renders copy where **keywords** become bold on a scrap of yellow or pink paper, alternating. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <strong key={i} className={["kw", "kw kw--pink", "kw kw--mint", "kw kw--sky"][(i >> 1) % 4]}>{part}</strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** Plain text version, for alt text, metadata and keys. */
export const plain = (text: string) => text.replace(/\*\*(.+?)\*\*/g, "$1");
