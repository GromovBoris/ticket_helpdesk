export async function initMSW() {
  if (typeof window === "undefined") {
    // Server-side
    console.log("===========> SERVER SIDE ===========");

    const { server } = await import("./server");

    await server.listen();
  } else {
    // Client-side
    console.log("===========> client side ===========");

    const { worker } = await import("./browser");
    await worker.start();
  }
}
