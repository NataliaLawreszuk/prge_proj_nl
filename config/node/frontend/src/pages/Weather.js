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
        {danePogodowe.map(
            (item) => { return
                <div>
                key = {item.id_stacji}>{item.stacja}
                </div>
            }
        )}
    </div>
}

export default Weather
