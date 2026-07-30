const CATEGORY_LABEL = {
  treats: "Treat",
  toys: "Toy",
  "grooming-products": "Grooming",
  accessories: "Accessory",
  food: "Food",
};

const ProductCard = ({ product, onAdd }) => (
  <div className="flex flex-col rounded-xl2 border border-forest/10 bg-white p-4 transition-shadow hover:shadow-lg hover:shadow-forest/5">
    <div className="flex h-32 items-center justify-center rounded-lg bg-blush/50 font-display text-3xl text-forest/40">
      🦴
    </div>
    <span className="mt-3 w-fit rounded-full bg-biscuit/20 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-biscuit-dark">
      {CATEGORY_LABEL[product.category] || product.category}
    </span>
    <h3 className="mt-2 font-display text-base text-forest">{product.name}</h3>
    <p className="mt-1 line-clamp-2 text-sm text-ink/60">{product.description}</p>
    <div className="mt-auto flex items-center justify-between pt-3">
      <span className="font-semibold text-forest">₹{product.price}</span>
      <button
        onClick={() => onAdd(product)}
        disabled={product.stock === 0}
        className="rounded-full bg-forest px-3 py-1.5 text-xs font-semibold text-cream hover:bg-forest-light disabled:cursor-not-allowed disabled:bg-forest/30"
      >
        {product.stock === 0 ? "Out of stock" : "Add to cart"}
      </button>
    </div>
  </div>
);

export default ProductCard;
