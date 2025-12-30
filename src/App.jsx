import React from 'react'
import './App.css'
import { LanguageProvider } from './context/LanguageContext'
import ChooseLanguage from './components/ChooseLanguage'


function App() {
  return (
    <LanguageProvider>
      <div className="App" style={{ direction: 'rtl', padding: '20px' }}>
        <h1>אפליקציית יום הולדת</h1>
        
        <ChooseLanguage />

      </div>
    </LanguageProvider>
  )
}

export default App