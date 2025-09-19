// Este arquivo faz a ponte entre o Frontend e o Backend
class TaskdunAPIService {
  // URL do seu backend
  private baseURL =
    'https://stackblitzstartersjzfxkb4c-ymrw--3001--96435430.local-credentialless.webcontainer.io/api';

  // Função para testar se o backend está vivo
  async testConnection() {
    const response = await fetch(`${this.baseURL.replace('/api', '')}/health`);
    return response.json();
  }

  // Função para enviar as respostas e gerar P.E.N.S.E.
  async generatePENSE(answers: Record<string, string>) {
    const response = await fetch(`${this.baseURL}/onboarding/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(answers),
    });
    return response.json();
  }

  // Função para verificar o status
  async checkStatus(sessionId: string) {
    const response = await fetch(
      `${this.baseURL}/onboarding/status/${sessionId}`
    );
    return response.json();
  }
}

export default new TaskdunAPIService();
