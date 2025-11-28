const colors = {
".": "transparent",
"0": "#f80505ff",
"2": "#f3bb7aff",
"3": "#000000",
};

const ppupet = [
"...........3333....33.....",
"...........3223333333.....",
"...........3222300023.....",
"...........3222000023.....",
"...........32200333333....",
"...........300033333333...",
"...........303322222233...",
"..........3333222323233...",
"..........323322232323....",
".........32233322222223...",
".........32223223222223...",
"..........322223333223....",
"...........33222233333....",
"...........3333222223.33..",
"..333.....30000333333333..",
".33333...300000330003223..",
".330033.3000333030000323..",
".30023333003222333000323..",
".3022233303222223330033...",
"..322002333222223223323...",
"..3200222233222332233003..",
"...330222300333333330003..",
".....3333303333333330003..",
"........3003333333330003..",
"........30033333...3003...",
"........30033.......333...",
".........33...............",

];

//animacion cuadro a cuadro 
async function createPixelArtSlow(matrix){
    const container = document.getElementById("pixelArt");
    container.innerHTML = ""; // Limpiar el contenedor antes de agregar nuevos cuadros

    for(let row = 0; row < matrix.length; row++){
        for (let col = 0; col < matrix[row].length; col++){
            const pixel = matrix[row][col];

            const cell = document.createElement("div");
            cell.style.width = "16px";
            cell.style.height = "16px";
            cell.style.background = colors[pixel];

            container.appendChild(cell);

            await new Promise(resolve => setTimeout(resolve,20)); // Espera 20 ms antes de agregar el siguiente cuadro
        }
    }
}

document.getElementById("startBtn").addEventListener("click", () => {
    // cambiar fondo
    document.body.classList.add("grid-background");

    //Quitar boton
    document.getElementById("startBtn").style.display = "none";

    //mostar pixel art
    const art = document.getElementById("pixelArt");
    art.style.display = "grid";

    //Dibujar pixel art 
    createPixelArtSlow(ppupet);

})