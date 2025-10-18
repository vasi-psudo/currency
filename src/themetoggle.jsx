import{useEffect, useState} from 'react';
function ThemeToggle(){
    const[theme,settheme]=useState('light');

    useEffect(()=>{
        document.documentElement.setAttribute('data-theme',theme)
    },[theme]);
    const toggleTheme=()=>{
        settheme(prev=>(prev==='light'?'dark':'light'))
    };
    return(
       <button className="theme-toggle" onClick={toggleTheme}>{theme === 'light' ? '🌞' : '🌙'}</button>
    );
}
export default ThemeToggle