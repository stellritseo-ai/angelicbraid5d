export async function submitSalonForm(formElement, formType) {
  const formData = new FormData(formElement);
  const payload = { formType };

  for (const [key, value] of formData.entries()) {
    payload[key] = typeof value === 'string' ? value.trim() : value;
  }

  const response = await fetch('/api/send-email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  let result = {};
  try {
    result = await response.json();
  } catch {
    result = {};
  }

  if (!response.ok || !result.ok) {
    throw new Error(
      result.message ||
        'Unable to send your request right now. Please try again or call (410) 598-6572.'
    );
  }

  return result;
}
