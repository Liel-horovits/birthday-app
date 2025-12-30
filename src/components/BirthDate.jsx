import React, { useContext, useState, useEffect } from 'react';
import { LanguageContext } from '../context/LanguageContext';

const BirthDate = ({ date }) => {

    const { language } = useContext(LanguageContext);
    const [translatedText, setTranslatedText] = useState('');

    const birthDateObj = new Date(date);
    
    const currentYear = new Date().getFullYear();
    
    const birthYear = birthDateObj.getFullYear();
    
    const age = currentYear - birthYear;

    const languageCode = language === 'Hebrew' ? 'he-IL' : language === 'English' ? 'en-US' : 'fr-FR';

    const formattedDate = birthDateObj.toLocaleDateString(languageCode);

    useEffect(() => {
        const translateInfo = async () => {
            const targetLang = language === 'Hebrew' ? 'he' : language === 'English' ? 'en' : 'fr';
            const originalSentence = `מזל טוב! את בת ${age}. תאריך הלידה שלך הוא:`;
            if (targetLang === 'he') {
                setTranslatedText(originalSentence);
                return;
            }

            const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(originalSentence)}&langpair=he|${targetLang}`;
            try {
                const response = await fetch(url);
                const data = await response.json();
                setTranslatedText(data.responseData.translatedText);
            } catch (error) {
                console.error('Error translating BirthDate:', error);
                setTranslatedText(originalSentence); 
            }

        };
        translateInfo();
    }, [age, language]);
    
    return (
        <div style={{ padding: '20px', border: '1px solid pink', borderRadius: '30px', marginTop: '2px' }}>
            <h3>פרטי יום הולדת</h3>
            <p>
                {translatedText} 
                {formattedDate}
            </p>
        </div>
    );
};

export default BirthDate;