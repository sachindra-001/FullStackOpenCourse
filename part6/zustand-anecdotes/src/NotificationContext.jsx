import { createContext, useState } from 'react'

const NotificationContext = createContext()

export const NotificationContextProvider = ({ children }) => {
  const [notification, setNotificationState] = useState('')

  const setNotification = (message) => {
    setNotificationState(message)

    setTimeout(() => {
      setNotificationState('')
    }, 5000)
  }

  return (
    <NotificationContext.Provider value={{ notification, setNotification }}>
      {children}
    </NotificationContext.Provider>
  )
}

export default NotificationContext
