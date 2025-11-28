import React, { useState } from "react";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import RenderJsonItems from "../RenderJsonItems";

export default function FilterSubCategory({ options = [] }) {
  const [selected, setSelected] = useState(options[0].name);

  const handleChange = (event, newSelected) => {
    if (newSelected !== null) {
      setSelected(newSelected);
    }
  };

  if (!options || options.length === 0) {
    return <div>No options available</div>;
  }

  // Find the currently selected option
  const currentOption = options.find((option) => option.name === selected);

  return (
    <div>
      <ToggleButtonGroup
        value={selected}
        exclusive
        onChange={handleChange}
        aria-label="segment buttons"
        sx={{ marginBottom: 2 }} // Add some bottom margin (theme spacing unit)

      >
        {options.map((option, index) => (
          <ToggleButton
            key={index}
            value={option.name}
            aria-label={option.name}
            sx={{
              textTransform: "none",
              minHeight: 30, // reduce height
              padding: "4px 12px", // optional: adjust padding
              fontSize: "0.875rem", // optional: smaller text
            }}
          >
            {option.name}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
      {currentOption && currentOption.data && currentOption.data.length > 0 ? (
        <RenderJsonItems jsonData={currentOption.data}></RenderJsonItems>
      ) : (
        ""
      )}
    </div>
  );
}
