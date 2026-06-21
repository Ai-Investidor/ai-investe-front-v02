const routes = [
  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      {
        path: "",
        redirect: "/ia-chat",
        component: () => import("pages/IndexPage.vue"),
      },
      {
        path: "ia-chat",
        component: () => import("pages/Chat/PageChat.vue"),
        meta: { label: "IA Chat" },
      },
    ],
  },

  // Auth routes — wrapped in AuthLayout (split-screen branding + form)
  {
    path: "/",
    component: () => import("layouts/AuthLayout.vue"),
    children: [
      {
        path: "login",
        component: () => import("pages/Login/PageLogin.vue"),
        meta: { isPublic: true },
      },
      {
        path: "cadastro",
        component: () => import("pages/Register/PageRegister.vue"),
        meta: { isPublic: true },
      },
      {
        path: "esqueceu-senha",
        component: () => import("pages/ForgotPassword/PageForgotPassword.vue"),
        meta: { isPublic: true },
      },
      {
        path: "confirmar-email",
        component: () => import("pages/ConfirmEmail/PageConfirmEmail.vue"),
        meta: { isPublic: true },
      },
      {
        path: "nova-senha",
        component: () => import("pages/ResetPassword/PageResetPassword.vue"),
        meta: { isPublic: true },
      },
    ],
  },

  // Always leave this as last one
  {
    path: "/:catchAll(.*)*",
    component: () => import("pages/ErrorNotFound.vue"),
  },
];

export default routes;
