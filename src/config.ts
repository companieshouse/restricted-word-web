import ApplicationConfiguration from "./ApplicationConfiguration";

const otlpEndpoint = process.env.OTEL_EXPORTER_OTLP_ENDPOINT;

const config: ApplicationConfiguration = {
    port: Number.parseInt(process.env.RESTRICTED_WORD_WEB_PORT as string),
    apiAddress: process.env.INTERNAL_API_URL as string,
    internalApiKey: process.env.CHS_INTERNAL_API_KEY as string,
    env: (process.env.NODE_ENV || "development").toLowerCase(),
    urlPrefix: "admin/restricted-word",
    session: {
        cookieName: process.env.COOKIE_NAME as string,
        cookieSecret: process.env.COOKIE_SECRET as string,
        cookieDomain: process.env.COOKIE_DOMAIN as string,
        cacheServer: process.env.CACHE_SERVER as string,
    },
    applicationNamespace: "restricted-word-web",
    baseUrl: process.env.CHS_URL ?? "",
    otel: {
        traceExporterUrl: `${otlpEndpoint}/v1/traces`,
        metricsExporterUrl: `${otlpEndpoint}/v1/metrics`,
        otelLogEnabled: process.env.OTEL_LOG_ENABLED === "true",
    },
};

const httpsProxy = process.env.HTTPS_PROXY;

if (httpsProxy) {
    const proxyUrl = new URL(httpsProxy);

    config.proxy = {
        host: proxyUrl.hostname,
        port: Number.parseInt(proxyUrl.port),
    };
}

export default config;
