import { useState } from 'react'

const DataInput = ({ props = {}, onChange }) => {
  const [value, setValue] = useState("")

  const handleChange = (e) => {
    const newValue = e.target.value
    setValue(newValue)
    if (onChange) onChange(newValue)
  }

  return (
    <>
      <style jsx>{`
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type=number] {
          -moz-appearance: textfield;
        }
      `}</style>

      <input
        {...props}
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
      />
    </>
  )
}

export default DataInput
