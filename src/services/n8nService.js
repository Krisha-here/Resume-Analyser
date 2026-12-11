const REQUEST_TIMEOUT_MS = 60_000;

export function normalizeAnalysisResponse(payload) {
  const response = Array.isArray(payload) ? payload[0] : payload;
  if (!response || typeof response !== 'object' || Array.isArray(response)) {
    throw new Error('The webhook returned an unexpected response. Check that n8n responds with a JSON object.');
  }
  if (response.success === false) {
    throw new Error(response.message || response.error || 'The analysis could not be completed. Please try again.');
  }
  return response;
}

export function buildResumeFormData(
  { fullName, email, resumeFile, targetRole, jobDescription },
  { formMode, submittedAt = new Date().toISOString(), formTrigger = false } = {},
) {
  const formData = new FormData();
  const fieldNames = formTrigger
    ? ['field-0', 'field-1', 'field-2', 'field-3', 'field-4']
    : ['Full Name', 'Email', 'Resume', 'Target Job Role', 'Job Description'];

  formData.append(fieldNames[0], fullName);
  formData.append(fieldNames[1], email);
  formData.append(fieldNames[2], resumeFile, resumeFile.name);
  formData.append(fieldNames[3], targetRole);
  formData.append(fieldNames[4], jobDescription);

  if (!formTrigger) {
    formData.append('submittedAt', submittedAt);
    formData.append('formMode', formMode);
  }
  return formData;
}

export async function submitResume({ fullName, email, resumeFile, targetRole, jobDescription }) {
  const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    throw new Error('The analysis service is not configured yet. Add VITE_N8N_WEBHOOK_URL to your local environment.');
  }

  let url;
  try {
    url = new URL(webhookUrl);
  } catch {
    throw new Error('The configured webhook URL is invalid. Check VITE_N8N_WEBHOOK_URL.');
  }
  if (!['http:', 'https:'].includes(url.protocol)) {
    throw new Error('The configured webhook URL must use HTTP or HTTPS.');
  }

  const formTrigger = /^\/form(?:-test)?\//.test(url.pathname);
  const formData = buildResumeFormData(
    { fullName, email, resumeFile, targetRole, jobDescription },
    { formMode: import.meta.env.PROD ? 'production' : 'test', formTrigger },
  );

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    let response;
    try {
      response = await fetch(url, {
        method: 'POST',
        body: formData,
        signal: controller.signal,
      });
    } catch (error) {
      if (error.name === 'AbortError') {
        throw new Error('The request timed out. Your resume was not confirmed as processed; please try again.');
      }
      throw new Error('Could not reach the analysis service. Check your connection and the n8n CORS settings.');
    }

    const responseText = await response.text();
    const contentType = response.headers.get('content-type') || '';
    if (response.ok && formTrigger && !contentType.includes('application/json')) {
      return { success: true, submissionAccepted: true };
    }

    let payload;
    try {
      payload = responseText ? JSON.parse(responseText) : null;
    } catch {
      if (!response.ok) {
        throw new Error(`The analysis service returned an error (${response.status}). Please try again later.`);
      }
      throw new Error('The webhook responded without valid JSON. Configure n8n to return a JSON response.');
    }

    if (!response.ok) {
      const message = payload?.message || payload?.error;
      throw new Error(message || `The analysis service returned an error (${response.status}). Please try again later.`);
    }
    return normalizeAnalysisResponse(payload);
  } finally {
    window.clearTimeout(timeoutId);
  }
}