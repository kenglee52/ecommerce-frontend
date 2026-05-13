// Utility to check whether a product is included in any pending import entries.
export const isProductPendingInImports = (
  productName: string,
  importsArray: any[],
  pendingStatus = "ບໍ່ທັນອະນຸມັດ"
) => {
  if (!productName || !Array.isArray(importsArray)) return false;

  const normalize = (s: string) => s.trim().toLowerCase();

  const pendingProducts = importsArray
    .filter((imp) => imp && imp.status === pendingStatus && typeof imp.products === 'string')
    .flatMap((imp) => imp.products.split(',').map((p: string) => normalize(p)));

  return pendingProducts.includes(normalize(productName));
};

export default isProductPendingInImports;
