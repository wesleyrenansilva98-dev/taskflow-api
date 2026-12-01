export const CONFIG_COOKIE = {
  httpOnly: true,
  secure: false,
  sameSite: 'lax',
  path: "/",
  maxAge: 24 * 60 * 60 * 1000
}