import appConfig from './app.config.json'

export type AppConfig = typeof appConfig

export const config: AppConfig = appConfig

// Helper functions for accessing config
export const getConfig = () => config

export const getUserName = () => config.user.name

export const getWelcomeMessage = () => {
  return config.user.welcomeMessage.replace('{name}', config.user.name)
}

export const getProgressData = () => config.progress

export const getButtonConfig = (buttonId: 'findCompanies' | 'findPeople' | 'newGrid') => {
  return config.buttons[buttonId]
}

export const getSidebarConfig = () => config.sidebar

export const getCardsConfig = () => config.cards

export const getGridsConfig = () => config.grids

export const getModalConfig = (modalId: 'findPeople' | 'navigation') => {
  return config.modals[modalId]
}

export const getMessage = (messageId: 'functionalityNotAdded') => {
  return config.messages[messageId]
}

export default config

