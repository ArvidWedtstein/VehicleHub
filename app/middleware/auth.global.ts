export default defineNuxtRouteMiddleware(async (to) => {
  if (to.meta.auth === false || to.path === "/login") return;

  const user = useSupabaseUser();
  if (user.value) return;

  const supabase = useSupabaseClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session?.user) {
    return navigateTo("/login");
  }
});
