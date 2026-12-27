import { Analytics, type BeforeSend } from "@vercel/analytics/react";

// El panel no se mide: no son visitas de clientes y el enlace de /admin/reset-password
// lleva el token en la URL, que no debe salir hacia un servicio de métricas.
const skipAdmin: BeforeSend = (event) =>
  /^\/admin(\/|$)/.test(new URL(event.url, window.location.origin).pathname) ? null : event;

export function SiteAnalytics() {
  return <Analytics beforeSend={skipAdmin} />;
}
