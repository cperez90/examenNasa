import {Asteroid} from "./asteroid.js";

export default class AsteroidService{

    static async search(data){

        const url = `https://theteacher.codiblau.com/public/exercicis/nasa?date=${data}`;

        const response = await fetch(url);
        const json = await response.json();

        return json.map(a => this.#clientToAsteroid(a));


    }

    static #clientToAsteroid(result){
        const diameterM = result.asteroid_diameter_mm / 1000;
        return new Asteroid(
            result.asteroid_name,
            diameterM * 0.9,
            diameterM * 1.1,
            result.asteroid_esperrillos,
            '#'
            )
    }
}