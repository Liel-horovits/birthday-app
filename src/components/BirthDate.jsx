import React from 'react';

const BirthDate = ({ date }) => {
    const birthDateObj = new Date(date);
    
    const currentYear = new Date().getFullYear();
    
    const birthYear = birthDateObj.getFullYear();
    
    const age = currentYear - birthYear;

    const formattedDate = birthDateObj.toLocaleDateString('he-IL');

    return (
        <div style={{ padding: '15px', border: '1px dashed #ccc', borderRadius: '8px', marginTop: '10px' }}>
            <h3>פרטי יום הולדת</h3>
            <p>
                מזל טוב! את בת {age}. 
                תאריך הלידה שלך הוא: {formattedDate}
            </p>
        </div>
    );
};

export default BirthDate;