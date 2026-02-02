const API = "https://dummyjson.com/carts/5"
const mat= document.querySelector(".mat")
async function get5() {
    try {
          const res = await fetch(API)
    const data = await res.json()
    console.log(data);

    mat.innerHTML = data.map((box)=>{
        return `<div>
          <img>${}</img>
        <h4>${box.price}<h4>
        </div>`
            })   .join("")
                } catch (error) {

}
    }
get5()

