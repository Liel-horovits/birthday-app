import React,{useContext , useState , useEffect} from 'react';
import { LanguageContext } from '../context/LanguageContext';

const GreetingCard = ({ greeting }) => {
  const { language } = useContext(LanguageContext);
  const [translatedText, setTranslatedText] = useState(greeting);

  useEffect(() => {
    const translatedText= async () => {
    const targetLang = language === 'Hebrew' ? 'he' : language === 'English' ? 'en' : 'fr';
    if (targetLang === 'he') {
                setTranslatedText(greeting);
                return;
    }

    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(greeting)}&langpair=he|${targetLang}`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      setTranslatedText(data.responseData.translatedText);
    } catch (error) {
      console.error('Error translating text:', error);
      setTranslatedText(greeting); 
    }
};
    translatedText();
  }, [greeting, language]);

  return (

    <div style={{
      border: '1px solid #ccc',
      backgroundColor: 'pink',
      padding: '10px',
      margin: '5px',
      borderRadius: '5px',
      boxShadow: '2px 2px 5px rgba(0,0,0,0.1)'
    }}>
      <p style={{ margin: 0, fontSize: '1.1rem' }}>{translatedText}</p>
    </div>
  );
};

export default GreetingCard;