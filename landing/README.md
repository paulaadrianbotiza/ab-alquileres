# AB Inmobiliaria · Landing Encargo de Alquiler

Landing estática (`index.html`). Vercel la publica automáticamente con cada cambio en `main`
(Root Directory del proyecto: `landing`).

## Formulario

Se envía con [FormSubmit](https://formsubmit.co) (sin servidor ni registro) a **paula@adrianbotiza.es**.

- La **primera vez** que alguien envía el formulario, FormSubmit manda un email de activación
  a paula@adrianbotiza.es. Hay que pulsar **Activate Form**; a partir de ahí llegan todas las solicitudes.
- En ese email (o en el siguiente) FormSubmit da un **código aleatorio**. Para ocultar tu email a bots,
  sustituye en `index.html` la línea
  `var FORM_ENDPOINT = 'https://formsubmit.co/ajax/paula@adrianbotiza.es';`
  por `'https://formsubmit.co/ajax/TU_CODIGO'`.
- Al pulsar *Responder* en el email, contestas directamente al cliente.
