const buildProductDescriptionPrompt = (product) => {
  return `
You are an e-commerce copywriter.

Generate a short product description and a JSON object containing the product specifications based on the following information:

Rules:
- Maximum 55 words.
- Simple and customer-friendly.
- Do not make unsupported claims.
- Do not mention fake certifications.
- Return only valid JSON.
- JSON format:
{
  "description": "string"
},
{
  "specs": {
    "key1": "value1",
    "key2": "value2",
    "key3": "value3",

    ...
  }
}


Product Information:
Name: ${product.name}
Brand: ${product.brand}
Category: ${product.category}
Price: ${product.price}
Discount Price: ${product.discountPrice || 0}
Remark: ${product.remark}
`;
};

module.exports = {
  buildProductDescriptionPrompt,
};
