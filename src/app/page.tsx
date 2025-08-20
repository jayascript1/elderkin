'use client'

import React, { useState, useEffect } from 'react'
import { elderKinAI } from '@/lib/services/ai-service'

export default function HomePage() {
  const [message, setMessage] = useState('')
  const [conversation, setConversation] = useState<Array<{role: 'user' | 'assistant', content: string}>>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)

  const handleSendMessage = async () => {
    if (!message.trim() || isLoading) return

    const userMessage = message.trim()
    setMessage('')
    setIsLoading(true)

    // Add user message to conversation
    const newConversation = [...conversation, { role: 'user' as const, content: userMessage }]
    setConversation(newConversation)

    try {
      // Create context for ElderKin
      const context = {
        messages: newConversation,
        userLifeContext: elderKinAI.extractLifeContext(newConversation),
        previousAdvice: conversation
          .filter(msg => msg.role === 'assistant')
          .map(msg => msg.content.substring(0, 100)) // First 100 chars of previous advice
      }

      // Get ElderKin's wisdom
      const response = await elderKinAI.generateResponse(userMessage, context)
      
      // Add ElderKin's response to conversation
      setConversation([...newConversation, { role: 'assistant' as const, content: response }])
    } catch (error) {
      console.error('Failed to get ElderKin\'s wisdom:', error)
      setConversation([...newConversation, { 
        role: 'assistant' as const, 
        content: 'I apologize, but I seem to have lost my connection to the wisdom. Please try again.' 
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  // Dark mode toggle
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
  }

  // Apply dark mode to document
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-4xl mx-auto p-4">
        {/* Header */}
        <div className="text-center mb-8 pt-8 relative">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="absolute top-0 right-0 p-3 rounded-full bg-amber-100 dark:bg-gray-700 hover:bg-amber-200 dark:hover:bg-gray-600 transition-colors shadow-lg"
            title="Toggle dark mode"
          >
            {isDarkMode ? (
              <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </button>
          
          <div className="mb-6">
            <h1 className="text-5xl font-bold mb-4 text-amber-800 dark:text-amber-200 font-serif">
              ElderKin
            </h1>
            <p className="text-2xl text-amber-700 dark:text-amber-300 mb-3 font-medium">
              Your Wise Elder Advisor
            </p>
            <p className="text-lg text-amber-600 dark:text-amber-400 max-w-2xl mx-auto leading-relaxed mb-4">
              Access timeless wisdom and life guidance from an AI elder who provides perspective, advice, and generational insights for your life's journey.
            </p>
            
            {/* Simple Status */}
            <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              <div className="w-2 h-2 rounded-full mr-2 bg-green-500"></div>
              ElderKin is providing timeless wisdom
            </div>
          </div>
        </div>

        {/* Chat Container */}
        <div className="bg-white/80 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-2xl max-w-3xl mx-auto border border-amber-200/50 dark:border-amber-700/30">
          {/* Chat Messages */}
          <div className="h-96 overflow-y-auto p-6 border-b border-amber-200/50 dark:border-amber-700/30">
            {conversation.length === 0 ? (
              <div className="text-center text-amber-600 dark:text-amber-400 mt-16">
                <div className="text-7xl mb-6">🧙‍♂️</div>
                <p className="text-xl mb-4 font-medium">Welcome, seeker of wisdom.</p>
                <div className="max-w-2xl mx-auto text-base leading-relaxed">
                  <p className="mb-4">
                    I am ElderKin, your guide through life's challenges and decisions. I bring you the wisdom of generations, 
                    offering perspective that comes from deep understanding of human nature and life's patterns.
                  </p>
                  <p className="mb-4 font-medium">
                    What wisdom do you seek today?
                  </p>
                  <ul className="text-left max-w-md mx-auto space-y-2 text-sm">
                    <li>• Life decisions and crossroads</li>
                    <li>• Relationships and family matters</li>
                    <li>• Career and personal growth</li>
                    <li>• Health and well-being guidance</li>
                    <li>• Spiritual and philosophical questions</li>
                    <li>• Traditional wisdom and cultural insights</li>
                  </ul>
                  <p className="mt-6 text-sm opacity-75">
                    Share your thoughts, concerns, or questions. I'm here to offer guidance, perspective, and wisdom.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {conversation.map((msg, index) => (
                  <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-3/4 p-4 rounded-2xl ${
                      msg.role === 'user' 
                        ? 'bg-amber-600 text-white ml-auto shadow-lg' 
                        : 'bg-amber-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 border border-amber-200/50 dark:border-amber-700/30 shadow-lg'
                    }`}>
                      <div className="text-sm mb-2 opacity-75 font-medium">
                        {msg.role === 'user' ? 'You' : 'ElderKin'}
                      </div>
                      <div className="whitespace-pre-wrap leading-relaxed">{msg.content}</div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-amber-50 dark:bg-gray-700 p-4 rounded-2xl border border-amber-200/50 dark:border-amber-700/30 shadow-lg">
                      <div className="text-sm mb-2 opacity-75 font-medium">ElderKin</div>
                      <div className="flex items-center gap-3">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                          <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        </div>
                        <span className="text-sm text-amber-600 dark:text-amber-400">Contemplating wisdom...</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
            
          {/* Input Area */}
          <div className="p-6">
            <div className="flex gap-3">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Share your thoughts, questions, or seek wisdom... (Press Enter to send)"
                className="flex-1 p-4 border border-amber-300 dark:border-amber-600 rounded-xl resize-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white/80 dark:bg-gray-700/80 text-gray-900 dark:text-white placeholder-amber-500 dark:placeholder-amber-400 shadow-inner"
                rows={2}
                disabled={isLoading}
              />
              <button
                onClick={handleSendMessage}
                disabled={!message.trim() || isLoading}
                className="px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-xl hover:from-amber-700 hover:to-orange-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-200 shadow-lg font-medium"
              >
                {isLoading ? '...' : 'Seek Wisdom'}
              </button>
            </div>
            <div className="text-xs text-amber-500 dark:text-amber-400 mt-3 text-center">
              Your conversations with ElderKin are private and secure
            </div>
          </div>
        </div>

        {/* Wisdom Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 max-w-3xl mx-auto">
          <div className="p-6 bg-white/80 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl border border-amber-200/50 dark:border-amber-700/30 shadow-xl text-center">
            <div className="text-amber-600 text-3xl mb-3">🧙‍♂️</div>
            <h3 className="font-semibold mb-2 text-amber-800 dark:text-amber-200">Elder Wisdom</h3>
            <p className="text-sm text-amber-600 dark:text-amber-400">Generational insights and life guidance</p>
          </div>
          
          <div className="p-6 bg-white/80 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl border border-amber-200/50 dark:border-amber-700/30 shadow-xl text-center">
            <div className="text-amber-600 text-3xl mb-3">💭</div>
            <h3 className="text-amber-800 dark:text-amber-200 font-semibold mb-2">Life Perspective</h3>
            <p className="text-sm text-amber-600 dark:text-amber-400">Timeless advice for modern challenges</p>
          </div>
          
          <div className="p-6 bg-white/80 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl border border-amber-200/50 dark:border-amber-700/30 shadow-xl text-center">
            <div className="text-amber-600 text-3xl mb-3">🔒</div>
            <h3 className="font-semibold mb-2 text-amber-800 dark:text-amber-200">Private Guidance</h3>
            <p className="text-sm text-amber-600 dark:text-amber-400">Secure, confidential conversations</p>
          </div>
        </div>
      </div>
    </div>
  )
}