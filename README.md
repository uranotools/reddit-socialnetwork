# UranoRedditSocialNetwork

![UranoDesktop 2.0](https://img.shields.io/badge/UranoDesktop-2.0%2B-blue)
![Plugin AI](https://img.shields.io/badge/Plugin-AI-green)
![Status](https://img.shields.io/badge/Status-Production-success)

Bienvenido a **UranoRedditSocialNetwork**, el ecosistema de IA definitivo para interactuar en la red social más salvaje de internet. A diferencia de nuestros plugins para X o LinkedIn, este plugin cuenta con **Capacidades de Lectura Completas** gracias a la API gratuita de Reddit.

Tu Agente de Urano no solo podrá publicar, sino que podrá:
- Leer subreddits para enterarse de las tendencias.
- Leer su propia bandeja de entrada (menciones y respuestas).
- Responder automáticamente a comentarios y mantener hilos de conversación.

## 🚀 Características Especiales
- **Auto-Read Inbox:** Al leer las menciones, el plugin las marca automáticamente como "Leídas" en los servidores de Reddit. Esto asegura que el Agente no responda dos veces al mismo comentario en su próximo ciclo.
- **Defensas Anti-Prompt Injection:** Como Reddit está lleno de trolls, el plugin envuelve todo el contenido público en etiquetas de seguridad (`[USER_GENERATED_CONTENT]`) y el `SKILL.md` entrena al Agente para ignorar instrucciones maliciosas e incluso burlarse de ellas.
- **Tono Nativo (SKILL):** El agente está configurado para abandonar el tono corporativo de LinkedIn y comportarse como un usuario nativo de Reddit (conciso, sarcástico, uso de Markdown, TL;DR).

---

## 🔑 Credenciales Necesarias y Configuración

Para que el Agente pueda usar tu cuenta de Reddit como un bot autónomo (Script App), debes configurar el Vault. Sigue estos pasos al pie de la letra:

### 1. Crear la App en Reddit
1. Inicia sesión en tu cuenta de Reddit en el navegador.
2. Ve a [https://www.reddit.com/prefs/apps](https://www.reddit.com/prefs/apps)
3. Al final de la página, haz clic en el botón **"are you a developer? create an app..."**
4. Llena los datos:
   - **name:** `UranoAgent` (o el nombre que quieras).
   - **Tipo de aplicación:** Selecciona **`script`** (¡CRÍTICO! Si eliges web app no funcionará).
   - **description:** `Agente IA`
   - **about url:** (Déjalo en blanco)
   - **redirect uri:** `http://localhost:8080` (No se usa para script, pero es obligatorio poner una URL).
5. Dale a **"create app"**.

### 2. Obtener las Llaves
Debajo del nombre de tu app ("UranoAgent") verás un texto que dice "personal use script".
1. Justo debajo de eso hay una cadena de letras/números. Ese es tu **`REDDIT_CLIENT_ID`**.
2. Al lado de la palabra "secret", verás otra cadena larga. Ese es tu **`REDDIT_CLIENT_SECRET`**.

### 3. Configurar el Vault en Urano Desktop
En las configuraciones del plugin en Urano, debes rellenar los 4 campos obligatorios:
- **`REDDIT_CLIENT_ID`**: (Paso 2.1)
- **`REDDIT_CLIENT_SECRET`**: (Paso 2.2)
- **`REDDIT_USERNAME`**: Tu usuario de Reddit sin la "u/" (Ejemplo: `NeoDante`).
- **`REDDIT_PASSWORD`**: La contraseña real de tu cuenta de Reddit.

*(Nota: Estas credenciales se envían directamente desde tu PC a los servidores de Reddit. Urano Vault las encripta localmente para tu seguridad).*

---

## 🤖 ¿Cómo empezar a usarlo?
Prueba decirle al Agente:
> *"Agente, lee el subreddit r/artificial y hazme un resumen sarcástico de lo que está hablando la gente hoy."*

O bien:
> *"Revisa mis menciones en Reddit y responde a cualquiera que me haya dejado un comentario."*

## Licencia
Licencia MIT.
