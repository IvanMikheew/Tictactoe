const div = document.querySelectorAll('.cell')

let url_move = 'http://127.0.0.1:5000/move';
let url_start = 'http://127.0.0.1:5000/start';

fetch(url_start, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({})
});

const post_move = async(cell_id) => {
    try {
        const response = await fetch(url_move, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({   // Тело запроса
                cell_id: cell_id,
            })
        })

        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
            }
            const data = await response.json();
            console.log(data);
            
            const cell = document.getElementById(cell_id); // находим элемент
            if (data.full_cell == "False") {
                cell.innerText = data.symbol;
            }
        } catch (error) {
            console.error('Ошибка:', error);
        }
}

for (let elem of div) {
    elem.addEventListener('click', (event) => {
        console.log(elem.id); 
        //elem.innerText = 'x'; 
        post_move(elem.id);   
    })
}

