import { useState } from 'react'

const DataSelect = ({ options = [], onChange }) => {
  const [value, setValue] = useState("")

  const handleChange = (e) => {
    const newValue = e.target.value
    setValue(newValue)
    if (onChange) onChange(newValue)
  }

  return (
    <>
      <style jsx>{`
        select {
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
        }
      `}</style>

      <select
        value={value}
        onChange={handleChange}
        style={{
          backgroundColor: `#DDC3C3`,
          border: `2px solid #8D5F8C`,
          borderRadius: 5,
          height: 25,
          padding: "0 8px",
          color: "#3A2E2E",
          outline: "none",
        }}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </>
  )
}

export default DataSelect
