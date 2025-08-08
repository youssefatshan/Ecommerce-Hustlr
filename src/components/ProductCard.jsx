// src/components/ProductCard.jsx
import React from "react";
import {
  Card,
  CardBody,
  CardImg,
  CardTitle,
  CardText,
  Button,
  FormGroup,
  Label,
  Input,
} from "reactstrap";

/**
 * Helper — produce basic variants if product doesn't include any.
 * (fakestoreapi doesn't include variants, so this ensures the UI shows a dropdown or label)
 */
const getVariants = (product) => {
  if (product.variants && product.variants.length) return product.variants;
  const cat = (product.category || "").toLowerCase();
  if (cat.includes("men")) return ["S", "M", "L"];
  if (cat.includes("women")) return ["XS", "S", "M", "L"];
  if (cat.includes("jewel") || cat.includes("jewelry")) return ["One Size"];
  if (cat.includes("elect")) return ["Standard"];
  return ["Default"];
};

const ProductCard = ({ product, onAddToCart, onBuyNow }) => {
  const variants = getVariants(product);
  // Decide inStock: use explicit product.inStock if provided, otherwise use rating.count > 0
  const inStock =
    typeof product.inStock === "boolean"
      ? product.inStock
      : (product.rating?.count ?? 1) > 0;

  const title = product.title || product.name || "Product";
  const price = product.price ?? 0;

  return (
    <Card className="m-2" style={{ width: 260 }}>
      <div
        style={{
          height: 220,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1rem",
        }}
      >
        <CardImg
          top
          src={product.image}
          alt={title}
          style={{ height: "200px", width: "200px", objectFit: "contain" }}
        />
      </div>

      <CardBody className="d-flex flex-column">
        <CardTitle tag="h6" className="mb-2">
          {title.length > 48 ? title.slice(0, 45) + "..." : title}
        </CardTitle>

        <CardText className="mb-2">
          <strong>${Number(price).toFixed(2)}</strong>
        </CardText>

        {variants && variants.length > 1 ? (
          <FormGroup>
            <Label for={`variant-${product.id}`} className="small mb-1">
              Variant
            </Label>
            <Input
              type="select"
              name={`variant-${product.id}`}
              id={`variant-${product.id}`}
              bsSize="sm"
            >
              {variants.map((v, i) => (
                <option key={i} value={v}>
                  {v}
                </option>
              ))}
            </Input>
          </FormGroup>
        ) : (
          <div className="mb-2 small text-muted">Variant: {variants[0]}</div>
        )}

        <div className="mt-auto d-flex gap-2">
          <Button color="dark" size="sm" onClick={onBuyNow} outline>
            Buy Now
          </Button>

          <Button
            color={inStock ? "primary" : "secondary"}
            size="sm"
            className="ms-auto"
            onClick={() => onAddToCart && onAddToCart(product)}
            disabled={!inStock}
          >
            {inStock ? "Add to Cart" : "Out of Stock"}
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};

export default ProductCard;
