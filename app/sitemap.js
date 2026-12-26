export default function sitemap() {
  const baseUrl = "https://belfaida-portfolio.vercel.app";

  const routes = [
    "",
    "/skills",
    "/resume",
    "/work",
/*     "/blogs", */
    "/contact"
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}