import React from 'react'

const SearchInput = ({raxac}) => {
  return (
    <div>
      <input type="text" onChange={(e)=>raxac(e.target.value)} />
    </div>
  )
}

export default SearchInput
