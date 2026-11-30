/// <reference types="@gasket/plugin-express" />
/// <reference types="@gasket/plugin-https" />
/// <reference types="@gasket/plugin-logger" />

import cookieParser from 'cookie-parser';
import { applyCompression, applyCookieParser, executeMiddlewareLifecycle } from './utils.js';

/*
* This is a patch for the undocumented _implicitHeader used by the compression middleware which is not present the http2 request
* object @see: https://github.com/expressjs/compression/pull/128 and also, by the 'compiled' version in Next.js @see: https://github.com/vercel/next.js/issues/11669
*/

/**
 * This is a patch for the undocumented _implicitHeader used by the compression middleware which is not present the http2 request
 * object
 * @see https://github.com/expressjs/compression/pull/128
 * @see https://github.com/vercel/next.js/issues/11669
 * @type {import('./index.d.ts').http2Patch}
 */
function http2Patch(req, res, next) {
  if (!res._implicitHeader) {
    res._implicitHeader = () => res.writeHead(res.statusCode);
  }
  return next();
}

/**
 * Express lifecycle to add an endpoint to serve service worker script
 * @type {import('@gasket/core').HookHandler<'express'>}
 */
export default async function express(gasket, app) {
  const { config } = gasket;
  const {
    express: {
      middlewareInclusionRegex,
      excludedRoutesRegex,
      compression: compressionConfig = true,
      trustProxy = false
    } = {},
    http2
  } = config;

  const middlewarePattern = middlewareInclusionRegex || excludedRoutesRegex;

  const applyForAllowedPaths = (...middleware) =>
    middleware.forEach((mw) => {
      if (excludedRoutesRegex) {
        app.use(excludedRoutesRegex, mw);
      } else {
        app.use(mw);
      }
    });

  if (http2) {
    app.use(http2Patch);
  }

  if (trustProxy) {
    app.set('trust proxy', trustProxy);
  }

  /**
   * Attaches a metadata function to the logger that allows for chaining
   * @type {import('./internal.d.ts').attachLogEnhancer}
   */
  function attachLogEnhancer(req) {
    req.logger.metadata = (metadata) => {
      req.logger = req.logger.child(metadata);
      attachLogEnhancer(req);
    };
  }

  applyForAllowedPaths((req, res, next) => {
    req.logger = gasket.logger;
    attachLogEnhancer(req);
    next();
  });
  applyForAllowedPaths(cookieParser());

  applyCookieParser(app, middlewarePattern);
  applyCompression(app, compressionConfig);

  await executeMiddlewareLifecycle(gasket, app, middlewarePattern);
};
