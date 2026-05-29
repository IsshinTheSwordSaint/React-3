import {React} from 'react';

const CodeSnippet = ({title, language}) => {
    return (
        <>
            <h3>{title}</h3>
            <p>Language: {language}</p>
            <pre><code className="zadanie">'const element = "zadanie".toUpperCase()'</code></pre>
        </>
    );
}
export default CodeSnippet;
