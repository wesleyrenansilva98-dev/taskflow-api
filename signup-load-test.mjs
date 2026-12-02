import autocannon from 'autocannon';
import { randomUUID } from 'node:crypto';

const config = {
  url: 'https://taskflow-orpin-one.vercel.app/taskflow/user/signup',
  connections: 10,
  amount: 5000,
  timeout: 30,
  bailout: 50,
  pipelining: 1,
};

const startedAt = new Date();
let errorResponses = 0;

console.log('Iniciando teste de carga do TaskFlow...');
console.log(`Endpoint: ${config.url}`);
console.log(`Requisições: ${config.amount}`);
console.log(`Conexões: ${config.connections}`);

const result = await autocannon({
  ...config,

  requests: [
    {
      method: 'POST',

      headers: {
        'content-type': 'application/json',
      },

      setupRequest: (request) => {
        const id = randomUUID();

        return {
          ...request,
          body: JSON.stringify({
            name: `Load Test ${id}`,
            email: `loadtest_${id}@example.com`,
            password: 'TesteSenha123',
          }),
        };
      },

      onResponse: (status, body) => {
        if (status >= 400 && errorResponses < 5) {
          errorResponses++;

          console.log('\nResposta de erro:', {
            status,
            body,
          });
        }
      },
    },
  ],
});

const finishedAt = new Date();

const statusCodes = Object.entries(
  result.statusCodeStats ?? {}
).map(([status, data]) => ({
  status: Number(status),
  count: data.count,
}));

const successful = statusCodes
  .filter(item => item.status >= 200 && item.status < 300)
  .reduce((sum, item) => sum + item.count, 0);

console.log('\n========== RESULTADO ==========');

console.log(JSON.stringify({
  startedAt: startedAt.toISOString(),
  finishedAt: finishedAt.toISOString(),
  duration: result.duration,
  totalRequests: result.requests.total,
  requestsPerSecond: result.requests.average,

  latency: {
    average: result.latency.average,
    p50: result.latency.p50,
    p75: result.latency.p75,
    p90: result.latency.p90,
    p99: result.latency.p99,
    max: result.latency.max,
  },

  successful,
  failedHttp: result.non2xx,
  errors: result.errors,
  timeouts: result.timeouts,
  statusCodes,

}, null, 2));

console.log('\n========== FIM DO TESTE ==========');
