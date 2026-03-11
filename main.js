let count = 0;
    const counterDisplay = document.getElementById('counterValue');
        
    document.getElementById('clickBtn').onclick = () => {
        count++;
        counterDisplay.innerText = count;
        };
        
    document.getElementById('resetBtn').onclick = () => {
        count = 0;
        counterDisplay.innerText = count;
        };

    const block = document.getElementById('hoverBlock');
        
    block.onmouseenter = () => {
        block.style.backgroundColor = 'green';
        block.style.color = 'white';
        block.innerText = 'Мышь наведена';
        };
        
    block.onmouseleave = () => {
        block.style.backgroundColor = '#f0f0f0';
        block.style.color = 'black';
        block.innerText = 'Наведи на меня';
        };

    const select = document.getElementById('citySelect');
    const cityResult = document.getElementById('cityResult');
        
     select.onchange = () => {
        cityResult.innerText = `Вы выбрали: ${select.value}`;
        };