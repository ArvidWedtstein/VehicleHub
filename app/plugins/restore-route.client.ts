export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter();
  const user = useSupabaseUser();
  const STORAGE_KEY = "last_route";
  const SKIP_ROUTES = ["/login", "/auth"];

  const isSkipped = (path: string) =>
    SKIP_ROUTES.some((r) => path.startsWith(r));

  const startTracking = () => {
    router.afterEach((to) => {
      if (!isSkipped(to.path)) {
        localStorage.setItem(STORAGE_KEY, to.fullPath);
      }
    });
  };

  nuxtApp.hook("app:mounted", async () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const current = router.currentRoute.value.fullPath;

    if (!user.value) {
      return;
    }

    if (SKIP_ROUTES.some((r) => current.startsWith(r))) {
      return;
    }

    const isReturning = !sessionStorage.getItem("alive");
    sessionStorage.setItem("alive", "1");

    if (isReturning && saved && saved !== current && !isSkipped(saved)) {
      await router.replace(saved);
    }

    startTracking();
  });
});
