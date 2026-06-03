import { ConfigProvider, theme as antTheme } from 'antd'
import { ThemeProvider, useTheme } from '@/context/ThemeContext'
import { ActionCenterPage } from '@/pages/ActionCenterPage'

function AppContent() {
  const { isDark } = useTheme()

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm,
        token: {
          colorPrimary: isDark ? '#c084fc' : '#aa3bff',
          borderRadius: 8,
          ...(isDark
            ? {}
            : {
                colorBgContainer: '#faf8f4',
                colorBgLayout: '#f5f2ec',
                colorBgElevated: '#faf8f4',
              }),
        },
        components: {
          Segmented: isDark
            ? {}
            : {
                trackBg: '#e8e4dc',
                itemSelectedBg: '#faf8f4',
                itemSelectedColor: '#08060d',
                itemColor: '#6b6375',
              },
        },
      }}
    >
      <ActionCenterPage />
    </ConfigProvider>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

export default App
