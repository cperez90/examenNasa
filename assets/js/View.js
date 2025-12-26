export class View{

     paint(asteroids){
        const container = document.querySelector('#taula');
        container.innerHTML = "";

        if (asteroids.length === 0) {
            container.innerHTML = "Sin Resultados";
        }

        const table = document.createElement('table');
        const thead = document.createElement('thead');
        const tbody = document.createElement('tbody');

        thead.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Dangerous?</th>
            <th>Diameter Min(m)</th>
            <th>Diameter Max(m)</th>
            <th>URL</th>
        </tr>`;

        table.appendChild(thead);
        table.appendChild(tbody);
        container.appendChild(table);

        asteroids.forEach(a => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
            <td>${a.name}</td>
            <td>${a.dangerous ? 'Yes' : 'No'}</td>
            <td>${a.diameterMin}</td>
            <td>${a.diameterMax}</td>
            <td>
            <a href="${a.URL}" target="_blank">file</a> 
            </td>`;

            tbody.appendChild(tr);
        });
    }

    updateBtns(currentPage, totalPages){

         const btnPrev = document.querySelector('#anterior');
         const btnNext = document.querySelector('#seguent');

         btnPrev.style.display = currentPage === 1 ? 'none' : 'inline-block';
         btnNext.style.display = currentPage === totalPages ? 'none' : 'inline-block';
    }
}