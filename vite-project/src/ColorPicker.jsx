import { useState } from "react";
function ColorPicker() {
  const [selectedColor, setSelectedColor] = useState("#000000");
  return (
    <div>
      <h2>Color Picker Component</h2>
      <div
        style={{
          backgroundColor: selectedColor,
          width: "400px",
          borderRadius: "5px",
        }}
      >
        <p>check it</p>
      </div>
      <p>Selected Color: {selectedColor}</p>

      <input
        type="color"
        onChange={(e) => setSelectedColor(e.target.value)}
        value={selectedColor}
      />
    </div>
  );
}

export default ColorPicker;
