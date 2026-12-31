import styles from "./Form.module.css";
import { categories } from "../Category";
import { useState } from "react";

function Form(){

    const [url, setUrl] = useState('');
    const [category, setCategory] = useState('');
    const [videos, setVideos] = useState([]);
    const [errors, setError]= useState('');

    // https://www.youtube.com/watch?v=oYZZybbhJII
    function valideURL(url){
        const regex = /^(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([a-zA-Z0-9\-_]+)$/
        
        if(!regex.test(url) || url.length <43){
            setError('ERROR: URL inválida!')
            return false
        }else{
            return url.substring(32,43)// ID do vÍdeo
        }
    }

    function onSave(event){
        event.preventDefault(); // evitar que a página sofra refresh
        console.log(url,category);

        //validar category
        if(!category || category==="-"){
            setError("ERROR: Escolha uma categoria!")
            return
        }else{
            setError("")
        }

        //validar url 
        const urlVideo =valideURL(url)
        if(urlVideo && category){
              //guardar a URL e a category
                const newVideo= {url,category}
                setVideos([...videos,newVideo])
                localStorage.setItem('videos', JSON.stringify([...videos,newVideo]))
                
                // limpar o formulário 
                setUrl('')
                setCategory('')
        }else{
            setError('ERROR: URL inválida!')
        }



      
    }
 
    return(
        <section className={styles.container}>
            <h2>Cadastro de video</h2>
            <form onSubmit={onSave}>
                <div>
                    <label>URL do vídeo</label>
                    <input 
                        type="text" 
                        placeholder="digite a URL do vídeo"
                        required
                        value={url}
                        onChange={event=>setUrl(event.target.value)}
                        minLength="43"
                        maxLength="43"
                    />
                </div>
                <div>
                    <label>Categoria</label>
                    <select
                        value={category}
                        onChange={event=>setCategory(event.target.value)}  
                        required           
                    >
                        <option value="-">selecione uma categoria</option>
                        {categories.map(item=>{
                            return <option value={item}>{item}</option>
                        })}

                    </select>
                </div>
                <div>
                    <button>Cadastrar</button>
                </div>
                <div>
                    {errors}
                </div>
            </form>
        </section>
    );
}

export default Form;