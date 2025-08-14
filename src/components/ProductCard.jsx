
const ProductCard = ({image, name, price, description }) => {
    const handleBuy = () => {
        console.log(`Buying: ${name}`)
    };

    return(
        <div className="cmp-product">
            <img src={image} alt={name} className='cmp-product-img' />
            <h2 className="cmp-product-name">{name}</h2>
            <p className="cmp-product-price">{price}</p>
            <p className="cmp-product-desc">{description}</p>
            <button className="cmp-button" onClick={handleBuy}>Buy</button>
        </div>
    )
}

export default ProductCard;