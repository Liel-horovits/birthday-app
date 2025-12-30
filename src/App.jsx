import React from 'react'
import './App.css'
import { LanguageProvider } from './context/LanguageContext'
import ChooseLanguage from './components/ChooseLanguage'
import BirthDate from './components/BirthDate'


function App() {
  return (
    <LanguageProvider>
      <div className="App" style={{ direction: 'rtl', padding: '20px' }}>
        <h1>אפליקציית יום הולדת</h1>
        <ChooseLanguage />
        <hr />
        <BirthDate date="2006-6-27" />
        <hr />
      
      </div>
    </LanguageProvider>
  )
}

export default App