export async function fetcher<T>(input: RequestInfo | URL): Promise<T> {
  const response = await fetch(input);
  return response.json() as Promise<T>;
}
