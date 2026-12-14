import { useEffect } from "react";

export function usePageTitle(page) {
  useEffect(() => {
    document.title = page ? `Douwe Wiegersma — ${page}` : "Douwe Wiegersma";
  }, [page]);
}
