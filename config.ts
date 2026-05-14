export const UranoRedditSocialNetworkConfig = {
    name: "UranoRedditSocialNetwork",
    description: "Gestor autónomo de Reddit. Lee subreddits, menciones, publica hilos y responde comentarios de manera conversacional.",
    icon: "PiRedditLogoFill",
    category: "Social",
    enabledPlugins: ['Manager'],
    settings: [
        {
            name: "REDDIT_CLIENT_ID",
            type: "password",
            title: "Client ID (App de Reddit)"
        },
        {
            name: "REDDIT_CLIENT_SECRET",
            type: "password",
            title: "Client Secret"
        },
        {
            name: "REDDIT_USERNAME",
            type: "password",
            title: "Usuario de Reddit"
        },
        {
            name: "REDDIT_PASSWORD",
            type: "password",
            title: "Contraseña de Reddit"
        }
    ],

    pluginSchemas: {
        Manager: {
            actions: {
                read_subreddit: {
                    label: '🔍 Leer Subreddit',
                    description: 'Lee los posts más populares (hot) de un subreddit específico. Retorna los IDs de los posts (t3_xxx) y su contenido.',
                    fields: [
                        { name: 'subreddit', type: 'required', label: 'Nombre del subreddit sin el prefijo (ej: startups, artificial)' },
                        { name: 'limit', type: 'text', label: 'Cantidad de posts a leer (máximo 10, default 5)' }
                    ]
                },
                read_mentions: {
                    label: '📬 Leer Menciones e Inbox',
                    description: 'Revisa la bandeja de entrada del bot en busca de nuevos comentarios y menciones no leídas. MARCA AUTOMÁTICAMENTE TODOS COMO LEÍDOS.',
                    fields: []
                },
                post_thread: {
                    label: '📝 Publicar Hilo',
                    description: 'Publica un nuevo hilo (post de texto) en un subreddit.',
                    fields: [
                        { name: 'subreddit', type: 'required', label: 'Subreddit destino' },
                        { name: 'title', type: 'required', label: 'Título llamativo del hilo' },
                        { name: 'text', type: 'prompt', label: 'Contenido del post (usa Markdown de Reddit)' }
                    ]
                },
                reply_to: {
                    label: '💬 Responder a un Post/Comentario',
                    description: 'Responde a un post o a un comentario específico usando su Thing ID (parentId).',
                    fields: [
                        { name: 'parentId', type: 'required', label: 'ID completo del post (t3_xxx) o del comentario (t1_xxx)' },
                        { name: 'text', type: 'prompt', label: 'Texto de la respuesta (usa Markdown de Reddit)' }
                    ]
                }
            }
        }
    }
};
