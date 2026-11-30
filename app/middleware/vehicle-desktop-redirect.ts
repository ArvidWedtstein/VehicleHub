export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) {
    const ua = useRequestHeaders(["user-agent"])["user-agent"] || "";
    const isMobileUA = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
    if (!isMobileUA && to.params.id) {
      console.log("REDIRECT", to);
      return navigateTo(`/vehicles/${to.params.id}/expenses`, {
        replace: true,
      });
    }
  }
});
