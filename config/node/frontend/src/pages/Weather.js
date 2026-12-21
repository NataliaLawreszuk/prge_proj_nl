import React, {useState, useEffect} from 'react'
import axios from 'axios';

function Weather() {

    const [danePogodowe, setDanePogodowe] = useState([])

    useEffect(() => {
        const getData = () => {
            axios
                .get('https://danepubliczne.imgw.pl/api/data/synop')
                .then(response => {
                    console.log(response)
                    setDanePogodowe(response.data)
                })
                .catch(error => console.log(error))
        }
        getData()
    }, [])

    return <div>
        <h1>Dane pogodowe</h1>
        <div>
            {danePogodowe.map(
                (item) => { return <div> key = {item.id_stacji}>{item.stacja}</div>
            }
        )}
        </div>
    </div>
}

//przerobić obsluge tak zeby byl stosowany pojedynczy cardcomponent MUI zawierajacy szaczegolowe dane z naszego endpointu wraz z mozliwoscia wyszukiwania stacji z listy po jej nazwie tak samo jak user

export default Weather
