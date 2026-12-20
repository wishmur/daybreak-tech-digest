import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Route changes recede and come forward like the in-page views do.
    defaultViewTransition: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
