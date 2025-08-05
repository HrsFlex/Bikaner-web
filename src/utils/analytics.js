// Analytics utility functions for tracking user behavior
// This is a mock implementation - replace with actual analytics service (Google Analytics, Mixpanel, etc.)

class Analytics {
  constructor() {
    this.isEnabled = true
    this.sessionId = this.generateSessionId()
    this.userId = this.getUserId()
  }

  generateSessionId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  getUserId() {
    let userId = localStorage.getItem('bikaner-user-id')
    if (!userId) {
      userId = 'user_' + Date.now().toString(36) + Math.random().toString(36).substr(2)
      localStorage.setItem('bikaner-user-id', userId)
    }
    return userId
  }

  // Track page views
  trackPageView(page, title = '') {
    if (!this.isEnabled) return
    
    const event = {
      type: 'page_view',
      page,
      title,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.userId,
      url: window.location.href,
      referrer: document.referrer
    }
    
    this.sendEvent(event)
    console.log('📊 Page View:', event)
  }

  // Track product views
  trackProductView(product) {
    if (!this.isEnabled) return

    const event = {
      type: 'product_view',
      productId: product.id,
      productName: product.name,
      category: product.category,
      price: product.price,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.userId
    }

    this.sendEvent(event)
    console.log('👁️ Product View:', event)
  }

  // Track add to cart events
  trackAddToCart(product, quantity = 1) {
    if (!this.isEnabled) return

    const event = {
      type: 'add_to_cart',
      productId: product.id,
      productName: product.name,
      category: product.category,
      price: product.price,
      quantity,
      value: product.price * quantity,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.userId
    }

    this.sendEvent(event)
    console.log('🛒 Add to Cart:', event)
  }

  // Track remove from cart events
  trackRemoveFromCart(product, quantity = 1) {
    if (!this.isEnabled) return

    const event = {
      type: 'remove_from_cart',
      productId: product.id,
      productName: product.name,
      quantity,
      value: product.price * quantity,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.userId
    }

    this.sendEvent(event)
    console.log('🗑️ Remove from Cart:', event)
  }

  // Track wishlist actions
  trackWishlistAction(action, product) {
    if (!this.isEnabled) return

    const event = {
      type: 'wishlist_action',
      action, // 'add' or 'remove'
      productId: product.id,
      productName: product.name,
      category: product.category,
      price: product.price,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.userId
    }

    this.sendEvent(event)
    console.log('❤️ Wishlist Action:', event)
  }

  // Track search events
  trackSearch(query, resultsCount = 0) {
    if (!this.isEnabled) return

    const event = {
      type: 'search',
      query,
      resultsCount,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.userId
    }

    this.sendEvent(event)
    console.log('🔍 Search:', event)
  }

  // Track checkout steps
  trackCheckoutStep(step, orderData = {}) {
    if (!this.isEnabled) return

    const event = {
      type: 'checkout_step',
      step, // 'started', 'delivery_info', 'payment_info', 'completed'
      orderValue: orderData.total || 0,
      itemCount: orderData.itemCount || 0,
      paymentMethod: orderData.paymentMethod || '',
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.userId
    }

    this.sendEvent(event)
    console.log('💳 Checkout Step:', event)
  }

  // Track order completion
  trackPurchase(orderData) {
    if (!this.isEnabled) return

    const event = {
      type: 'purchase',
      orderId: orderData.id,
      value: orderData.total,
      itemCount: orderData.itemCount,
      items: orderData.items,
      paymentMethod: orderData.paymentMethod,
      deliveryMethod: orderData.deliveryMethod,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.userId
    }

    this.sendEvent(event)
    console.log('🎉 Purchase:', event)
  }

  // Track user interactions
  trackInteraction(action, element, value = '') {
    if (!this.isEnabled) return

    const event = {
      type: 'interaction',
      action, // 'click', 'scroll', 'form_submit', etc.
      element,
      value,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.userId
    }

    this.sendEvent(event)
    console.log('👆 Interaction:', event)
  }

  // Track errors
  trackError(error, context = '') {
    if (!this.isEnabled) return

    const event = {
      type: 'error',
      message: error.message || error,
      stack: error.stack || '',
      context,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.userId,
      url: window.location.href
    }

    this.sendEvent(event)
    console.error('❌ Error:', event)
  }

  // Track performance metrics
  trackPerformance(metric, value, context = '') {
    if (!this.isEnabled) return

    const event = {
      type: 'performance',
      metric, // 'page_load_time', 'api_response_time', etc.
      value,
      context,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.userId
    }

    this.sendEvent(event)
    console.log('⚡ Performance:', event)
  }

  // Send event to analytics service
  sendEvent(event) {
    // In a real implementation, this would send data to your analytics service
    // For now, we'll store events locally for demo purposes
    
    try {
      const events = JSON.parse(localStorage.getItem('bikaner-analytics-events') || '[]')
      events.push(event)
      
      // Keep only last 100 events to prevent localStorage from growing too large
      if (events.length > 100) {
        events.splice(0, events.length - 100)
      }
      
      localStorage.setItem('bikaner-analytics-events', JSON.stringify(events))
      
      // In production, you would send to your analytics service:
      // fetch('/api/analytics', { method: 'POST', body: JSON.stringify(event) })
      // or use Google Analytics: gtag('event', event.type, { ...event })
      // or use Mixpanel: mixpanel.track(event.type, event)
      
    } catch (error) {
      console.error('Failed to store analytics event:', error)
    }
  }

  // Get analytics summary (for development/debugging)
  getAnalyticsSummary() {
    try {
      const events = JSON.parse(localStorage.getItem('bikaner-analytics-events') || '[]')
      
      const summary = {
        totalEvents: events.length,
        pageViews: events.filter(e => e.type === 'page_view').length,
        productViews: events.filter(e => e.type === 'product_view').length,
        addToCarts: events.filter(e => e.type === 'add_to_cart').length,
        searches: events.filter(e => e.type === 'search').length,
        purchases: events.filter(e => e.type === 'purchase').length,
        sessionId: this.sessionId,
        userId: this.userId
      }
      
      return summary
    } catch (error) {
      console.error('Failed to get analytics summary:', error)
      return null
    }
  }

  // Clear analytics data (for development)
  clearData() {
    localStorage.removeItem('bikaner-analytics-events')
    console.log('🧹 Analytics data cleared')
  }

  // Disable/enable analytics
  setEnabled(enabled) {
    this.isEnabled = enabled
    console.log(`📊 Analytics ${enabled ? 'enabled' : 'disabled'}`)
  }
}

// Create singleton instance
const analytics = new Analytics()

// Auto-track page loads
if (typeof window !== 'undefined') {
  window.addEventListener('load', () => {
    analytics.trackPerformance('page_load_time', performance.now())
  })

  // Track errors automatically
  window.addEventListener('error', (event) => {
    analytics.trackError(event.error, 'window_error')
  })

  window.addEventListener('unhandledrejection', (event) => {
    analytics.trackError(event.reason, 'unhandled_promise_rejection')
  })
}

export default analytics

// Named exports for convenience
export const {
  trackPageView,
  trackProductView,
  trackAddToCart,
  trackRemoveFromCart,
  trackWishlistAction,
  trackSearch,
  trackCheckoutStep,
  trackPurchase,
  trackInteraction,
  trackError,
  trackPerformance,
  getAnalyticsSummary,
  clearData,
  setEnabled
} = analytics