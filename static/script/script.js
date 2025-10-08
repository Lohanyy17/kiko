const apiKey = "6675d9f75dd64796848134750250810";
const cidade = "Santana de Parnaiba";

    fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cidade}&lang=pt&aqi=no`)
        .then(res => res.json())
        .then(data => {
            console.log("Resposta da API:", data);
            const temp = data.current.temp_c;
            const clima = data.current.condition.text;
            const icone = data.current.condition.icon; 
            const cidadeNome = data.location.name;

            document.getElementById("temperatura").innerHTML = `
                <div class="cidade">${cidadeNome}</div>
                <div class="temp">${temp}°C</div>
                <div class="clima">${clima}</div>
                <div class="icon"><img src="https:${icone}" alt="${clima}"></div>
            `;

    })
        .catch(err => {
          document.getElementById("temperatura").innerText = "Erro ao carregar o clima.";
          console.error("Erro ao buscar clima:", err);

        });
