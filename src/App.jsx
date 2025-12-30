import React from 'react'
import './App.css'
import { LanguageProvider } from './context/LanguageContext'
import ChooseLanguage from './components/ChooseLanguage'
import BirthDate from './components/BirthDate'
import GreetingsList from './components/GreetingsList'


function App() {
  const myGreetings = [
    'מזל טוב ליום ההולדת!',
    'שתזכי לכל הטוב שבעולם!',
    'חגיגה שמחה ומלאת הפתעות!',
    'שנה חדשה מביאה הזדמנויות חדשות!',
    'שתמיד תהיי מוקפת באנשים שאוהבים אותך!',
  ]
  return (
    <LanguageProvider>
      <div className="App" style={{ direction: 'rtl', padding: '20px' }}>
        <h1>אפליקציית יום הולדת</h1>
        <ChooseLanguage />
        <hr />
        <BirthDate date="2006-6-27" />
        <hr />
        <GreetingsList greetings={myGreetings} />
      </div>
    </LanguageProvider>
  )
}

export default App