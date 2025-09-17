const getProducts = async () => {
    const res = await fetch("http://localhost:3000/json/products.json");
    const data = await res.json();
    return data;
  };
  
  export default async function Products() {
    const { products } = await getProducts();
  
    return (
      <div>
        <h2 className="p-2 flex justify-center bg-linear-to-r from-green-500 to-violet-500 bg-clip-text text-5xl font-extrabold text-transparent">
          Products
        </h2>
        <h2 className=" text-3xl justify-left text-blue-700" >Server </h2>
  
        <div className="bg-blue-100 p-10 flex flex-wrap gap-4 justify-center">
          {products.map((product) => (
            <div 
              className="bg-auto-50 border my-4 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              key={product.id}
            >
              <h2 className="text-red-900 text-3xl bg-blue-300 p-2 rounded mb-2">
                {product.title}
              </h2>
              <h2 className="text-gray-700 mb-2">{product.description}</h2>
              <h2 className="font-semibold">Category: {product.category}</h2>
              <h2 className="bg-red-50 p-2 rounded">Price: ${product.price}</h2>
              <h2 className="bg-red-100 p-2 rounded mt-2">
                Discount: {product.discountPercentage}%
              </h2>
              <h2 className="mt-2">Rating: {product.rating}</h2>
              <h2 className="mb-4">Stock: {product.stock}</h2>
              
              <div className="flex gap-3 mb-4">
                {product.tags.map(tag => (
                  <div 
                    className="bg-green-100 border px-3 py-1 rounded-md" 
                    key={tag}
                  >
                    {tag}
                  </div>
                ))}
              </div>
  
              <div className="flex bg-blue-100 p-2 gap-3 rounded">
  
            
                <div className="py-3">
                    <Link href={'products/${product.id}'}className=" ">View </Link> 
                <\div>
            
            
            
              </div>
            </div>




          ))}
        </div>
      </div>
    );
  }