/** Cloudflare Worker entry point for Bloom Hair Place. */

import {
  handleImageOptimization,
  DEFAULT_DEVICE_SIZES,
  DEFAULT_IMAGE_SIZES,
} from "vinext/server/image-optimization";

import handler from "vinext/server/app-router-entry";

interface Env {
  ASSETS?: {
    fetch(request: Request): Promise<Response>;
  };

  IMAGES?: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: {
          format: string;
          quality: number;
        }): Promise<{
          response(): Response;
        }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

const worker = {
  async fetch(
    request: Request,
    env: Env | undefined,
    ctx: ExecutionContext
  ): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/_vinext/image") {
      /*
       * During ordinary Windows development, Cloudflare's ASSETS and IMAGES
       * services are unavailable. Load the original public image directly.
       */
      if (!env?.ASSETS || !env?.IMAGES) {
        const imagePath = url.searchParams.get("url");

        if (!imagePath) {
          return new Response("Image URL is missing.", {
            status: 400,
          });
        }

        const imageUrl = new URL(imagePath, request.url);

        // Only permit images from this local website.
        if (imageUrl.origin !== url.origin) {
          return new Response("External images are not permitted.", {
            status: 403,
          });
        }

        return fetch(imageUrl.toString());
      }

      /*
       * Use Cloudflare image optimisation when deployed online.
       */
      const allowedWidths = [
        ...DEFAULT_DEVICE_SIZES,
        ...DEFAULT_IMAGE_SIZES,
      ];

      return handleImageOptimization(
        request,
        {
          fetchAsset: (path) =>
            env.ASSETS!.fetch(
              new Request(new URL(path, request.url))
            ),

          transformImage: async (
            body,
            { width, format, quality }
          ) => {
            const result = await env.IMAGES!
              .input(body)
              .transform(width > 0 ? { width } : {})
              .output({
                format,
                quality,
              });

            return result.response();
          },
        },
        allowedWidths
      );
    }

    return handler.fetch(request, env ?? {}, ctx);
  },
};

export default worker;