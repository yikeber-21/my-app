import React from "react";
import numeral from 'numeral'
const CurencyFormat=({Amount})=>{
    const formatedamount =numeral(Amount).format('$0.00')
    return <div>{formatedamount}</div>
}

export default CurencyFormat