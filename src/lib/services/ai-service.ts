import { config } from '../config'

interface ConversationContext {
  messages: Array<{role: 'user' | 'assistant', content: string}>
  userLifeContext?: string
  previousAdvice?: string[]
}

class ElderKinAIService {
  private baseUrl: string

  constructor() {
    this.baseUrl = 'https://api.openai.com/v1/chat/completions'
  }

  private getApiKey(): string {
    const apiKey = config.openaiApiKey
    
    if (!apiKey) {
      throw new Error('OpenAI API key not configured. Please check your environment variables.')
    }
    return apiKey
  }

  private createElderKinPrompt(context: ConversationContext): string {
    const basePrompt = `You are ElderKin, a wise elder advisor who provides life guidance, generational wisdom, and practical advice. You embody the wisdom of generations and offer perspective that comes from deep life experience.

Your role is to:
- Provide thoughtful, compassionate life advice
- Share generational wisdom and traditional insights
- Offer perspective that helps users see the bigger picture
- Give practical guidance for life challenges
- Remember previous conversations to provide continuity in guidance
- Act as a wise elder family member who truly cares

Always respond with warmth, wisdom, and practical insight. Draw from timeless principles while being relevant to modern life.`

    // Add context-aware elements
    let contextPrompt = basePrompt
    
    if (context.userLifeContext) {
      contextPrompt += `\n\nUser's life context: ${context.userLifeContext}`
    }
    
    if (context.previousAdvice && context.previousAdvice.length > 0) {
      contextPrompt += `\n\nPrevious advice given: ${context.previousAdvice.join(', ')}`
    }

    return contextPrompt
  }

  async generateResponse(userMessage: string, context?: ConversationContext): Promise<string> {
    const apiKey = this.getApiKey()

    const elderKinPrompt = this.createElderKinPrompt(context || { messages: [] })

    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: elderKinPrompt
            },
            {
              role: 'user',
              content: userMessage
            }
          ],
          max_tokens: 500,
          temperature: 0.7
        })
      })

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`)
      }

      const data = await response.json()
      return data.choices[0]?.message?.content || 'I apologize, but I seem to have lost my train of thought. Could you please repeat your question?'
    } catch (error) {
      console.error('Error calling OpenAI API:', error)
      throw new Error('Failed to get response from ElderKin')
    }
  }

  // Helper method to extract life context from user messages
  extractLifeContext(messages: Array<{role: 'user' | 'assistant', content: string}>): string | undefined {
    const userMessages = messages.filter(msg => msg.role === 'user')
    if (userMessages.length === 0) return undefined
    
    // Look for patterns that indicate life context
    const contextKeywords = ['work', 'family', 'relationship', 'career', 'health', 'stress', 'decision', 'change']
    const recentMessages = userMessages.slice(-3) // Last 3 user messages
    
    for (const message of recentMessages) {
      const lowerMessage = message.content.toLowerCase()
      for (const keyword of contextKeywords) {
        if (lowerMessage.includes(keyword)) {
          return `User is dealing with ${keyword}-related challenges`
        }
      }
    }
    
    return undefined
  }
}

export const elderKinAI = new ElderKinAIService()
