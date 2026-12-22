import { renderToReadableStream } from "react-dom/server";
import { ServerRouter, type EntryContext } from "react-router";

export default async function handleRequest(
  request: Request, status: number, headers: Headers, context: EntryContext,
) {
  const body = await renderToReadableStream(
    <ServerRouter context={context} url={request.url} />,
    { signal: request.signal, onError(error) { status = 500; console.error(error); } },
  );
  headers.set("Content-Type", "text/html");
  return new Response(body, { status, headers });
}
