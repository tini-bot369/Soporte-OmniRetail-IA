
import { Ticket, TicketMessage } from "../types";

const CLOUD_KEY = "neonexus_cloud_db_v1";
const SCORE_KEY = "neonexus_agent_score_v1";

export const CloudService = {
  /**
   * Simula una petición GET a la nube para obtener todos los tickets.
   */
  getAllTickets: (): Ticket[] => {
    try {
      const storedData = localStorage.getItem(CLOUD_KEY);
      if (!storedData) return [];
      
      // Necesitamos reconstruir las fechas porque JSON las guarda como strings
      const tickets: Ticket[] = JSON.parse(storedData);
      return tickets.map(t => ({
        ...t,
        createdAt: new Date(t.createdAt),
        messages: t.messages.map(m => ({
          ...m,
          timestamp: new Date(m.timestamp)
        }))
      }));
    } catch (error) {
      console.error("Error conectando con la nube:", error);
      return [];
    }
  },

  /**
   * Guarda un nuevo ticket en la nube.
   */
  addTicket: (ticket: Ticket): void => {
    const currentTickets = CloudService.getAllTickets();
    const updatedTickets = [ticket, ...currentTickets];
    localStorage.setItem(CLOUD_KEY, JSON.stringify(updatedTickets));
  },

  /**
   * Actualiza un ticket existente (para respuestas o cambios de estado).
   */
  updateTicket: (updatedTicket: Ticket): void => {
    const currentTickets = CloudService.getAllTickets();
    const index = currentTickets.findIndex(t => t.id === updatedTicket.id);
    
    if (index !== -1) {
      currentTickets[index] = updatedTicket;
      localStorage.setItem(CLOUD_KEY, JSON.stringify(currentTickets));
    }
  },

  /**
   * Limpiar la nube para reiniciar demos (Tickets).
   * NOTA: Mantiene el puntaje (SCORE_KEY) intacto.
   */
  clearCloud: (): void => {
    localStorage.removeItem(CLOUD_KEY);
    // localStorage.removeItem(SCORE_KEY); // Score persistente solicitado
  },

  /**
   * Obtiene el puntaje actual del agente
   */
  getAgentScore: (): number => {
    const score = localStorage.getItem(SCORE_KEY);
    return score ? parseInt(score, 10) : 0;
  },

  /**
   * Actualiza el puntaje del agente
   */
  updateAgentScore: (newPoints: number): number => {
    const currentScore = CloudService.getAgentScore();
    const total = currentScore + newPoints;
    localStorage.setItem(SCORE_KEY, total.toString());
    return total;
  }
};
