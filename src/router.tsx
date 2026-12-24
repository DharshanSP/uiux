import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type RouterContextValue = {
  path: string;
  hash: string;
  navigate: (to: string) => void;
};

const RouterContext = createContext<RouterContextValue>({
  path: "/",
  hash: "",
  navigate: () => {},
});

function normalizePath(pathname: string) {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [locationState, setLocationState] = useState(() => ({
    path: normalizePath(window.location.pathname),
    hash: window.location.hash,
  }));

  const navigate = useCallback((to: string) => {
    if (/^(https?:|mailto:|tel:)/i.test(to)) {
      window.open(to, to.startsWith("http") ? "_blank" : "_self", "noopener,noreferrer");
      return;
    }

    const url = new URL(to, window.location.origin);
    const nextPath = normalizePath(url.pathname);
    const nextHash = url.hash;

    if (
      nextPath !== normalizePath(window.location.pathname) ||
      nextHash !== window.location.hash
    ) {
      window.history.pushState({}, "", `${nextPath}${nextHash}`);
    }

    setLocationState({ path: nextPath, hash: nextHash });

    if (nextHash) {
      requestAnimationFrame(() => {
        const target = document.getElementById(nextHash.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setLocationState({
        path: normalizePath(window.location.pathname),
        hash: window.location.hash,
      });
    };

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      if (/^(https?:|mailto:|tel:)/i.test(href)) return;

      if (href.startsWith("#")) {
        const target = document.getElementById(href.slice(1));
        if (target) {
          event.preventDefault();
          window.history.pushState({}, "", `${window.location.pathname}${href}`);
          setLocationState((prev) => ({ ...prev, hash: href }));
          target.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }

      event.preventDefault();
      navigate(href);
    };

    window.addEventListener("popstate", onPopState);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", onPopState);
      document.removeEventListener("click", onClick);
    };
  }, [navigate]);

  useEffect(() => {
    if (!locationState.hash) return;
    const id = locationState.hash.slice(1);
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [locationState.path, locationState.hash]);

  return (
    <RouterContext.Provider value={{ ...locationState, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}
