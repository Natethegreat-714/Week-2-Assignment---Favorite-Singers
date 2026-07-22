// Step A: your data, as a JSON-style array of objects
const singers = [
    { name: "Billy Idol", bestSong: "Rebel Yell", releaseDate: "November 10th, 1983", bestAlbum: "Rebel Yell" },
    { name: "Fleetwood Mac", bestSong: "Silver Springs", releaseDate: "February 4th, 1977", bestAlbum: "Rumours" },
    { name: "Hall and Oates", bestSong: "She's Gone", releaseDate: "November 3rd, 1973", bestAlbum: "Abandoned Luncheonette" },
    { name: "Marty Robbins", bestSong: "Big Iron", releaseDate: "September 21st, 1959", bestAlbum: "Gunfighter Ballads and Trail Songs" }
];

// Step B: wait for the page to finish loading
document.addEventListener("DOMContentLoaded", function () {
    const tableBody = document.getElementById("singerTableBody");

    // Step C: loop through the array and build one row per singer
    singers.forEach(function (singer, index) {
        const row = document.createElement("tr");
        row.innerHTML = `
      <td>${index + 1}</td>
      <td>${singer.name}</td>
      <td>${singer.bestAlbum}</td>
      <td>${singer.bestSong}</td>
      <td>${singer.releaseDate}</td>
    `;
        tableBody.appendChild(row);
    });

    // Show the list only after the button is clicked
    const showListBtn = document.getElementById("showListBtn");
    const singerRow = document.getElementById("singerRow");

    showListBtn.addEventListener("click", function () {
        singerRow.classList.remove("d-none");
        showListBtn.classList.add("d-none"); // optional: hide the button once clicked
    });
});
