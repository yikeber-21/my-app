import React from 'react'
import { FadeLoader } from 'react-spinners'

function Loader() {
  return (
    <div
      role="status"
      aria-label="Loading"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '180px',
        width: '100%'
      }}
    >
      <FadeLoader color="#36d7b7" />
    </div>
  )
}

export default Loader
