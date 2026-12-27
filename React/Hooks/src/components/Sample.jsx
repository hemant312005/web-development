import { useState } from "react";

const Sample = () => {
  const [text, setText] = useState("");

  function taketext(e) {
    setText(e.target.value);
  }
  
  return (
    <>
      <div>Sample</div>
      <input
        type="text"
        name="sometext"
        id="someText"
        className="border"
        onChange={taketext}
      />

      <p>{text}</p>
    </>
  );
};

export default Sample;