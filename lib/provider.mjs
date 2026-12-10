const defaultBaseUrl = 'https://api.openai.com/v1';
const localHosts = new Set(['localhost', '127.0.0.1', '[::1]']);

export function positiveInteger(value, name) {
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < 1 || !/^\d+$/.test(value)) {
    throw new Error(`${name} must be a positive integer.`);
  }
  return number;
}

export function createProvider(env) {
  const baseUrl = env.VGX_BASE_URL?.trim() || defaultBaseUrl;
  const model = env.VGX_MODEL?.trim() || 'gpt-5-mini';
  const executorModel = env.VGX_EXECUTOR_MODEL?.trim() || model;
  const timeout = positiveInteger(env.VGX_TIMEOUT_MS ?? '60000', 'VGX_TIMEOUT_MS');
  if (timeout > 2_147_483_647) throw new Error('VGX_TIMEOUT_MS is too large.');

  let url;
  try {
    url = new URL(baseUrl);
  } catch {
    throw new Error('VGX_BASE_URL must be an absolute URL.');
  }
  const local = localHosts.has(url.hostname);
  if ((url.protocol !== 'https:' && !(url.protocol === 'http:' && local)) ||
      url.username || url.password || url.search || url.hash) {
    throw new Error('VGX_BASE_URL must use HTTPS (or loopback HTTP) without credentials, query, or fragment.');
  }
  const openAI = url.origin === 'https://api.openai.com';
  const apiKey = env.VGX_API_KEY?.trim() || (openAI ? env.OPENAI_API_KEY?.trim() : undefined);
  if (!apiKey && !local) {
    throw new Error(openAI ? 'Set OPENAI_API_KEY or VGX_API_KEY.' : 'Set VGX_API_KEY for the custom endpoint.');
  }
  url.pathname = `${url.pathname.replace(/\/+$/, '')}/chat/completions`;
  const headers = { 'content-type': 'application/json' };
  if (apiKey) headers.authorization = `Bearer ${apiKey}`;

  return async function complete({ instructions, input, json = false, maxTokens, execute = false }) {
    const body = {
      model: execute ? executorModel : model,
      messages: [
        { role: 'system', content: instructions },
        { role: 'user', content: JSON.stringify(input) },
      ],
      max_completion_tokens: maxTokens,
      ...(json && { response_format: { type: 'json_object' } }),
      ...(openAI && { store: false }),
    };
    let response;
    try {
      response = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
        redirect: 'manual',
        signal: AbortSignal.timeout(timeout),
      });
    } catch (error) {
      if (error.name === 'TimeoutError') throw new Error('The model request timed out.');
      throw new Error('Could not reach the model endpoint.');
    }
    if (!response.ok) {
      await response.body?.cancel();
      if (response.status === 401 || response.status === 403) {
        throw new Error(`The provider rejected the credentials or model access (HTTP ${response.status}).`);
      }
      if (response.status === 429) throw new Error('The provider rate limit or usage quota was reached (HTTP 429).');
      throw new Error(`The model endpoint returned HTTP ${response.status}.`);
    }

    let result;
    try {
      result = await response.json();
    } catch (error) {
      if (error.name === 'TimeoutError') throw new Error('The model request timed out.');
      throw new Error('The provider returned an invalid response.');
    }
    const choice = result?.choices?.[0];
    if (choice?.message?.refusal || choice?.finish_reason === 'content_filter') {
      throw new Error('The provider declined this request.');
    }
    if (choice?.finish_reason === 'length') {
      throw new Error(execute
        ? 'The answer exceeded its token budget. Increase --max-output-tokens.'
        : 'The model output was cut off. Narrow the request or choose a different VGX_MODEL.');
    }
    const content = choice?.message?.content;
    if (choice?.finish_reason !== 'stop' || typeof content !== 'string' || !content.trim()) {
      throw new Error('The provider returned no complete text.');
    }
    if (!json) return content.trim();
    try {
      return JSON.parse(content);
    } catch {
      throw new Error('The provider returned invalid JSON.');
    }
  };
}
