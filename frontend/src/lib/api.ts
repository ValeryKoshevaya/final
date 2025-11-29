const API_URL = "";

export interface User {
  id: number;
  email: string;
  name: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  cover: string;
}

export interface Quote {
  id: number;
  text: string;
  bookId: number;
  userId: number;
  createdAt: string;
  bookTitle?: string;
  authorName?: string;
}

interface AuthResponse {
  user: User;
  token: string;
}

class ApiClient {
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem("auth_token");
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem("auth_token", token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem("auth_token");
  }

  private async request(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<any> {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    if (this.token) {
      (headers as any).Authorization = `Bearer ${this.token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Auth endpoints
  async register(email: string, password: string, name: string) {
    const data = await this.request("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password, name }),
    });
    this.setToken(data.token);
    return data.user;
  }

  async login(email: string, password: string) {
    const data = await this.request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    this.setToken(data.token);
    return data.user;
  }

  logout() {
    this.clearToken();
  }

  isAuthenticated() {
    return !!this.token;
  }

  // Book endpoints
  async getBooks() {
    return this.request("/books");
  }

  async createBook(title: string, author: string, cover: string) {
    return this.request("/books", {
      method: "POST",
      body: JSON.stringify({ title, author, cover }),
    });
  }

  // Quote endpoints
  async getQuotes() {
    return this.request("/quotes");
  }

  async createQuote(text: string, bookId: number) {
    return this.request("/quotes", {
      method: "POST",
      body: JSON.stringify({ text, bookId }),
    });
  }
}

export const apiClient = new ApiClient();
