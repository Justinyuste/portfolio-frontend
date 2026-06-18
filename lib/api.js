const API_URL = 'https://api.jyproject.my.id/api/v1';

export async function getAbout() {
  const res = await fetch(`${API_URL}/about`);
  const data = await res.json();
  return data.data;
}

export async function getProjects() {
  const res = await fetch(`${API_URL}/projects`);
  const data = await res.json();
  return data.data.data;
}

export async function getSkills() {
  const res = await fetch(`${API_URL}/skills`);
  const data = await res.json();
  return data.data;
}

export async function sendContact(formData) {
  const res = await fetch(`${API_URL}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
  return res.json();
}