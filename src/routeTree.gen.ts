/* eslint-disable */
// @ts-nocheck

import { Route as rootRouteImport } from "./routes/__root";
import { Route as IndexRouteImport } from "./routes/index";
import { Route as AnunciarRouteImport } from "./routes/anunciar";
import { Route as ContaRouteImport } from "./routes/conta";
import { Route as EntrarRouteImport } from "./routes/entrar";
import { Route as PlanosRouteImport } from "./routes/planos";
import { Route as AnunciosIndexRouteImport } from "./routes/anuncios/index";
import { Route as ContaIndexRouteImport } from "./routes/conta/index";

const IndexRoute = IndexRouteImport.update({
  id: "/",
  path: "/",
  getParentRoute: () => rootRouteImport,
} as any);
const AnunciarRoute = AnunciarRouteImport.update({
  id: "/anunciar",
  path: "/anunciar",
  getParentRoute: () => rootRouteImport,
} as any);
const ContaRoute = ContaRouteImport.update({
  id: "/conta",
  path: "/conta",
  getParentRoute: () => rootRouteImport,
} as any);
const EntrarRoute = EntrarRouteImport.update({
  id: "/entrar",
  path: "/entrar",
  getParentRoute: () => rootRouteImport,
} as any);
const PlanosRoute = PlanosRouteImport.update({
  id: "/planos",
  path: "/planos",
  getParentRoute: () => rootRouteImport,
} as any);
const AnunciosIndexRoute = AnunciosIndexRouteImport.update({
  id: "/anuncios/",
  path: "/anuncios/",
  getParentRoute: () => rootRouteImport,
} as any);
const ContaIndexRoute = ContaIndexRouteImport.update({
  id: "/",
  path: "/",
  getParentRoute: () => ContaRoute,
} as any);

export interface FileRoutesByFullPath {
  "/": typeof IndexRoute;
  "/anunciar": typeof AnunciarRoute;
  "/conta": typeof ContaRouteWithChildren;
  "/entrar": typeof EntrarRoute;
  "/planos": typeof PlanosRoute;
  "/anuncios": typeof AnunciosIndexRoute;
  "/conta/": typeof ContaIndexRoute;
}
export interface FileRoutesByTo {
  "/": typeof IndexRoute;
  "/anunciar": typeof AnunciarRoute;
  "/conta": typeof ContaIndexRoute;
  "/entrar": typeof EntrarRoute;
  "/planos": typeof PlanosRoute;
  "/anuncios": typeof AnunciosIndexRoute;
}
export interface FileRoutesById {
  __root__: typeof rootRouteImport;
  "/": typeof IndexRoute;
  "/anunciar": typeof AnunciarRoute;
  "/conta": typeof ContaRouteWithChildren;
  "/entrar": typeof EntrarRoute;
  "/planos": typeof PlanosRoute;
  "/anuncios/": typeof AnunciosIndexRoute;
  "/conta/": typeof ContaIndexRoute;
}
export interface FileRouteTypes {
  fileRoutesByFullPath: FileRoutesByFullPath;
  fullPaths: "/" | "/anunciar" | "/conta" | "/entrar" | "/planos" | "/anuncios" | "/conta/";
  fileRoutesByTo: FileRoutesByTo;
  to: "/" | "/anunciar" | "/conta" | "/entrar" | "/planos" | "/anuncios";
  id: "__root__" | "/" | "/anunciar" | "/conta" | "/entrar" | "/planos" | "/anuncios/" | "/conta/";
  fileRoutesById: FileRoutesById;
}
export interface RootRouteChildren {
  IndexRoute: typeof IndexRoute;
  AnunciarRoute: typeof AnunciarRoute;
  ContaRoute: typeof ContaRouteWithChildren;
  EntrarRoute: typeof EntrarRoute;
  PlanosRoute: typeof PlanosRoute;
  AnunciosIndexRoute: typeof AnunciosIndexRoute;
}

declare module "@tanstack/react-router" {
  interface FileRoutesByPath {
    "/": { id: "/"; path: "/"; fullPath: "/"; preLoaderRoute: typeof IndexRouteImport; parentRoute: typeof rootRouteImport };
    "/anunciar": { id: "/anunciar"; path: "/anunciar"; fullPath: "/anunciar"; preLoaderRoute: typeof AnunciarRouteImport; parentRoute: typeof rootRouteImport };
    "/conta": { id: "/conta"; path: "/conta"; fullPath: "/conta"; preLoaderRoute: typeof ContaRouteImport; parentRoute: typeof rootRouteImport };
    "/entrar": { id: "/entrar"; path: "/entrar"; fullPath: "/entrar"; preLoaderRoute: typeof EntrarRouteImport; parentRoute: typeof rootRouteImport };
    "/planos": { id: "/planos"; path: "/planos"; fullPath: "/planos"; preLoaderRoute: typeof PlanosRouteImport; parentRoute: typeof rootRouteImport };
    "/anuncios/": { id: "/anuncios/"; path: "/anuncios"; fullPath: "/anuncios"; preLoaderRoute: typeof AnunciosIndexRouteImport; parentRoute: typeof rootRouteImport };
    "/conta/": { id: "/conta/"; path: "/"; fullPath: "/conta/"; preLoaderRoute: typeof ContaIndexRouteImport; parentRoute: typeof ContaRoute };
  }
}

interface ContaRouteChildren {
  ContaIndexRoute: typeof ContaIndexRoute;
}
const ContaRouteChildren: ContaRouteChildren = {
  ContaIndexRoute: ContaIndexRoute,
};
const ContaRouteWithChildren = ContaRoute._addFileChildren(ContaRouteChildren);

const rootRouteChildren: RootRouteChildren = {
  IndexRoute,
  AnunciarRoute,
  ContaRoute: ContaRouteWithChildren,
  EntrarRoute,
  PlanosRoute,
  AnunciosIndexRoute,
};
export const routeTree = rootRouteImport
  ._addFileChildren(rootRouteChildren)
  ._addFileTypes<FileRouteTypes>();
