
export default async function Product({params}){
const {id} = await params;
process.env.NODE_TLS_REJECT_UNAUTHORIZED = `0`;
const api= `https://dummyjson.com/products/${id}`;
const res = await fetch(api);
console.log('res',res)
const data = await res.json()
console.log('data',data)
    return(
        <div>
            {Product.title}
        </div>
    )
}





//export default async function Mission({params}){

//const {subpage} = await params;
//console.log('subpage',subpage)

//    return(
//        <div>
//            <h2>Know more about our {subpage} </h2>
//            <p> This is a paragrapg in sub about page</p>
//        </div>
//    )
//}