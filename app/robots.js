import { SITE } from "./site";
export default () => ({ rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE}/sitemap.xml` });
