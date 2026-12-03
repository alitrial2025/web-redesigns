export function assetPath(file) {
  return (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/assets/' + file;
}
