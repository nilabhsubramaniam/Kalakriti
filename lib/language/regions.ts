/** Publish only region batches with translated page content and verified detail controls. */
export const hindiRegions = ['bihar', 'jammu-and-kashmir', 'west-bengal', 'odisha', 'jharkhand', 'uttar-pradesh', 'uttarakhand', 'himachal-pradesh', 'madhya-pradesh', 'chhattisgarh', 'punjab', 'haryana', 'delhi', 'chandigarh', 'kerala', 'karnataka', 'tamil-nadu', 'andhra-pradesh', 'telangana', 'puducherry', 'andaman-and-nicobar', 'lakshadweep', 'rajasthan', 'gujarat', 'maharashtra', 'goa', 'dadra-and-nagar-haveli', 'daman-and-diu', 'assam', 'meghalaya', 'arunachal-pradesh', 'nagaland', 'manipur', 'mizoram', 'tripura', 'sikkim'] as const;
export function isHindiRegion(slug: string): slug is typeof hindiRegions[number] {
  return hindiRegions.some(region => region === slug);
}
export function isHindiRegionPath(path: string): boolean {
  return path.startsWith('/state/') && isHindiRegion(path.split('/')[2] ?? '');
}

/** General page bodies published for Hindi, independently of regional batches. */
export function isHindiGeneralPath(path: string): boolean {
  return ['/crafts', '/cart', '/login', '/signup'].includes(path);
}
