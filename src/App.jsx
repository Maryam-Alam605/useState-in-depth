import { useState } from "react";

function App() {
  const [age, setAge] = useState("");
  const [name, setName] = useState("");

  const handleChange = () => {
    setName("");
    setAge("");
  };

  return (
    <>
      <input
        type="text"
        placeholder="Enter age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>The age is {age}</p>
      <p>The name is {name}</p>

      <button onClick={handleChange}>Button</button>
    </>
  );
}

export default App;
