import React from "react";
function CarteMateriel({ mat }){
    console.log(mat);
    
    return
        <>
        <div>
            <h1>{mat.nom}</h1>
            <p>{mat.categorie}</p>
        </div>
        </>
}
export default CarteMateriel;