import { Fragment } from "react";

/** Renders copy where **keywords** become bold on a scrap of yellow or pink paper, alternating. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <strong key={i} className={(i >> 1) % 2 ? "kw kw--pink" : "kw"}>{part}</strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** Plain text version, for alt text, metadata and keys. */
export const plain = (text: string) => text.replace(/\*\*(.+?)\*\*/g, "$1");
