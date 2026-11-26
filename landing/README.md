# AB Inmobiliaria · Landing Encargo de Alquiler

Landing estática (`index.html`) + función serverless (`api/contact.js`) que envía el formulario a **info@adrianbotiza.es** mediante [Resend](https://resend.com).

## Estructura

```
index.html            Landing
logo.png, favicon.png, apple-touch-icon.png
api/contact.js        POST /api/contact → email
package.json
```

## Publicar

1. Sube la carpeta a un repo de GitHub.
2. En Vercel: **Add New → Project → Import** el repo. Framework preset: **Other**. Sin build command.
3. Crea una cuenta en Resend y una API key.
4. En Vercel → Project → **Settings → Environment Variables** añade:
   - `RESEND_API_KEY` = tu API key
   - `CONTACT_FROM` = `Web AB Inmobiliaria <web@adrianbotiza.es>` *(cuando verifiques el dominio)*
5. **Redeploy** para que coja las variables.

### Sobre el remitente

- **Sin verificar dominio:** se usa `onboarding@resend.dev`, pero Resend solo deja enviar al email con el que creaste la cuenta. Crea la cuenta de Resend con `info@adrianbotiza.es` y funcionará desde el primer día.
- **Recomendado:** en Resend → Domains añade `adrianbotiza.es`, pon los registros DNS que te indique y define `CONTACT_FROM`. Así los correos no caen en spam.

El email llega con *Responder a* = email del cliente, así que basta con contestar.

## Probar en local

```bash
npm i -g vercel
vercel dev   # http://localhost:3000
```
