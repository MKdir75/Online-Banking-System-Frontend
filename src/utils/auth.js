// Refresh access token using refresh token
export async function refreshAccessToken() {
  const res = await fetch(`${process.env.REACT_APP_API_URL}/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh: localStorage.getItem("refresh") }),
  });

  if (res.ok) {
    const data = await res.json();
    localStorage.setItem("access", data.access); 
    return data.access;
  } else {
    throw new Error("Unable to refresh token");
  }
}

// Helper to get current access token (auto-refresh if expired)
export async function getAccessToken() {
  let token = localStorage.getItem("access");

  const testRes = await fetch(`${process.env.REACT_APP_API_URL}/accounts/`, {
    method: "GET",
    headers: { "Authorization": `Bearer ${token}` }
  });

  if (testRes.status === 401 || testRes.status === 403) {
    token = await refreshAccessToken();
  }

  return token;
}
