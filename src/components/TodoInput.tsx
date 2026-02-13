import { useState } from "react";

interface Props {
  onAdd: (text: string) => void;
}

export function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    onAdd(text);
    setText("");
  };

  return (
    <div className="todo-input">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && handleSubmit()}
        placeholder="新しいTODOを入力..."
      />
      <button onClick={handleSubmit}>追加</button>
    </div>
  );
}
