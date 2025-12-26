// VERSIÓN OPTIMIZADA
import path from "path";

export default ({ env }) => {
  // 1. Lógica condicional basada en el ENTORNO.
  if (env("NODE_ENV") === "production") {
    // 2. Bloque de configuración EXCLUSIVO para producción.
    return {
      connection: {
        client: "postgres", // Fija el cliente a postgres, no es necesario que sea una variable.
        connection: {
          connectionString: env("DATABASE_URL"), // Usa LA ÚNICA variable que Render nos dará.
          ssl: {
            rejectUnauthorized: env.bool("DATABASE_SSL_SELF", false), // Configuración específica para la seguridad de Render.
          },
        },
        debug: false,
      },
    };
  }

  // 3. Bloque de configuración EXCLUSIVO para desarrollo.
  return {
    connection: {
      client: "sqlite",
      connection: {
        filename: path.join(
          __dirname,
          "..",
          "..",
          env("DATABASE_FILENAME", ".tmp/data.db")
        ),
      },
      useNullAsDefault: true,
    },
  };
};
