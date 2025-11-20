function fibonacci(cantidad) {
    if (cantidad <= 0) return [];
    if (cantidad === 1) return [0];
    if (cantidad === 2) return [0, 1];

    const serie = [0, 1];
    
    for (let i = 2; i < cantidad; i++) {
        serie.push(serie[i - 1] + serie[i - 2]);
    }
    
    return serie;
}

console.log(fibonacci(10)); 