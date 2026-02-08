const fastify = require('fastify')({ logger: true });

fastify.register(require('@fastify/cors'), {
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'multipart/form-data'],
});

fastify.register(require('@fastify/env'), {
  confKey: 'config',
  dotenv: true,
  schema: {
    type: 'object',
    required: ['PORT'],
    properties: {
      PORT: { type: 'number', default: 3000 },
    }
  }
});


fastify.get('/', async (request, reply) => {
  return { hello: 'world' };
});

fastify.get('/favicon.ico', async (request, reply) => {
  return reply.code(204).send();
});

const start = async () => {
  try {
    await fastify.ready(); // ensure plugins populate fastify.config before use
    await fastify.listen({ port: fastify.config.PORT });
    fastify.log.info(`Server is running at http://localhost:${fastify.config.PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();