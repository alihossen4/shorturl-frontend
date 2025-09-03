import { useState } from "react";
import "./url.css"
const UrlGenerator = () =>{
    const [animate, setAnimate] =useState(false);
    const [longUrl, setLongUrl] = useState('');
    const [shortUrl, setShortUrl] = useState('');


const handleGenerate = async () =>{
        e.preventDefault();
        setAnimate(true);
        setTimeout(() =>{setAnimate(false)},1000)
    const res = await fetch('http://localhost:8000/api/shorten',{
        method: 'POST',
        body: JSON.stringify({url: longUrl})
    });
    const data = await res.json();
    if(res.ok){
        setLongUrl(`http://localhost:5173/${data.shortCode}`)
    }
}
    return (
            <div className={`max-w-[1320px] mx-auto center w-[800px] bg-white px-5 h-[300px] py-5 text-black`}>
                <form className="">
                    <h1 className="text-4xl text-center mb-3">Paste the URL to be shortened</h1>
                    <div className="input_field">

                        <input type="text" className="w-[560px] h-12" placeholder="Enter link here" />
                        <button className="bg-[#3e3cc7] py-1 px-4 w-40 rounded text-white mt-4 h-14 text-[23px] font-[600] cursor-pointer slide_button" onClick={handleGenerate}>Shorten Url{animate && <span className="slide_layer"></span>}</button>
                        
                    </div>
                </form>
                <div className="short_links flex p-5 px-2">
                    <p className="text-[24px] ">Short link :</p>
                    <p>{}</p>
                </div>
            </div>
    );
}

export default UrlGenerator;