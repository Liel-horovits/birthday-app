import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

const ChooseLanguage = () => {
    const { language, setLanguage } = useContext(LanguageContext);

    return (
        <div>
            <label>בחר שפה</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                <option value="Hebrew">עברית</option>
                <option value="English">English</option>
                <option value="French">Français</option>
            </select>
            <p>השפה שנבחרה: <strong>{language}</strong></p>
        </div>
    );
};

export default ChooseLanguage;