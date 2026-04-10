// all values will come from the .env file
export const authConfig = {
  issuer: "https://pnb-auth-stage.isupay.in/application/o/pnb/",
  authorizationEndpoint:
    import.meta.env.VITE_AUTHORIZATION_ENDPOINT,
  tokenEndpoint:
    import.meta.env.VITE_TOKEN_ENDPOINT,
  clientId: "SaDG8kozoNOUC07Uv46et8",
  redirectUri: "http://localhost:3000/redirected",
  scopes: [
    "openid",
    "profile",
    "email",
    "offline_access",
    "authorities",
    "privileges",
    "user_name",
    "created",
    "adminName",
    "bankCode",
    "goauthentik.io/api",
  ],
};
