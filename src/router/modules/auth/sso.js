import auth from "@/views/modules/auth/sso/auth-sso.vue";
import guest from "@/middleware/guest";

const sso = [
  {
    path: "/auth",
    name: "auth.sso",
    component: auth,
    meta: {
      middleware: [guest],
    },
  },
  {
    path: "/auth/callback",
    name: "auth.sso.callback",
    component: auth,
    props: (route) => ({ query: route.query }),
    meta: {
      middleware: [guest],
    },
  },
  {
    path: "/auth/terminos-y-condiciones",
    name: "auth.sso.terminsandcondition",
    component: () => import('@/views/terminsandcondition/TerminsAndCondition')
  },
];

export { sso };
