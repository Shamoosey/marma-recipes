import { useState } from "react";

const BULLET_RE = /^[*•▢◻▪▫■□●○◦⦿⦾]+\s*/;

export function useEditableList(items: string[], setItems: (val: string[]) => void) {
  const [text, setText] = useState("");
  const [pending, setPending] = useState<{ index: number; value: string } | null>(null);

  const add = () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const newItems = trimmed
      .split("\n")
      .map((item) => item.trim().replace(BULLET_RE, ""))
      .filter((item) => item !== "");

    setItems([...items, ...newItems]);
    setText("");
    setPending(null); // edit committed
  };

  const edit = (index: number) => {
    let data = [...items];
    let target = index;

    if (pending) {
      const restoreAt = Math.min(pending.index, data.length);
      data.splice(restoreAt, 0, pending.value);
      if (index >= restoreAt) target = index + 1;
    }

    const [edited] = data.splice(target, 1);
    setItems(data);
    setText(edited);
    setPending({ index: target, value: edited });
  };

  const cancel = () => {
    if (pending) {
      const data = [...items];
      data.splice(Math.min(pending.index, data.length), 0, pending.value);
      setItems(data);
    }
    setText("");
    setPending(null);
  };

  return { text, setText, pending, add, edit, cancel };
}
