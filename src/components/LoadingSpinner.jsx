import React from 'react'

const LoadingSpinner = ({ size = 'medium', color = 'orange' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12',
    xlarge: 'w-16 h-16'
  }

  const colorClasses = {
    orange: 'border-orange-500',
    white: 'border-white',
    gray: 'border-gray-500'
  }

  return (
    <div className={`${sizeClasses[size]} border-4 border-gray-200 ${colorClasses[color]} border-t-transparent rounded-full animate-spin`}></div>
  )
}

const LoadingCard = () => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
      <div className="w-full h-48 bg-gray-200"></div>
      <div className="p-4">
        <div className="h-4 bg-gray-200 rounded mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-2/3 mb-3"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>
        <div className="h-8 bg-gray-200 rounded"></div>
      </div>
    </div>
  )
}

const LoadingProductGrid = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {[...Array(count)].map((_, index) => (
        <LoadingCard key={index} />
      ))}
    </div>
  )
}

const LoadingButton = ({ children, isLoading, ...props }) => {
  return (
    <button {...props} disabled={isLoading || props.disabled}>
      {isLoading ? (
        <div className="flex items-center justify-center gap-2">
          <LoadingSpinner size="small" color="white" />
          <span>Loading...</span>
        </div>
      ) : (
        children
      )}
    </button>
  )
}

const LoadingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="mb-4">
          <LoadingSpinner size="xlarge" />
        </div>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">Loading...</h2>
        <p className="text-gray-500">Please wait while we prepare something sweet for you</p>
      </div>
    </div>
  )
}

const LoadingOverlay = ({ isVisible, message = 'Loading...' }) => {
  if (!isVisible) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 text-center max-w-sm mx-4">
        <div className="mb-4">
          <LoadingSpinner size="large" />
        </div>
        <p className="text-gray-700 font-medium">{message}</p>
      </div>
    </div>
  )
}

const SkeletonText = ({ lines = 1, className = '' }) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {[...Array(lines)].map((_, index) => (
        <div key={index} className="h-4 bg-gray-200 rounded animate-pulse"></div>
      ))}
    </div>
  )
}

const SkeletonImage = ({ className = '' }) => {
  return (
    <div className={`bg-gray-200 animate-pulse ${className}`}></div>
  )
}

export {
  LoadingSpinner,
  LoadingCard,
  LoadingProductGrid,
  LoadingButton,
  LoadingPage,
  LoadingOverlay,
  SkeletonText,
  SkeletonImage
}

export default LoadingSpinner