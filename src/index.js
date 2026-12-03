export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.hostname.startsWith("www.")) {
      u.hostname = u.hostname.slice(4);
      return Response.redirect(u.toString(), 301);
    }
    return env.ASSETS.fetch(req);
  },
};
