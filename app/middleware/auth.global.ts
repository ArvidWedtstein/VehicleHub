export default defineNuxtRouteMiddleware(async (to) => {
  if (to.meta.auth === false || to.path === "/login") return;

  const user = useSupabaseUser();
  if (user.value) return;

  const supabase = useSupabaseClient();
  const { data } = await supabase.auth.getUser();

  if (!data?.user) {
    return navigateTo("/login");
  }
});
