export function toProductInputDto(body = {}) {
  const { name, price, image, description, category } = body ?? {};
  return { name, price, image, description, category };
}

export function toProductOutputDto(product = {}) {
  const { name, price, image, description, category } = product ?? {};
  return { name, price, image, description, category };
}

