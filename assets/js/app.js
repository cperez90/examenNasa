import {getDates,getSelectValues} from "./dates.js";
import AsteroidService from "./AsteroidService.js";
import { View } from "./View.js";

(() => {

    let asteroids = [];
    let currentPage = 1;
    const pageSize = 5;

    document.addEventListener('DOMContentLoaded', () =>{

        const select = document.querySelector('#dates');
        const btnSearch = document.querySelector('#cerca');
        const btnNext = document.querySelector('#seguent');
        const btnPrev = document.querySelector('#anterior');
        const view = new View();

        getDates().forEach(d => {
            const option = document.createElement('option');

            option.value = d.value;
            option.innerHTML = d.label;
            select.appendChild(option);
        });

        const renderPage = () => {
            const start = (currentPage -1) * pageSize;
            const pageData = asteroids.slice(start, start + pageSize);
            const totalPages = Math.ceil(asteroids.length / pageSize);

            view.paint(pageData);
            view.updateBtns(currentPage, totalPages);
        }

        btnSearch.addEventListener('click', async () => {
            const dates = getSelectValues(select);
            if (!dates.length) return;

            const promisesAst = dates.map(date => AsteroidService.search(date));
            asteroids = (await  Promise.all(promisesAst)).flat();

            currentPage = 1;
            renderPage();
        });

        btnNext.addEventListener('click', () => {
            currentPage++;
            renderPage();
        });

        btnPrev.addEventListener('click', () => {
            currentPage--;
            renderPage();
        });

    });

})();

