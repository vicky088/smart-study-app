import dotenv from "dotenv";
import admin from "firebase-admin";


dotenv.config({ path: "./config.env" });


if (!process.env.FIREBASE_PROJECT_ID || !process.env.FIREBASE_PRIVATE_KEY || !process.env.FIREBASE_CLIENT_EMAIL) {
  console.error("❌ Missing one or more Firebase environment variables");
  process.exit(1);
}


const serviceAccount = 
 {
  type: "service_account",
  project_id: "study-ai-c5e5d",
  private_key_id: "90935dbfb00df1f88baffba67e9bc52dbf6932c0",
  private_key: "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDEOnHTB12iTkks\nlRjrqtGwoYg9aLYXZf9HYTdN2/JfsxPWRwI0M2C7H4pOx9pxIAwbbKMwZeqQalVh\nFFZo62pYUXsgWTJIqMd8R4zETe4ThCVzQXUPJJ5/9zlT5Mh33+ehByajKeuH/IEv\n8fLGfZXhGCcr9aOYLDoeFRt+lRYI4sW9MA701hLBC53R9bvsQnlOQVlpqvvClj1y\nFzTJI2gpZH7NIqgsx0e8mt/T8Re26MtEOc3Ka97xjX/IyfKrQSyAcOA/VJkQ2JLR\nFabw7nxeAF5G1Je6sVV5ok0D+IYHBzuBa0fytcVqDKX7t8Aqra7xLa1r3/yaez0D\nBslroDPLAgMBAAECggEADmBfzX+5JvaIWulTiZSax0+WXTVqPd2drducAyrNn6BN\noEHUkgF/oUYGyo3O3cHk0S+M5zNYU5tOxQ2J5Sb2RCE4HZ8bVYJ0FxFg6VLyUeC5\nI7AUhPcAW8y/mPtmio3PeRc+h+6+0Fg6GMqnqE40KGkuGYTmJvR6j5CpUoVWt3DR\nBoEE1p5dIedNps7X1rwdJsCl83yYXAejUOjE7BDm2JsYe58JluVOiNyDOAilY9hC\nKwlEdJHWGtB2Dd3jew0y8klz86Z8CwIqlmUYpTLqvg9/OOehKdvNgvlj7I2b/oxW\nOPVq4VUvv8xNSzIlCn+7Xso/tEXpMyWBKblA2yfFTQKBgQDje/tXVwpYvgTKxBZo\nlzAQnX0jNw+I9EnCKT0hNBmiI5d4QtWJmOrBbqsNgwlCfviMSCcGvEmBXzxjMeVP\npwxXnhoNavv2pUxRQ5CZzP/NMhmMq4JazmKIdTqcXjFgVwbikVgBRik8tWFSb+Fv\nd/fJ0UKxYyGOXV1FeH6fctq3twKBgQDc03OBi8OVGjkLuU/5zzkR0W8ANRV/nzGQ\nm9Wv1eFxs7JBfzXV4kTlTkflexzp5+b33wTqabCojay+Tt2G8sn1WtBEJgfgRI/u\nB2sjJPf9vBxHwv8qviMrBsGWXY8HZS4vcRFJCIRD+zsrepeuomhhKizN4y0XP+Dt\n9Wjc4XccjQKBgQC0RxADwm3nsAcaLdXYY2Bq+nQuUTdVgMtnPMk+JAzgarZiTwzt\nM6tvSeXzGlJfSUJt4cxT0Smrhi7UKbmhqy/jy963nX46k/rsN9BDoqtiEX8f9Nek\nYQTDQawGObuFrtI9AZQtxk1t2AxdiV6tuPQ9E0J4U6hHK4R8RqaKdDoS9wKBgQC4\n83kopVC4TvA8e4caaY8Y91qKx+srqr+uqHZ/ARoDS0gfR1Zlv0+I5tmcwFJlLk/q\nhyXs13yYj6CA/DjaT/sKvnb0vQ2XrpUF/bykANCb+bON/yoMOJfn746wS8gBn6Lh\nJUge7T0qWv8h2Vm1cF0QFGzWPFGFyYCwjPy5EzXZ+QKBgAYhy4gvSwx9jGpUgqgl\nB9tuvZTeZYSFLoymUB2p5uG32JTJZqxQZxTYxjz66FPASpk5e2azXA5EnrbzgXPD\n3Y2HLj9mdFzm+kcC9fYv4araIDuMjzsny7XxM94+wOhvT4yjSE8qAdlOSdTLfa/3\nGJx/BdLD2xK8BibjJBfIFdLU\n-----END PRIVATE KEY-----\n",
  client_email: "firebase-adminsdk-fbsvc@study-ai-c5e5d.iam.gserviceaccount.com",
  client_id: "103615809440630810137",
  auth_uri: "https://accounts.google.com/o/oauth2/auth",
  token_uri: "https://oauth2.googleapis.com/token",
  auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
  client_x509_cert_url: "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-fbsvc%40study-ai-c5e5d.iam.gserviceaccount.com",
  universe_domain: "googleapis.com"
}


admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

console.log("🔥 Firebase Admin Initialized Successfully");

export default admin;