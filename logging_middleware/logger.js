function logger(req, res, next) {
    const startedAt = Date.now();

    res.on("finish", () => {
        const duration = Date.now() - startedAt;
        console.log(`${req.method} ${req.originalUrl || req.url} - ${res.statusCode} - ${duration}ms`);
    });

    next();
}

module.exports = logger;
