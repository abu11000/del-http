let inp1 = document.querySelector('.input2')
let inp2 = document.querySelector('.input1')
let btn = document.querySelector('button')
let div = document.querySelector('div')
let inp3 = document.querySelector('.input3')
let btn2 = document.querySelector('.btn2')

fetch("https://688e0e74a459d5566b13ef84.mockapi.io/users")
    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        data.map((item) => {
            div.innerHTML += `
        <div class="card">
        <h1> ${item.name}</h1>
        <b>${item.id}</b>
        </div>
        
        
        `
        })

    })




btn.addEventListener('click', () => {
    fetch("https://688e0e74a459d5566b13ef84.mockapi.io/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name: inp1.value, password: inp2.value })
    })

})






btn2.addEventListener('click', () => {

    fetch(`https://688e0e74a459d5566b13ef84.mockapi.io/users/${inp3.value}`, {
        method: 'DELETE',
})
})